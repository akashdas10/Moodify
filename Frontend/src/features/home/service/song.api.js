import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    withCredentials: true
})

export async function getSong ({ mood }) {
    const response = await api.get("/api/songs", { params: { mood } })
    return response.data
}

export async function uploadSong (formData) {
    const response = await api.post("/api/songs", formData)
    return response.data
}