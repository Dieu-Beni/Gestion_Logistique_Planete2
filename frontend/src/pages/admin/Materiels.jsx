import React, { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Eye, Edit, Trash2, ChevronLeft, ChevronRight, FolderOpen, FileArchive  } from "lucide-react";
import MaterielFiles from "../../components/MaterielFiles";


const Materiels = () => {
  const [materiels, setMateriels] = useState([]);
  const [categories, setCategories] = useState([]);
  const [campusList, setCampusList] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [currentMateriel, setCurrentMateriel] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    categorie_id: "",
    campus_id: "",
    utilisateur_id: '',
    etat: "bon",
    statut: "disponible",
    prix_unitaire: "",
    date_acquisition: "",
    observations: "",
    quantite: 1,
  });

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4; // 🔹 4 éléments par page

    const [showFilesModal, setShowFilesModal] = useState(false);
    const handleFiles = (materiel) => {
      setCurrentMateriel(materiel);
      setShowFilesModal(!showFilesModal);
    };



  // 🔹 Charger les données initiales
  const fetchMateriels = async () => {
    try {
      const res = await api.get("/materiels");
      setMateriels(res.data);
      console.log(res.data);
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

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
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

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Promise.all([fetchMateriels(), fetchCategories(), fetchCampus(), fetchUsers()]);
  }, []);

  // 🔹 Ouvrir le modal
  const handleAdd = () => {
    setCurrentMateriel(null);
    setFormData({
      nom: "",
      description: "",
      categorie_id: "",
      campus_id: "",
      utilisateur_id: '',
      etat: "bon",
      statut: "disponible",
      prix_unitaire: "",
      date_acquisition: "",
      observations: "",
      quantite: 1,
    });
    setShowModal(true);
  };

  const handleEdit = (materiel) => {
    setCurrentMateriel(materiel);
    setFormData({
      ...materiel,
      quantite: 1,
    });
    setShowModal(true);
  };

  const handleDetails = (materiel) => {
    setCurrentMateriel(materiel);
    setShowDetails(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce matériel ?")) return;
    try {
      await api.delete(`/materiels/${id}`);
      setMateriels(materiels.filter((m) => m.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentMateriel) {
        await api.put(`/materiels/${currentMateriel.id}`, formData);
      } else {
        await api.post("/materiels", formData);
      }
      await fetchMateriels();
      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleExport = (e) => {
  const value = e.target.value;
  if (value === "pdf") {
    window.open("http://localhost:8000/api/materiels/export/pdf", "_blank");
  } else if (value === "excel") {
    window.open("http://localhost:8000/api/materiels/export/excel", "_blank");
  }
};
  

  return (
    <div className="container mx-auto p-4 bg-gray-100 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Gestion des Matériels
        </h2>
        <div className="flex gap-4">
        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
        >
          Ajouter un matériel
        </button>
          <select onChange={handleExport} defaultValue="" className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer">
            <option value="" disabled>Exporter en...</option>
            <option value="pdf" className="cursor-pointer">📄 PDF</option>
            <option value="excel" className="cursor-pointer">📊 Excel</option>
          </select>
        </div>

      </div>

      {/* Tableau des matériels */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400 border-separate border-spacing-y-1">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">QR</th>
              <th className="px-6 py-3">Code</th>
              <th className="px-6 py-3">Nom</th>
              <th className="px-6 py-3">Catégorie</th>
              <th className="px-6 py-3">Campus</th>
              <th className="px-6 py-3">État</th>
              <th className="px-6 py-3">Statut</th>
              <th className="px-6 py-3">Prix</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((m) => (
              <tr
                key={m.id}
                className="bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-lg transition"
              >
                <td className=""><img src={"http://localhost:8000/storage/"+m.fichiers[0]?.path} alt="" srcSet="" width={80}/></td>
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
                  {/* 📁 Icône Fichiers */}
                  <button
                    onClick={() => handleFiles(m)}
                    title="Gérer les fichiers"
                    className="cursor-pointer text-purple-500 hover:text-purple-700"
                  >
                    <FolderOpen size={20} />
                  </button>

                  {/* ✏️ Icône Modifier */}
                  <button
                    onClick={() => handleEdit(m)}
                    title="Modifier"
                    className="cursor-pointer text-blue-500 hover:text-blue-700"
                  >
                    <Edit size={20} />
                  </button>

                  {/* 🗑️ Icône Supprimer */}
                  <button
                    onClick={() => handleDelete(m.id)}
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

      {/* MODAL AJOUT / MODIF */}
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
              {currentMateriel ? "Modifier le matériel" : "Ajouter un matériel"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Nom du matériel"
                className="border rounded w-full p-2"
                required
              />

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                className="border rounded w-full p-2"
              ></textarea>

              <select
                name="categorie_id"
                value={formData.categorie_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Sélectionner une catégorie --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>

              <select
                name="campus_id"
                value={formData.campus_id}
                onChange={handleChange}
                className="border rounded w-full p-2"
                required
              >
                <option value="">-- Sélectionner un campus --</option>
                {campusList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nom}
                  </option>
                ))}
              </select>
              {currentMateriel && (
                <select
                  name="utilisateur_id"
                  value={formData.utilisateur_id}
                  onChange={handleChange}
                  className="border rounded w-full p-2"
                >
                  <option value="">-- Affecter à (optionnel) --</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nom} {u.prenom}
                    </option>
                  ))}
                </select>
              )}

              <div className="flex gap-2">
                <select
                  name="etat"
                  value={formData.etat}
                  onChange={handleChange}
                  className="border rounded w-1/2 p-2"
                >
                  <option value="neuf">Neuf</option>
                  <option value="bon">Bon</option>
                  <option value="endommagé">Endommagé</option>
                  <option value="hors_service">Hors service</option>
                </select>

                <select
                  name="statut"
                  value={formData.statut}
                  onChange={handleChange}
                  className="border rounded w-1/2 p-2"
                >
                  <option value="disponible">Disponible</option>
                  <option value="attribué">Attribué</option>
                  <option value="en_transfert">En transfert</option>
                  <option value="réformé">Réformé</option>
                </select>
              </div>

              <input
                type="number"
                name="prix_unitaire"
                value={formData.prix_unitaire}
                onChange={handleChange}
                placeholder="Prix unitaire (FCFA)"
                className="border rounded w-full p-2"
              />

              {!currentMateriel && (
                <input
                  type="number"
                  name="quantite"
                  value={formData.quantite}
                  onChange={handleChange}
                  placeholder="Quantité"
                  className="border rounded w-full p-2"
                  required
                />
              )}

              <input
                type="date"
                name="date_acquisition"
                value={formData.date_acquisition}
                onChange={handleChange}
                className="border rounded w-full p-2"
              />

              <textarea
                name="observations"
                value={formData.observations}
                onChange={handleChange}
                placeholder="Observations"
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
      {/* MODAL GESTION FICHIERS */}
      {showFilesModal && (
        <MaterielFiles
          materielId={currentMateriel.id}
          onClose={() => setShowFilesModal(false)}
        />
      )}
    </div>
  );
};

export default Materiels;
