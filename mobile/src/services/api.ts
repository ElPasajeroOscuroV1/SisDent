import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/sisdent/backend", // ⚠️ cambia a tu IP si pruebas en móvil físico
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
