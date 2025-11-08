import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const links = [
    { to: "/dashboard", label: "Tableau de bord" },
    { to: "/users", label: "Utilisateurs" },
    { to: "/campus", label: "Campus" },
    { to: "/categories", label: "Catégories" },
    { to: "/materiels", label: "Matériels" },
    { to: "/transferts", label: "Transferts" },
    { to: "/reclamations", label: "Réclamations" },
    { to: "/demandes", label: "Demandes" },
    { to: "/profil", label: "Profil" },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-gray-200 min-h-screen flex flex-col">
      <div className="p-6 text-center border-b border-gray-700 h-22">
        <h2 className="text-lg font-semibold text-white">Menu</h2>
      </div>
      <ul className="flex-1 p-4 space-y-2">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              className={`block px-3 py-2 rounded-md transition ${
                pathname === to
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-800 hover:text-white"
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
