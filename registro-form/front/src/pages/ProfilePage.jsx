import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Toolbar } from "primereact/toolbar";
import { Avatar } from "primereact/avatar";

export default function ProfilePage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const userId = localStorage.getItem("user");
  const token = localStorage.getItem("token");
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:5000/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (res.ok) {
          setUsername(data.username);
          setEmail(data.email);
          localStorage.setItem("username", data.username);
        } else {
          console.error("Error al cargar usuario:", data.message);
        }
      } catch (err) {
        console.error("Error al cargar usuario:", err);
      }
    };
    if (userId) fetchUser();
  }, [userId]);

  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:5000/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Error al actualizar");
        return;
      }

      setMessage(data.message);
    } catch (error) {
      console.error(error);
      setMessage("Error de conexión con el servidor");
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const centerContent = (
    <div className="flex flex-wrap justify-start items-start ml-6 text-white gap-3">
      <button
        className="p-link p-ripple border-circle h-3rem w-3rem"
        onClick={handleLogout}
        title="Cerrar sesión"
      >
        <i className="pi pi-power-off text-2xl text-white"></i>
      </button>
      <button
        className="p-link p-ripple border-circle h-3rem w-3rem"
        onClick={() => navigate("/users")}
      >
        <i className="pi pi-user text-2xl"></i>
      </button>
      <button className="p-link p-ripple border-circle h-3rem w-3rem">
        <i className="pi pi-search text-2xl"></i>
      </button>
    </div>
  );

  const endContent = (
    <React.Fragment>
      <div className="flex justify-between align-items-center mr-6 gap-2">
        <span className="flex justify-start font-md text-white pr-2">
          {username}
        </span>
        <Avatar
          image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
          shape="circle"
          className="flex justify-end"
        />
      </div>
    </React.Fragment>
  );

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-gradient-to-br from-[#162035] to-[#325480]">
      <div className="w-full sm:w-11/12 md:w-3/5 lg:w-3/5">
        <Toolbar
          start={centerContent}
          end={endContent}
          className="bg-gray-900 shadow-2"
          style={{
            borderRadius: "3rem",
            backgroundImage:
              "linear-gradient(to right, var(--bluegray-500), var(--bluegray-800))",
          }}
        />
        <div
          className="mt-6 mx-auto p-6 bg-gray-900 rounded-2xl shadow-lg flex flex-col gap-4"
          style={{
            width: "100%",
            maxWidth: "1200px",
            height: "75vh",

            borderRadius: "3rem",
            backgroundImage:
              "linear-gradient(to right, var(--bluegray-500), var(--bluegray-800))",
          }}
        >
          <h2 className="text-white text-lg mb-8">Editar Perfil</h2>

          <input
            type="text"
            placeholder={username || "Nombre"}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-3 rounded-lg bg-gray-800/40 text-white border border-gray-700"
          />

          <input
            type="email"
            placeholder={email || "Correo"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg bg-gray-800/40 text-white border border-gray-700"
          />

          <input
            type="password"
            placeholder="Nueva Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg bg-gray-800/40 text-white border border-gray-700"
          />
          <button
            onClick={handleUpdate}
            className="p-3 mt-6 bg-[#1b2a33] rounded-lg hover:bg-[#2f6180] text-white"
          >
            Guardar Cambios
          </button>

          {message && <p className="text-green-500 mt-2">{message}</p>}
        </div>
      </div>
    </div>
  );
}
