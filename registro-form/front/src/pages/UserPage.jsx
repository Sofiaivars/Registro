import UserList from "./UserList";

export default function UserPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#162035] to-[#325480] p-8 flex flex-col items-center">
      <div className="w-full sm:w-11/12 md:w-3/5 lg:w-3/5">
        <h1 className="text-3xl mb-8 text-white text-center">
          Usuarios registrados
        </h1>
        <div className="bg-gray-900 rounded-2xl p-6 shadow-lg w-full">
          <UserList />
        </div>
      </div>
    </div>
  );
}
