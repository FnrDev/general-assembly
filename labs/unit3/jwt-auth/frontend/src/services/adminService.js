import api from "./api";

export async function listAllUsers() {
    const response = await api.get('/admin')
    return response.data
}

export async function toggleAdmin(userId) {
    const response = await api.post(`/admin/toggle/${userId}`)
    return response.data
}