import { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editUsername, setEditUsername] = useState(""); // Nuevo username
  const [editEmail, setEditEmail] = useState(""); // Nuevo email

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error al traer usuarios:", err);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (user) => {
    setEditUserId(user.id);
    setEditUserName(user.username);
    setEditEmail(user.email);
  };
  //   Ahora guardo cambios:
  const handleSave = async (id) => {
    try {
      await fetch(`http://127.0.0.1:5000/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: editUsername, email: editEmail }),
      });
      setUsers(
        users.map((u) =>
          u.id === id ? { ...u, username: editUsername, email: editEmail } : u
        )
      );
      setEditUserId(null);
    } catch (err) {
      console.error("Error al actualizar usuario:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://127.0.0.1:5000/users/${id}`, { method: "DELETE" });
      setUsers(users.filter((u) => u.id !== id)); //aca actualiza la lista local
    } catch (err) {
      console.error("Error al eliminar usuario:", err);
    }
  };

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
                <span>
                  {user.username} - {user.email}
                </span>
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
