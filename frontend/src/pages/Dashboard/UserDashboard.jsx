import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import {
  Laptop,
  Send,
  MessageSquare,
  ClipboardList,
  Building,
  User,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import toast from "react-hot-toast";

export default function UserDashboard() {
  const [stats, setStats] = useState({
    materiels: 0,
    transferts: 0,
    reclamations: 0,
    demandes: 0,
  });

  const [activity, setActivity] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = JSON.parse(sessionStorage.getItem("user"));
    setUser(u);
    fetchStats(u?.id);
  }, []);

  const fetchStats = async (userId) => {
    try {
      const res = await api.get(`stats/user/${userId}`);
      setStats(res.data.stats);
      setActivity(res.data.activity);
    } catch (error) {
      toast.error("Erreur lors du chargement du tableau de bord utilisateur");
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Mes Matériels",
      value: stats.materiels,
      icon: <Laptop className="text-blue-500" />,
    },
    {
      title: "Mes Transferts",
      value: stats.transferts,
      icon: <Send className="text-green-500" />,
    },
    {
      title: "Mes Réclamations",
      value: stats.reclamations,
      icon: <MessageSquare className="text-red-500" />,
    },
    {
      title: "Mes Demandes",
      value: stats.demandes,
      icon: <ClipboardList className="text-indigo-500" />,
    },
  ];

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Mon Tableau de Bord
      </h2>

      {/* === Infos utilisateur === */}
      {user && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow mb-8">
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full">
              <User className="text-blue-600" size={32} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {user.nom} {user.prenom}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                {user.role?.toUpperCase()} — <Building size={14} className="inline mr-1" />{" "}
                {user.campus?.nom || "Aucun campus"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* === Statistiques personnelles === */}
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

      {/* === Graphique d'activité === */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow mb-8">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Activité de mes transferts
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
    </div>
  );
}
