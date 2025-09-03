import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { LogIn } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost/sisdent/backend/auth/login.php",
        { username, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.success) {
        const user = res.data.user;
        // Guardar usuario completo y rol
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("role", user.role);

        // Redirigir según rol
        switch (user.role) {
          case "admin":
            window.location.href = "/dashboard/admin";
            break;
          case "reception":
            window.location.href = "/dashboard/reception";
            break;
          case "doctor":
            window.location.href = "/dashboard/doctor";
            break;
          default:
            window.location.href = "/dashboard";
        }
      } else {
        setError("Usuario o contraseña incorrectos");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-sky-500 to-indigo-600 p-4">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Bienvenido a <span className="text-indigo-600">SISDENT</span>
        </h1>

        {error && (
          <div className="mb-4 p-2 text-sm text-red-600 bg-red-100 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Ingrese su usuario"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="********"
              required
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-semibold shadow-md hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Ingresando..." : "Iniciar Sesión"}
            <LogIn className="w-5 h-5" />
          </motion.button>
        </form>

        <p className="mt-6 text-sm text-gray-600 text-center">
          ¿Olvidó su contraseña?{" "}
          <a href="#" className="text-indigo-600 font-medium hover:underline">
            Recuperar
          </a>
        </p>
      </motion.div>
    </div>
  );
}
