import { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Eye, ChevronLeft, ChevronRight } from "lucide-react";

function UserMateriels() {
  const [materiels, setMateriels] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  const [currentMateriel, setCurrentMateriel] = useState(null);
  

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4; // 🔹 10 éléments par page


  // 🔹 Charger les données initiales
  const fetchMateriels = async () => {
    try {
      const res = await api.get("/materiels");
      setMateriels(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  // 🔹 Pagination logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = materiels.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(materiels.length / itemsPerPage);

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  useEffect(() => {
    Promise.all([fetchMateriels()]);
  }, []);

  // 🔹 Gérer l'affichage des détails
  const handleDetails = (materiel) => {
    setCurrentMateriel(materiel);
    setShowDetails(true);
  };


  return (
    <div className="container mx-auto p-4 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Liste des Matériels
      </h2>

      {/* Tableau des matériels */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400 border-separate border-spacing-y-1">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Code</th>
              <th className="px-6 py-3">Nom</th>
              <th className="px-6 py-3">Catégorie</th>
              <th className="px-6 py-3">Campus</th>
              <th className="px-6 py-3">État</th>
              <th className="px-6 py-3">Statut</th>
              <th className="px-6 py-3">Prix</th>
              <th className="px-6 py-3">Detail</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((m) => (
              <tr
                key={m.id}
                className="bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg transition"
              >
                <td className="px-6 py-4">{m.code}</td>
                <td className="px-6 py-4">{m.nom}</td>
                <td className="px-6 py-4">{m.categorie?.nom || "-"}</td>
                <td className="px-6 py-4">{m.campus?.nom || "-"}</td>
                <td className="px-6 py-4">{m.etat}</td>
                <td className="px-6 py-4">{m.statut}</td>
                <td className="px-6 py-4">{m.prix_unitaire} FCFA</td>

                <td className="px-6 py-4 flex justify-center space-x-3">
                  {/* 👁️ Icône Détails */}
                  <button
                    onClick={() => handleDetails(m)}
                    title="Voir détails"
                    className="cursor-pointer text-green-500 hover:text-green-700"
                  >
                    <Eye size={20} />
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
            className={`p-2 rounded ${currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:bg-blue-100"}`}
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-gray-700 dark:text-gray-300">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className={`p-2 rounded ${currentPage === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:bg-blue-100"}`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
      {/* MODAL DETAILS */}
      {showDetails && currentMateriel && (
        <div
          className="fixed inset-0 bg-blue bg-opacity-30 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setShowDetails(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              Détails du matériel
            </h3>

            <div className="space-y-2 text-gray-800 dark:text-gray-200">
              <p><strong>Nom :</strong> {currentMateriel.nom}</p>
              <p><strong>Code :</strong> {currentMateriel.code}</p>
              <p><strong>Description :</strong> {currentMateriel.description || "-"}</p>
              <p><strong>Catégorie :</strong> {currentMateriel.categorie?.nom || "-"}</p>
              <p><strong>Campus :</strong> {currentMateriel.campus?.nom || "-"}</p>
              <p><strong>Utilisateur :</strong> {currentMateriel.utilisateur ? `${currentMateriel.utilisateur.nom} ${currentMateriel.utilisateur.prenom}` : "-"}</p>
              <p><strong>État :</strong> {currentMateriel.etat}</p>
              <p><strong>Statut :</strong> {currentMateriel.statut}</p>
              <p><strong>Prix unitaire :</strong> {currentMateriel.prix_unitaire} FCFA</p>
              <p><strong>Date d’acquisition :</strong> {new Date(currentMateriel.date_acquisition).toLocaleDateString()}</p>
              <p><strong>Observations :</strong> {currentMateriel.observations || "-"}</p>
            </div>

            <div className="mt-4 text-right">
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
    </div>
  );
}

export default UserMateriels;
