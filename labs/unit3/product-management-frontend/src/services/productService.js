import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL
})

export async function getProducts() {
    const response = await api.get('/products')
    return response.data
}

export async function getProductById(id) {
    const response = await api.get(`/products/${id}`)
    return response.data
}

export async function createProduct(body) {
    const response = await api.post('/products/create', body)
    return response.data
}

export async function updateProduct(id, body) {
    const response = await api.put(`/products/${id}`, body)
    return response.data
}

export async function deleteProduct(id) {
    const response = await api.delete('/products')
    return response.data
}