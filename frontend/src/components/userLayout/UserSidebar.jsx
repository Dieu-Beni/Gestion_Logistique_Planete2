import { Link, useLocation } from "react-router-dom";

export default function UserSidebar() {
  const { pathname } = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const links = [
    { to: "/user-dashboard", label: "Tableau de bord" },
    { to: "/user-materiels", label: "Matériels" },
    { to: "/user-transferts", label: "Transferts" },
    { to: "/user-reclamations", label: "Réclamations" },
    { to: "/user-demandes", label: "Demandes" },
    { to: "/user-profil", label: "Profil" },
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
