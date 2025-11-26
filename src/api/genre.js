import axios from 'axios'

const API = axios.create({
    baseURL: "http://localhost:3001"
})

export const createGenre = async (genre) => {
    return await API.post("/api/genre/create" , {name : genre})

}

export const getGenre = async (id) => {
    return await API.get("/api/genre/:id" , {name : id})
}

