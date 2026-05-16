import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
    DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/*', cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    exposeHeaders: ['Content-Length', 'X-Kuma-Revision'],
    maxAge: 600,
}))

app.get('/', (c) => c.text('Order Service Ready'))

// Create Order
app.post('/orders', async (c) => {
    try {
        const { buyer_id, buyer_email, items, total_amount, currency } = await c.req.json()
        const orderId = crypto.randomUUID()

        // 1. Create Order
        const { success } = await c.env.DB.prepare(
            'INSERT INTO orders (id, buyer_id, buyer_email, total_amount, currency, status) VALUES (?, ?, ?, ?, ?, ?)'
        ).bind(orderId, buyer_id, buyer_email, total_amount, currency || 'USD', 'PENDING').run()

        if (!success) return c.json({ error: 'Failed to create order' }, 500)

        // 2. Insert Items
        // Note: keeping it simple with loop for now, batch insert is better for perf
        const stmt = c.env.DB.prepare('INSERT INTO order_items (order_id, product_id, merchant_id, quantity, price, name) VALUES (?, ?, ?, ?, ?, ?)')

        for (const item of items) {
            await stmt.bind(orderId, item.id, item.merchant_id || null, item.quantity, item.price, item.name).run()
        }

        return c.json({ message: 'Order created', orderId }, 201)
    } catch (e) {
        console.error(e)
        return c.json({ error: 'Failed to create order' }, 500)
    }
})

// Get Merchant Orders
app.get('/orders/merchant/:merchantId', async (c) => {
    // For now returning all items associated with this merchant
    // In a real app we'd likely want to group by order
    const merchantId = c.req.param('merchantId')
    try {
        const { results } = await c.env.DB.prepare(`
            SELECT 
                o.id as order_id, 
                o.buyer_email, 
                o.created_at, 
                o.status,
                oi.name as product_name, 
                oi.quantity, 
                oi.price 
            FROM orders o
            JOIN order_items oi ON o.id = oi.order_id
            WHERE oi.merchant_id = ?
            ORDER BY o.created_at DESC
        `).bind(merchantId).all()

        return c.json(results)
    } catch (e) {
        return c.json({ error: 'Failed to fetch orders' }, 500)
    }
})

export default app
