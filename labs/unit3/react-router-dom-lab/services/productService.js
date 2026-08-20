import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_API_URL
})

export async function creatProduct(body) {
    try {
        const response = await api.post('/products', body)
        return response.data
    } catch (error) {
        return error
    }
}

export async function listProducts() {
    try {
        const response = await api.get('/products')
        return response.data
    } catch (error) {
        return error
    }
}

export async function getProduct(id) {
    try {
        const response = await api.get(`/products/${id}`)
        return response.data
    } catch (error) {
        return error
    }
}

export async function deleteProduct(id) {
    try {
        const response = await api.delete(`/products/${id}`)
        return response.data
    } catch (error) {
        return error
    }
}