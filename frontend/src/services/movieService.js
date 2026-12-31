import api from "./api";

export async function getMovies() {
    const response = await api.get("/movies");
    return response.data;
}

export async function getMovieById(id) {
    const response = await api.get(`/movies/${id}`);
    return response.data;
}

export async function addMovieComment(id, comment) {
    const response = await api.post(`/movies/${id}`, comment);
    return response.data;
}