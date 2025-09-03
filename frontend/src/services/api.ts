import axios from "axios";

const API_URL = "http://localhost/sisdent/backend";

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Funciones
export const loginUser = (username: string, password: string) =>
  api.post("/auth/login.php", { username, password });

export const getPatients = () => api.get("/controllers/patientController.php");

export const createPatient = (data: { name: string; lastname: string; ci: string; phone: string }) =>
  api.post("/controllers/patientController.php", data);

export const updatePatient = (id: number, data: any) =>
  api.put(`/controllers/patientController.php?id=${id}`, data);

export const getLastMedicalHistory = (id: number) =>
  api.get(`/controllers/patientController.php?history=${id}`);
