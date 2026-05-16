export const API_URLS = {
    AUTH: 'http://127.0.0.1:8787',
    PRODUCT: 'http://127.0.0.1:8788',
    ORDER: 'http://127.0.0.1:8789',
};

export const api = {
    auth: {
        register: async (email, password, role, paypal_email) => {
            const res = await fetch(`${API_URLS.AUTH}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role, paypal_email }),
            });
            if (!res.ok) throw await res.json();
            return res.json();
        },
        login: async (email, password) => {
            const res = await fetch(`${API_URLS.AUTH}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            if (!res.ok) throw await res.json();
            return res.json();
        },
        updateProfile: async (email, paypal_email) => {
            const res = await fetch(`${API_URLS.AUTH}/me`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, paypal_email }),
            });
            if (!res.ok) throw await res.json();
            return res.json();
        },
        getUser: async (id) => {
            const res = await fetch(`${API_URLS.AUTH}/users/${id}`);
            if (!res.ok) throw await res.json();
            return res.json();
        }
    },
    products: {
        getAuthHeaders: () => {
            const token = localStorage.getItem('biba_token');
            return token ? { 'Authorization': `Bearer ${token}` } : {};
        },
        list: async () => {
            // ... (existing list implementation)
            console.log('[API] requesting products from', `${API_URLS.PRODUCT}/products`);
            try {
                const res = await fetch(`${API_URLS.PRODUCT}/products`);
                console.log('[API] response status:', res.status);
                if (!res.ok) throw new Error('Failed to fetch products');
                const data = await res.json();
                console.log('[API] data received:', data);
                return data;
            } catch (error) {
                console.error('[API] fetch error:', error);
                throw error;
            }
        },
        listMyProducts: async () => {
            const headers = api.products.getAuthHeaders();
            const res = await fetch(`${API_URLS.PRODUCT}/my-products`, {
                headers: { ...headers }
            });
            if (!res.ok) throw new Error('Failed to fetch my products');
            return res.json();
        },
        create: async (productData) => {
            const headers = api.products.getAuthHeaders();
            const res = await fetch(`${API_URLS.PRODUCT}/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...headers },
                body: JSON.stringify(productData),
            });
            if (!res.ok) throw new Error('Failed to create product');
            return res.json();
        },
        get: async (id) => {
            const res = await fetch(`${API_URLS.PRODUCT}/products/${id}`);
            if (!res.ok) throw new Error('Failed to fetch product');
            return res.json();
        },
        update: async (id, productData) => {
            const headers = api.products.getAuthHeaders();
            const res = await fetch(`${API_URLS.PRODUCT}/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', ...headers },
                body: JSON.stringify(productData),
            });
            if (!res.ok) throw new Error('Failed to update product');
            return res.json();
        },
        delete: async (id) => {
            const headers = api.products.getAuthHeaders();
            const res = await fetch(`${API_URLS.PRODUCT}/products/${id}`, {
                method: 'DELETE',
                headers: { ...headers }
            });
            if (!res.ok) throw new Error('Failed to delete product');
            return res.json();
        }
    },
    orders: {
        create: async (orderData) => {
            const res = await fetch(`${API_URLS.ORDER}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });
            if (!res.ok) throw new Error('Failed to create order');
            return res.json();
        },
        listByMerchant: async (merchantId) => {
            const res = await fetch(`${API_URLS.ORDER}/orders/merchant/${merchantId}`);
            if (!res.ok) throw new Error('Failed to fetch orders');
            return res.json();
        }
    }
};
