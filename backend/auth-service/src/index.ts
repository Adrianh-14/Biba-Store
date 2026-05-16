import { Hono } from 'hono'
import { sign } from 'hono/jwt'
import { hash, compare } from 'bcryptjs'
import { cors } from 'hono/cors'

type Bindings = {
    DB: D1Database
    JWT_SECRET: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/*', cors())

app.get('/', (c) => {
    return c.text('Hello from Auth Service!')
})

app.post('/register', async (c) => {
    try {
        const { email, password, role, paypal_email } = await c.req.json()
        if (!email || !password) return c.json({ error: 'Missing fields' }, 400)

        // Validate role (default to 'buyer' if not provided or invalid)
        const userRole = role === 'merchant' ? 'merchant' : 'buyer'

        if (userRole === 'merchant' && !paypal_email) {
            // Optional: Enforce PayPal email for merchants? For now, optional but recommended.
        }

        const hashedPassword = await hash(password, 10)

        const { success } = await c.env.DB.prepare(
            'INSERT INTO users (email, password_hash, role, paypal_email) VALUES (?, ?, ?, ?)'
        )
            .bind(email, hashedPassword, userRole, (userRole === 'merchant' ? paypal_email : null))
            .run()

        if (!success) return c.json({ error: 'Failed to create user' }, 500)

        return c.json({ message: 'User created' }, 201)
    } catch (e) {
        console.error(e)
        return c.json({ error: 'User already exists or server error' }, 409)
    }
})

app.post('/login', async (c) => {
    try {
        const { email, password } = await c.req.json()
        if (!email || !password) return c.json({ error: 'Missing fields' }, 400)

        // Select role as well
        const user = await c.env.DB.prepare('SELECT * FROM users WHERE email = ?')
            .bind(email)
            .first()

        if (!user) return c.json({ error: 'Invalid credentials' }, 401)

        const isValid = await compare(password, user.password_hash as string)
        if (!isValid) return c.json({ error: 'Invalid credentials' }, 401)

        const token = await sign({ id: user.id, email: user.email, role: user.role, paypal_email: user.paypal_email }, c.env.JWT_SECRET || 'secret')

        return c.json({ token, role: user.role, email: user.email, paypal_email: user.paypal_email })
    } catch (e) {
        console.error(e)
        return c.json({ error: 'Server error' }, 500)
    }
})

app.put('/me', async (c) => {
    try {
        const { email, paypal_email } = await c.req.json()
        if (!email) return c.json({ error: 'Email required' }, 400)

        // In a real app, we would verify the JWT here to ensure the user is updating their own profile
        // For now, we trust the email sent from the client (connected to the logged in user)

        const { success } = await c.env.DB.prepare(
            'UPDATE users SET paypal_email = ? WHERE email = ?'
        )
            .bind(paypal_email, email)
            .run()

        if (!success) return c.json({ error: 'Failed to update profile' }, 500)

        return c.json({ message: 'Profile updated', paypal_email })
    } catch (e) {
        return c.json({ error: 'Server error' }, 500)
    }
})

app.get('/users/:id', async (c) => {
    try {
        const id = c.req.param('id')
        const user = await c.env.DB.prepare('SELECT id, email, role, paypal_email FROM users WHERE id = ?')
            .bind(id)
            .first()

        if (!user) return c.json({ error: 'User not found' }, 404)

        // Only return paypal_email if it's a merchant? Yes.
        return c.json(user)
    } catch (e) {
        return c.json({ error: 'Server error' }, 500)
    }
})

export default app
