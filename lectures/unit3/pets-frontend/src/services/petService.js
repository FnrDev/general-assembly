import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_API_URL
})

export async function getAllPets() {
    const response = await api.get('/pets')
    return response.data
}

export async function getPetById(id) {
    const response = await api.get(`/pets/${id}`)
    return response.data
}

export async function deletePetById(id) {
    const response = await api.delete(`/pets/${id}`)
    return response.data
}

export async function createPet(body) {
    const response = await api.post('/pets', body)
    return response.data
}

export async function updatePet(id, body) {
    const response = await api.put(`/pets/${id}`, body)
    return response.data
}