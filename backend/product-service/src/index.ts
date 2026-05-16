import { Hono } from 'hono'
import { verify } from 'hono/jwt'
import { cors } from 'hono/cors'

type Bindings = {
    DB: D1Database
    JWT_SECRET: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/*', cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    exposeHeaders: ['Content-Length', 'X-Kuma-Revision'],
    maxAge: 600,
}))

app.get('/', (c) => {
    return c.text('Hello from Product Service!')
})

app.get('/products', async (c) => {
    try {
        const { results } = await c.env.DB.prepare('SELECT * FROM products').all()
        return c.json(results)
    } catch (e) {
        return c.json({ error: 'Failed to fetch products' }, 500)
    }
})

app.get('/products/:id', async (c) => {
    const id = c.req.param('id')
    try {
        const product = await c.env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(id).first()
        if (!product) return c.json({ error: 'Product not found' }, 404)
        return c.json(product)
    } catch (e) {
        return c.json({ error: 'Failed to fetch product' }, 500)
    }
})

app.get('/my-products', async (c) => {
    try {
        const authHeader = c.req.header('Authorization')
        if (!authHeader) return c.json({ error: 'Unauthorized' }, 401)
        const token = authHeader.split(' ')[1]

        let payload;
        try {
            payload = await verify(token, c.env.JWT_SECRET || 'secret', 'HS256')
        } catch (e) {
            return c.json({ error: 'Invalid token' }, 401)
        }

        // Fetch products for this merchant
        const { results } = await c.env.DB.prepare('SELECT * FROM products WHERE merchant_id = ?').bind(payload.id).all()
        return c.json(results)
    } catch (e) {
        return c.json({ error: 'Failed to fetch your products' }, 500)
    }
})

app.post('/products', async (c) => {
    try {
        const authHeader = c.req.header('Authorization')
        if (!authHeader) return c.json({ error: 'Unauthorized' }, 401)
        const token = authHeader.split(' ')[1]

        let payload;
        try {
            payload = await verify(token, c.env.JWT_SECRET || 'secret', 'HS256')
        } catch (e) {
            return c.json({ error: 'Invalid token' }, 401)
        }

        if (payload.role !== 'merchant' && payload.role !== 'admin') {
            return c.json({ error: 'Forbidden' }, 403)
        }

        const { name, description, price, stock, category, subcategory, gender, vendor, image_url } = await c.req.json()
        // Basic validation
        if (!name || !price) return c.json({ error: 'Name and price are required' }, 400)

        const merchant_id = payload.id; // Enforce merchant_id from token

        const { success } = await c.env.DB.prepare(
            'INSERT INTO products (name, description, price, stock, category, subcategory, gender, vendor, merchant_id, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )
            .bind(name, description, price, stock || 0, category || null, subcategory || null, gender || null, vendor || null, merchant_id, image_url || '/placeholder.svg')
            .run()

        if (!success) return c.json({ error: 'Failed to create product' }, 500)

        return c.json({ message: 'Product created' }, 201)
    } catch (e) {
        console.error(e)
        return c.json({ error: 'Failed to create product' }, 500)
    }
})

app.delete('/products/:id', async (c) => {
    const id = c.req.param('id')
    try {
        const authHeader = c.req.header('Authorization')
        if (!authHeader) return c.json({ error: 'Unauthorized' }, 401)
        const token = authHeader.split(' ')[1]

        let payload;
        try {
            payload = await verify(token, c.env.JWT_SECRET || 'secret', 'HS256')
        } catch (e) {
            return c.json({ error: 'Invalid token' }, 401)
        }

        // Only allow if it's the merchant's product
        const { success } = await c.env.DB.prepare('DELETE FROM products WHERE id = ? AND merchant_id = ?')
            .bind(id, payload.id)
            .run()

        if (!success) return c.json({ error: 'Failed to delete product or unauthorized' }, 403) // Could be 404 too, but 403 implies ownership fail mostly
        return c.json({ message: 'Product deleted' })
    } catch (e) {
        console.error(e)
        return c.json({ error: 'Failed to delete product' }, 500)
    }
})

app.put('/products/:id', async (c) => {
    const id = c.req.param('id')
    try {
        const authHeader = c.req.header('Authorization')
        if (!authHeader) return c.json({ error: 'Unauthorized' }, 401)
        const token = authHeader.split(' ')[1]

        let payload;
        try {
            payload = await verify(token, c.env.JWT_SECRET || 'secret', 'HS256')
        } catch (e) {
            return c.json({ error: 'Invalid token' }, 401)
        }

        const { name, description, price, stock, category, subcategory, gender, vendor, image_url } = await c.req.json()

        // Build dynamic query based on provided fields? For now, update all.
        const { success } = await c.env.DB.prepare(
            `UPDATE products SET 
                name = ?, 
                description = ?, 
                price = ?, 
                stock = ?, 
                category = ?, 
                subcategory = ?, 
                gender = ?, 
                vendor = ?, 
                image_url = ? 
            WHERE id = ? AND merchant_id = ?`
        )
            .bind(name, description, price, stock, category, subcategory, gender, vendor, image_url, id, payload.id)
            .run()

        if (!success) return c.json({ error: 'Failed to update product or unauthorized' }, 403)

        return c.json({ message: 'Product updated' })
    } catch (e) {
        console.error(e)
        return c.json({ error: 'Failed to update product' }, 500)
    }
})

export default app
