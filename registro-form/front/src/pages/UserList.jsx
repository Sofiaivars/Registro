import { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editUserId, setEditUserId] = useState(null);
  const [editUsername, setEditUsername] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No hay token de sesión. Por favor, inicia sesión.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/users", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          const data = await res.json();

          throw new Error(data.message || "Error al traer usuarios");
        }
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error al traer usuarios:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditUserId(user.id);
    setEditUsername(user.username);
    setEditEmail(user.email);
  };

  const handleSave = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:5000/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username: editUsername, email: editEmail }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Error al actualizar usuario");
      }

      setUsers(
        users.map((u) =>
          u.id === id ? { ...u, username: editUsername, email: editEmail } : u
        )
      );
      setEditUserId(null);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:5000/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Error al eliminar usuario");
      }

      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  if (loading) return <p className="text-white">Cargando usuarios...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <ul>
        {users.map((user) => (
          <li
            key={user.id}
            className="flex items-center justify-between mb-2 p-2 bg-gray-200 text-gray-900 rounded"
          >
            <span>
              {user.username} ({user.email})
            </span>
            {editUserId === user.id ? (
              <div className="flex gap-2">
                <input
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="p-1 rounded"
                />
                <input
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="p-1 rounded"
                />
                <button onClick={() => handleSave(user.id)}>Guardar</button>
                <button onClick={() => setEditUserId(null)}>Cancelar</button>
              </div>
            ) : (
              <div className="flex gap-2 items-center">
                <button
                  onClick={() => handleEdit(user)}
                  className="bg-yellow-500 px-2 py-1 rounded hover:bg-yellow-300"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-600 px-2 py-1 rounded hover:bg-red-500"
                >
                  Eliminar
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
