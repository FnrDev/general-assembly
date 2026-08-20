import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_BASE_API,
})

export async function index() {
    const response = await api.get('/students')
    return response.data
}

export async function getStudentById(id) {
    const { data } = await api.get(`/students/${id}`)
    return data
}

async function createStudent(body) {

}