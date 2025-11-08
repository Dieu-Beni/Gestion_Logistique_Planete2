import { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Edit, Trash2 } from "lucide-react";

const Reclamations = () => {
  const [reclamations, setReclamations] = useState([]);
  const [materiels, setMateriels] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentReclamation, setCurrentReclamation] = useState(null);
  const [formData, setFormData] = useState({
    materiel_id: "",
    utilisateur_id: "",
    description: "",
    etat: "en_cours",
  });

  // 🔹 Récupération des données
  const fetchReclamations = async () => {
    try {
      const res = await api.get("/reclamations");
      setReclamations(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchMateriels = async () => {
    try {
      const res = await api.get("/materiels");
      setMateriels(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReclamations();
    fetchMateriels();
    fetchUsers();
  }, []);

  // 🔹 Gestion des formulaires
  const handleAdd = () => {
    setCurrentReclamation(null);
    setFormData({
      materiel_id: "",
      utilisateur_id: "",
      description: "",
      etat: "en_cours",
    });
    setShowModal(true);
  };

  const handleEdit = (reclamation) => {
    setCurrentReclamation(reclamation);
    setFormData(reclamation);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette réclamation ?")) return;
    try {
      await api.delete(`/reclamations/${id}`);
      setReclamations(reclamations.filter((r) => r.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentReclamation) {
        await api.put(`/reclamations/${currentReclamation.id}`, formData);
      } else {
        await api.post("/reclamations", formData);
      }
      await fetchReclamations();
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto p-4 bg-gray-100 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Gestion des Réclamations
        </h2>

        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
        >
          Ajouter une réclamation
        </button>
      </div>

      {/* Tableau des réclamations */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Matériel</th>
              <th className="px-6 py-3">Utilisateur</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3">État</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reclamations.map((r) => (
              <tr
                key={r.id}
                className="odd:bg-white even:bg-gray-50 border-b dark:border-gray-700"
              >
                <td className="px-6 py-4">{r.id}</td>
                <td className="px-6 py-4">{r.materiel?.nom || "-"}</td>
                <td className="px-6 py-4">
                  {r.utilisateur?.nom} {r.utilisateur?.prenom}
                </td>
                <td className="px-6 py-4">{r.description}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded text-white ${
                      r.etat === "résolue" ? "bg-green-500" : "bg-yellow-500"
                    }`}
                  >
                    {r.etat}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(r)}
                    className="px-4 py-2 text-blue-500 rounded hover:text-blue-600 cursor-pointer"
                    title="Modifier"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(r.id)}
                    title="Supprimer"
                    className="px-4 py-2 text-red-500 rounded hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal ajout / modification */}
      {showModal && ( 
        <div
          className="fixed inset-0 bg-grey backdrop-blur bg-opacity-25 flex items-center justify-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              {currentReclamation
                ? "Modifier la réclamation"
                : "Nouvelle réclamation"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Matériel */}
              <select
                name="materiel_id"
                value={formData.materiel_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Sélectionner un matériel --</option>
                {materiels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nom}
                  </option>
                ))}
              </select>

              {/* Utilisateur */}
              <select
                name="utilisateur_id"
                value={formData.utilisateur_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Sélectionner un utilisateur --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nom} {u.prenom}
                  </option>
                ))}
              </select>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description du problème"
                className="border rounded w-full p-2"
                required
              ></textarea>

              <select
                name="etat"
                value={formData.etat}
                onChange={handleChange}
                className="border rounded w-full p-2"
              >
                <option value="en_cours">En cours</option>
                <option value="résolue">Résolue</option>
              </select>

              <div className="flex justify-between">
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
    </div>
  );
};

export default Reclamations;
