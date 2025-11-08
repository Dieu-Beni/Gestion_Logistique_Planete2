import React, { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Eye, Edit, Trash2, ChevronLeft, ChevronRight } from "lucide-react"; // ajout des flèches

const Transfert = () => {
  const [transferts, setTransferts] = useState([]);
  const [materiels, setMateriels] = useState([]);
  const [campusList, setCampusList] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [currentTransfert, setCurrentTransfert] = useState(null);
  const [formData, setFormData] = useState({
    materiel_id: "",
    campus_source_id: "",
    campus_destination_id: "",
    utilisateur_source_id: "",
    utilisateur_destination_id: "",
    etat: "en_cours",
    commentaire: "",
    cree_par: JSON.parse(sessionStorage.getItem("user") || "{}").id,
  });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // 🔹 10 éléments par page

  // 📦 Charger les données
  useEffect(() => {
    Promise.all([
      api.get("/transferts").then((res) => setTransferts(res.data)),
      api.get("/materiels").then((res) => setMateriels(res.data)),
      api.get("/campus").then((res) => setCampusList(res.data)),
      api.get("/users").then((res) => setUsers(res.data)),
    ]);
  }, []);

  // 🔹 Pagination logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = transferts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(transferts.length / itemsPerPage);

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  const handleAdd = () => {
    setCurrentTransfert(null);
    setFormData({
      materiel_id: "",
      campus_source_id: "",
      campus_destination_id: "",
      utilisateur_source_id: "",
      utilisateur_destination_id: "",
      etat: "en_cours",
      commentaire: "",
      cree_par: JSON.parse(sessionStorage.getItem("user") || "{}").id,
    });
    setShowModal(true);
  };

  const handleEdit = (t) => {
    setCurrentTransfert(t);
    setFormData(t);
    setShowModal(true);
  };

  const handleDetails = (t) => {
    setCurrentTransfert(t);
    setShowDetails(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce transfert ?")) return;
    try {
      await api.delete(`/transferts/${id}`);
      setTransferts(transferts.filter((t) => t.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentTransfert) {
        await api.put(`/transferts/${currentTransfert.id}`, formData);
      } else {
        await api.post("/transferts", formData);
      }
      const res = await api.get("/transferts");
      setTransferts(res.data);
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
          Gestion des Transferts
        </h2>

        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
        >
          Nouveau Transfert
        </button>
      </div>

      {/* Tableau des transferts */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400 border-separate border-spacing-y-1">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Matériel</th>
              <th className="px-6 py-3">Source</th>
              <th className="px-6 py-3">Destination</th>
              <th className="px-6 py-3">État</th>
              <th className="px-6 py-3">Commentaire</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((t) => (
              <tr
                key={t.id}
                className="bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg transition"
              >
                <td className="px-6 py-4">{t.id}</td>
                <td className="px-6 py-4">{t.materiel?.nom} ({t.materiel?.code})</td>
                <td className="px-6 py-4">{t.source_campus?.nom || "-"}</td>
                <td className="px-6 py-4">{t.destination_campus?.nom || "-"}</td>
                <td className="px-6 py-4">{t.etat}</td>
                <td className="px-6 py-4">{t.commentaire}</td>
                <td className="px-6 py-4 flex justify-center space-x-3">
                  <button
                    onClick={() => handleDetails(t)}
                    title="Voir détails"
                    className="text-green-500 hover:text-green-700 cursor-pointer"
                  >
                    <Eye size={20} />
                  </button>
                  <button
                    onClick={() => handleEdit(t)}
                    title="Modifier"
                    className="text-blue-500 hover:text-blue-700 cursor-pointer"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    title="Supprimer"
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-4 space-x-3">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className={`p-2 rounded ${
              currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:bg-blue-100"
            }`}
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-gray-700 dark:text-gray-300">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className={`p-2 rounded ${
              currentPage === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:bg-blue-100"
            }`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* ... (modales de détails et d’ajout restent identiques) */}
      {/* 🔹 MODAL DETAILS */}
      {showDetails && currentTransfert && (
        <div
          className="fixed inset-0 bg-blue bg-opacity-25 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setShowDetails(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              Détails du transfert #{currentTransfert.id}
            </h3>
      
            <div className="text-gray-800 dark:text-gray-200 space-y-2">
              <p><strong>Matériel :</strong> {currentTransfert.materiel?.nom} ({currentTransfert.materiel?.code})</p>
              <p><strong>Campus source :</strong> {currentTransfert.source_campus?.nom}</p>
              <p><strong>Campus destination :</strong> {currentTransfert.destination_campus?.nom}</p>
              <p><strong>Expéditeur :</strong> {currentTransfert.source_user ? `${currentTransfert.source_user.nom} ${currentTransfert.source_user.prenom}` : "-"}</p>
              <p><strong>Destinataire :</strong> {currentTransfert.destination_user ? `${currentTransfert.destination_user.nom} ${currentTransfert.destination_user.prenom}` : "-"}</p>
              <p><strong>Créé par :</strong> {currentTransfert.createur ? `${currentTransfert.createur.nom} ${currentTransfert.createur.prenom}` : "-"}</p>
              <p><strong>État :</strong> {currentTransfert.etat}</p>
              <p><strong>Commentaire :</strong> {currentTransfert.commentaire || "-"}</p>
              <p><strong>Date :</strong> {new Date(currentTransfert.created_at).toLocaleString()}</p>
            </div>
      
            <div className="mt-6 text-right">
              <button
                onClick={() => setShowDetails(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 🔹 MODAL AJOUT / MODIF */}
      {showModal && (
        <div
          className="fixed inset-0 bg-blue bg-opacity-25 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              {currentTransfert ? "Modifier le transfert" : "Nouveau transfert"}
            </h3>
      
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Sélection matériel */}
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
                    {m.nom} ({m.code})
                  </option>
                ))}
              </select>
      
              {/* Sélection campus */}
              <select
                name="campus_source_id"
                value={formData.campus_source_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Campus source --</option>
                {campusList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>
      
              <select
                name="campus_destination_id"
                value={formData.campus_destination_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Campus destination --</option>
                {campusList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>
      
              <select
                name="utilisateur_destination_id"
                value={formData.utilisateur_destination_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
              >
                <option value="">-- Affecter à --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nom} {u.prenom}
                  </option>
                ))}
              </select>
      
              <select
                name="utilisateur_source_id"
                value={formData.utilisateur_source_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
              >
                <option value="">-- Detenteur --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nom} {u.prenom}
                  </option>
                ))}
              </select>
      
              {/* État */}
              <select
                name="etat"
                value={formData.etat}
                onChange={handleChange}
                className="border rounded w-full p-2"
              >
                <option value="en_cours">En cours</option>
                <option value="livré">Livré</option>
                <option value="annulé">Annulé</option>
              </select>
      
              {/* Commentaire */}
              <textarea
                name="commentaire"
                value={formData.commentaire}
                onChange={handleChange}
                placeholder="Commentaire"
                className="border rounded w-full p-2"
              ></textarea>
      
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

export default Transfert;

