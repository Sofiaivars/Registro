import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Esto evita q la pag recarge

    if (!username || !email || !password) {
      setMessage("Todos los campos son obligatorios");
      return;
    }
    if (!email.includes("@")) {
      alert("El email no es valido");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    try {
      const response = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      setMessage(data.message);
      navigate("/login");
    } catch (error) {
      setMessage("Error al conectar con servidor");
      console.error(error);
    }
  };

  return (
    <div className="p-8 bg-gray-800 text-white rounded-lg">
      <h1 className="p-8">Registro</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label htmlFor="username" className="p-2">
            Username:
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Escribe un nombre de usuario"
            autoComplete="username"
            className="w-full sm:w-64 md:w-80 lg:w-96 p-2 rounded-xl bg-blue-950 border border-blue-800 
 placeholder-gray-500"
          />
        </div>
        <div className="mb-2">
          <label htmlFor="email" className="ml-8 p-2">
            Email:
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Escribe tu email"
            className="w-full sm:w-64 md:w-80 lg:w-96 p-2 rounded-xl bg-blue-950 border border-blue-800 
 placeholder-gray-500"
          />
        </div>
        <div className="mb-2">
          <label htmlFor="password" className="p-2">
            Password:
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Escribe un password seguro"
            autoComplete="new-password"
            className="w-full sm:w-64 md:w-80 lg:w-96 p-2 rounded-xl bg-blue-950 border border-blue-800 
 placeholder-gray-500"
          />
        </div>
        <div className="p-8">
          <button
            className="p-4 cursor-pointer bg-blue-950 hover:bg-blue-900 rounded-xl"
            type="submit"
          >
            Registrarme
          </button>
        </div>
      </form>
      {message && <p className="mt-4 p-2 text-center text-lg">{message}</p>}
    </div>
  );
}
