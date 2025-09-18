import axios from "axios";

export const API_URL = "http://localhost:8081/api"; // <-- only /api

// axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Resume API calls
export const getResumes = () => api.get("/resumes");
export const createResume = (data) => api.post("/resumes", data);
export const updateResume = (id, data) => api.put(`/resumes/${id}`, data);
export const deleteResume = (id) => api.delete(`/resumes/${id}`);
