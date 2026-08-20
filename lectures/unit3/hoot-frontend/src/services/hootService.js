import api from "./api";

export async function index() {
    try {
        const res = await api.get('/hoots')
        return res.data;
    } catch (error) {
        console.log(error);
    }
}

export async function show(id) {
    try {
        const res = await api.get(`/hoots/${id}`)
        return res.data
    } catch (error) {
        console.log(error);
    }
}

export async function create(formData) {
    try {
        const res = await api.post('/hoots', formData)
        return res.data
    } catch (error) {
        console.log(error)
    }
}

export async function update(hootId, hootFormData) {
     try {
        const res = await api.put(`/hoots/${hootId}`, hootFormData)
        return res.data
    } catch (error) {
        console.log(error)
    }
}

export async function createComment(hootId, commentFormData) {
    const res = await api.post(`/hoots/${hootId}/comments`, commentFormData)
    return res.data
}

export async function deleteHoot(hootId) {
    try {
        const res = await api.delete(`/hoots/${hootId}`)
        return res.data
    } catch (error) {
        console.log(error)
    }
}