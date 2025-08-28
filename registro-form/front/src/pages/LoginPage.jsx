import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Error en el login");
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", data.user.id);
      localStorage.setItem("username", data.user.username);
      alert("Login exitoso ✅");
      navigate("/profile");
    } catch (err) {
      setError("Error en el servidor");
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-gradient-to-br from-[#162035] to-[#325480]">
      <form
        onSubmit={handleSubmit}
        className="rounded-lg p-6 shadow-lg w-80 bg-[#1b2a33]/90"
      >
        <h2 className="text-lg text-white font-lg mb-12 text-center">
          Iniciar Sesión
        </h2>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 rounded mb-3 bg-[#182329] text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#2f6180]"
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 rounded mb-3 bg-[#182329] text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#2f6180]"
          required
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          type="submit"
          className="p-3 mt-8 w-full bg-[#1d3d52] rounded-lg hover:bg-[#2e5770] text-white transition-colors"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
