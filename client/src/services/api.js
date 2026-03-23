import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5002/api",
});

export const uploadFile = (formData) => API.post("/upload", formData);
export const getData = (page = 1) => API.get(`/data?page=${page}`);
export const getStats = () => API.get("/data/stats");
export const filterData = (key, value) =>
  API.get(`/data/filter?key=${key}&value=${value}`);