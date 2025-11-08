import { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Edit, Trash2, Monitor } from "lucide-react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [campusList, setCampusList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showMaterielsModal, setShowMaterielsModal] = useState(false);
  const [userMateriels, setUserMateriels] = useState([]);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    role: "",
    campus_id: "",
    password: "",
  });

  // Charger tous les utilisateurs et campus
  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCampus = async () => {
    try {
      const res = await api.get("/campus");
      setCampusList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchCampus();
  }, []);

  // Voir les matériels d’un utilisateur
  const handleViewMateriels = async (user) => {
    try {
      const res = await api.get(`/users/${user.id}/materiels`);
      setUserMateriels(res.data);
      setCurrentUser(user);
      setShowMaterielsModal(true);
    } catch (error) {
      console.log(error);
    }
  };

  // Ajouter un utilisateur
  const handleAdd = () => {
    setCurrentUser(null);
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      role: "",
      campus_id: "",
      password: "",
    });
    setShowModal(true);
  };

  // Modifier un utilisateur
  const handleEdit = (user) => {
    setCurrentUser(user);
    setFormData({
      ...user,
      password: "",
      campus_id: user.campus?.id || "",
    });
    setShowModal(true);
  };

  // Supprimer un utilisateur
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // Ajouter ou modifier
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        role: formData.role,
        campus_id: formData.campus_id,
      };
      if (!currentUser || formData.password) {
        payload.password = formData.password;
      }

      if (currentUser) {
        await api.put(`/users/${currentUser.id}`, payload);
      } else {
        await api.post("/users", payload);
      }
      await fetchUsers();
      setShowModal(false);
    } catch (error) {
      console.error("Erreur:", error.response?.data || error);
      alert("Erreur lors de la sauvegarde.");
    }
  };

  // Gérer le changement dans le formulaire
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto p-4 bg-gray-100 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Gestion des Utilisateurs
        </h2>

        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
        >
          Ajouter
        </button>
      </div>

      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Nom</th>
              <th className="px-6 py-3">Prénom</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Rôle</th>
              <th className="px-6 py-3">Campus</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="odd:bg-white even:bg-gray-50 border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <td className="px-6 py-4">{u.nom}</td>
                <td className="px-6 py-4">{u.prenom}</td>
                <td className="px-6 py-4">{u.email}</td>
                <td className="px-6 py-4">{u.role}</td>
                <td className="px-6 py-4">{u.campus?.nom || "-"}</td>
                <td className="px-6 py-4 flex justify-center space-x-3">
                  <button
                    onClick={() => handleViewMateriels(u)}
                    title="Voir les matériels"
                    className="cursor-pointer text-green-500 hover:text-green-700"
                  >
                    <Monitor size={20} />
                  </button>
                  <button
                    onClick={() => handleEdit(u)}
                    title="Modifier"
                    className="cursor-pointer text-blue-500 hover:text-blue-700"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    title="Supprimer"
                    className="cursor-pointer text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔹 MODAL AJOUT / MODIFICATION UTILISATEUR */}
      {showModal && (
        <div
          className="fixed inset-0 bg-blue bg-opacity-30 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              {currentUser ? "Modifier l’utilisateur" : "Ajouter un utilisateur"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Nom"
                className="border rounded w-full p-2"
                required
              />

              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Prénom"
                className="border rounded w-full p-2"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="border rounded w-full p-2"
                required
              />

              {/* Password seulement pour création */}
              {!currentUser && (
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mot de passe"
                  className="border rounded w-full p-2"
                  required
                />
              )}

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Sélectionner un rôle --</option>
                <option value="admin">Admin</option>
                <option value="gestionnaire">Gestionnaire</option>
                <option value="utilisateur">Utilisateur</option>
              </select>

              <select
                name="campus_id"
                value={formData.campus_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
              >
                <option value="">-- Sélectionner un campus --</option>
                {campusList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>

              <div className="flex justify-between space-x-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
                >
                  Sauvegarder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔹 MODAL LISTE DES MATERIELS */}
      {showMaterielsModal && (
        <div
          className="fixed inset-0 bg-blue bg-opacity-30 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setShowMaterielsModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-[600px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              Matériels détenus par {currentUser?.nom} {currentUser?.prenom}
            </h3>
            {userMateriels.length > 0 ? (
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {userMateriels.map((m) => (
                  <li key={m.id} className="py-2 flex justify-between text-sm">
                    <span>
                      <strong>{m.nom}</strong> ({m.code})
                    </span>
                    <span className="text-gray-500">{m.campus?.nom}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-center">Aucun matériel trouvé.</p>
            )}
            <div className="text-right mt-4">
              <button
                onClick={() => setShowMaterielsModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
