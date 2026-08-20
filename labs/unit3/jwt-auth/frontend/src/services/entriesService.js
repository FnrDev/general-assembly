import api from "./api"

export async function getMyEntries() {
    const response = await api.get('/entries/my-entries')
    return response.data
}

export async function getAllEntries() {
    const response = await api.get('/entries')
    return response.data
}

export async function createEntry(body) {
    const response = await api.post('/entries', body)
    return response.data
}