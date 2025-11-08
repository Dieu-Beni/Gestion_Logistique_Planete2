import React, { useState, useEffect } from "react";
import { api } from "../../api/axios";
import { Edit, Trash2 } from "lucide-react";

const Campus = () => {
  const [campusList, setCampusList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentCampus, setCurrentCampus] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    code: "",
    adresse: "",
  });

  // 🔹 Récupérer la liste des campus
  const fetchCampus = async () => {
    try {
      const res = await api.get("/campus");
      setCampusList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCampus();
  }, []);

  // 🔹 Gestion des formulaires
  const handleAdd = () => {
    setCurrentCampus(null);
    setFormData({ nom: "", code: "", adresse: "" });
    setShowModal(true);
  };

  const handleEdit = (campus) => {
    setCurrentCampus(campus);
    setFormData({
      nom: campus.nom || "",
      code: campus.code || "",
      adresse: campus.adresse || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce campus ?")) return;
    try {
      await api.delete(`/campus/${id}`);
      setCampusList(campusList.filter((c) => c.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentCampus) {
        await api.put(`/campus/${currentCampus.id}`, formData);
      } else {
        await api.post("/campus", formData);
      }
      await fetchCampus();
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
          Gestion des Campus
        </h2>

        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
        >
          Ajouter un campus
        </button>

      </div>

      {/* Tableau des campus */}
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-center text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Nom</th>
              <th className="px-6 py-3">Code</th>
              <th className="px-6 py-3">Adresse</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {campusList.map((c) => (
              <tr
                key={c.id}
                className="odd:bg-white even:bg-gray-50 border-b dark:border-gray-700"
              >
                <td className="px-6 py-4">{c.id}</td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{c.nom}</td>
                <td className="px-6 py-4">{c.code || "-"}</td>
                <td className="px-6 py-4">{c.adresse || "-"}</td>
                <td className="px-6 py-4 flex justify-center space-x-3">
                  <button
                    onClick={() => handleEdit(c)}
                    className="px-4 py-2 text-blue-500 hover:text-blue-600 cursor-pointer"
                    title="Modifier"
                  >
                    <Edit size={20}/>
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="px-4 py-2 text-red-500 rounded hover:text-red-600 cursor-pointer"
                    title="Supprimer"
                  >
                    <Trash2 size={20}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal d’ajout / modification */}
      {showModal && (
        <div
          className="fixed inset-0 bg-grey backdrop-blur-sm bg-opacity-25 flex items-center justify-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-96"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              {currentCampus ? "Modifier le campus" : "Ajouter un campus"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Nom du campus"
                className="border rounded w-full p-2"
                required
              />

              <textarea
                name="adresse"
                value={formData.adresse}
                onChange={handleChange}
                placeholder="Adresse du campus"
                className="border rounded w-full p-2"
              ></textarea>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded cursor-pointer hover:bg-gray-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer hover:bg-blue-700"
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

export default Campus;
