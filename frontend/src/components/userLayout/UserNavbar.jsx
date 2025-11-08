export default function UserNavbar({ onLogout }) {
  const user = JSON.parse(sessionStorage.getItem("user") || "{}");

  return (
    <nav className="bg-gray-900 border-b shadow-sm p-6 flex justify-between items-center">
      
    <h1 className="text-xl font-bold text-blue-700">
      🌍 Planète Stock — <span className="text-gray-600 text-sm">{user.role}</span>
    </h1>
      <button
        onClick={onLogout}
        className="btn bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
      >
        Déconnexion
      </button>
    </nav>
  );
}
