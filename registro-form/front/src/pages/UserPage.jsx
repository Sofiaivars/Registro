import UserList from "./UserList";

export default function UsersPage() {
  return (
    <div className="p-8 bg-blue-950 min-h-screen text-white rounded-xl">
      <h1 className="text-3xl mb-8">Usuarios registrados</h1>
      <UserList />
    </div>
  );
}
