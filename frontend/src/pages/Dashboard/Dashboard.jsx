import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import {
  Users,
  Package,
  Building,
  Layers,
  Send,
  MessageSquare,
  ClipboardList,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [stats, setStats] = useState({
    utilisateurs: 0,
    campus: 0,
    categories: 0,
    materiels: 0,
    transferts: 0,
    reclamations: 0,
    demandes: 0,
  });

  const [activity, setActivity] = useState([]);

  const fetchStats = async () => {
    try {
      const res = await api.get("/stats"); // 🔹 ton endpoint global
      setStats(res.data);
      setActivity(res.data.transferts_par_mois || []);
    } catch (error) {
      toast.error("Erreur lors du chargement des statistiques.");
      console.error(error);
    }
  };
  
  useEffect(() => {
    fetchStats();
  }, []);


  const cards = [
    { title: "Utilisateurs", value: stats.utilisateurs, icon: <Users className="text-blue-500" /> },
    { title: "Campus", value: stats.campus, icon: <Building className="text-green-500" /> },
    { title: "Catégories", value: stats.categories, icon: <Layers className="text-yellow-500" /> },
    { title: "Matériels", value: stats.materiels, icon: <Package className="text-purple-500" /> },
    { title: "Transferts", value: stats.transferts, icon: <Send className="text-pink-500" /> },
    { title: "Réclamations", value: stats.reclamations, icon: <MessageSquare className="text-red-500" /> },
    { title: "Demandes", value: stats.demandes, icon: <ClipboardList className="text-indigo-500" /> },
  ];

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Tableau de bord
      </h2>

      {/* === Statistiques principales === */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg mr-4">
              {card.icon}
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {card.title}
              </h3>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* === Graphique des transferts === */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow mb-8">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Activité des transferts par mois
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={activity}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mois" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#3b82f6" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* === Dernières demandes === */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Dernières demandes
        </h3>
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Utilisateur</th>
              <th className="px-6 py-3">Matériel</th>
              <th className="px-6 py-3">État</th>
            </tr>
          </thead>
          <tbody>
            {(stats.dernières_demandes || []).slice(0, 5).map((d, i) => (
              <tr
                key={i}
                className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="px-6 py-4">{d.utilisateur?.nom}</td>
                <td className="px-6 py-4">{d.materiel?.nom}</td>
                <td className="px-6 py-4">{d.etat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
