import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API,
  headers: { "Content-Type": "application/json" },
});

export const submitLead = (payload) => api.post("/leads", payload).then((r) => r.data);
export const aiDesignIdeas = (payload) =>
  api.post("/ai/design-ideas", payload).then((r) => r.data);
export const listLeads = (password) =>
  api.get("/leads", { headers: { "x-admin-password": password } }).then((r) => r.data);
