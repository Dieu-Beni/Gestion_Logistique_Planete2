import { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { ChevronLeft, ChevronRight, X, CircleCheckBig } from "lucide-react"; 

const Demande = () => {
  const [demandes, setDemandes] = useState([]);
  const user = JSON.parse(sessionStorage.getItem("user") || "{}");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // 🔹 10 éléments par page

  const fetchDemandes = async () => {
    try {
      const res = await api.get(`/demandes`);
      setDemandes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 📦 Charger les données
  useEffect(() => {
    fetchDemandes();
  }, []);

  // 🔹 Pagination logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = demandes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(demandes.length / itemsPerPage);

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  const acceptDemande = async (demande) => {
    const transfertData = {
      materiel_id: demande.materiel.id,
      campus_source_id: user.campus_id,
      campus_destination_id: demande.utilisateur.campus_id,
      utilisateur_source_id: user.id,
      utilisateur_destination_id: demande.utilisateur.id,
      etat: "en_cours",
      commentaire: "",
      cree_par: user.id,
    };
    console.log(transfertData);
    try {
      await api.put(`/demandes/${demande.id}`, { ...demande, etat: "approuvée" });
      await api.post(`/transferts`,transfertData);
      fetchDemandes();
    } catch (error) {
      console.log(error);
    }
  };

  const rejectDemande = async (demande) => {
    try {
      await api.put(`/demandes/${demande.id}`, { ...demande, etat: "rejetée" });
      fetchDemandes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mx-auto p-4 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Gestion des Demandes
      </h2>

      {/* Tableau des demandes */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400 border-separate border-spacing-y-1">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Matériel</th>
              <th className="px-6 py-3">Utilisateur</th>              
              <th className="px-6 py-3">Raison</th>
              <th className="px-6 py-3">État</th>
              <th className="px-6 py-3">Actions</th>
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
                <td className="px-6 py-4">{d.utilisateur?.nom} {d.utilisateur?.prenom}</td>
                <td className="px-6 py-4">{d.raison || "-"}</td>
                <td className="px-6 py-4">{d.etat}</td>
                <td className="px-6 py-4 flex justify-center space-x-3">
                  <button
                    onClick={() => acceptDemande(d)}
                    title="Accepter"
                    className="text-green-500 hover:text-green-700 cursor-pointer"
                    disabled={d.etat === "approuvée" || d.etat === "rejetée"}
                  >
                    <CircleCheckBig size={20} />
                  </button>
                  <button
                    onClick={() => rejectDemande(d)}
                    title="Rejeter"
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                    disabled={d.etat === "approuvée" || d.etat === "rejetée"}
                  >
                    <X size={20} />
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
    </div>
  );
};

export default Demande;

