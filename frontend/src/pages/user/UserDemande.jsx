import { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Edit, ChevronLeft, ChevronRight } from "lucide-react"; 

const UserDemande = () => {
  const [demandes, setDemandes] = useState([]);
  const [materiels, setMateriels] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentDemande, setCurrentDemande] = useState(null);
  const user = JSON.parse(sessionStorage.getItem("user") || "{}");
  const [formData, setFormData] = useState({
    materiel_id: "",
    utilisateur_id: user.id,
    etat: "en_attente",
    raison: "",
  });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // 🔹 10 éléments par page

  const fetchDemandes = async () => {
    try {
      const res = await api.get(`/demandes/user/${user.id}`);
      setDemandes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 📦 Charger les données
  useEffect(() => {
    Promise.all([
      api.get(`/materiels`).then((res) => setMateriels(res.data)),
    ]);
    fetchDemandes();
  }, []);

  // 🔹 Pagination logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = demandes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(demandes.length / itemsPerPage);

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  const handleAdd = () => {
    setCurrentDemande(null);
    setFormData({
      materiel_id: "",
      utilisateur_id: user.id,
      etat: "en_attente",
      raison: "",
    });
    setShowModal(true);
  };

  const handleEdit = (t) => {
    setCurrentDemande(t);
    setFormData(t);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentDemande) {
        await api.put(`/demandes/${currentDemande.id}`, formData);
      } else {
        await api.post("/demandes", formData);
      }
      fetchDemandes();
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
          Vos Demandes
        </h2>

        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
        >
          Nouvelle Demande
        </button>
      </div>

      {/* Tableau des demandes */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400 border-separate border-spacing-y-1">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Matériel</th>
              <th className="px-6 py-3">Raison</th>
              <th className="px-6 py-3">État</th>
              <th className="px-6 py-3">Modif</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((d) => (
              <tr
                key={d.id}
                className="bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg transition"
              >
                <td className="px-6 py-4">{d.id}</td>
                <td className="px-6 py-4">{d.materiel?.nom} ({d.materiel?.code})</td>
                <td className="px-6 py-4">{d.raison || "-"}</td>
                <td className="px-6 py-4">
                  <span
                      className={`px-3 py-1 rounded text-white ${
                        d.etat === "approuvée" ? "bg-green-500" : d.etat === "en_attente"?"bg-yellow-500": "bg-red-500"
                      }`}
                    >
                      {d.etat}
                    </span>
                </td>
                <td className="px-6 py-4 flex justify-center space-x-3">
                  <button
                    onClick={() => handleEdit(d)}
                    title="Modifier"
                    className="text-blue-500 hover:text-blue-700 cursor-pointer"
                    disabled={d.etat !== "en_attente"}
                  >
                    <Edit size={20} />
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
              {currentDemande ? "Modifier la Demande" : "Nouvelle Demande"}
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
      
              {/* Raison */}
              <textarea
                name="raison"
                value={formData.raison}
                onChange={handleChange}
                placeholder="Raison de la demande (facultatif)"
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

export default UserDemande;

