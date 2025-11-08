import { useState, useEffect } from "react";
import { api } from "../api/axios";
import { Eye, Download, Trash2, Upload, FileSpreadsheet, FileText } from "lucide-react";

const MaterielFiles = ({ materielId }) => {
  const [fichiers, setFichiers] = useState([]);
  const [file, setFile] = useState(null);

  const fetchFiles = async () => {
    try {
      const res = await api.get(`/materiels/${materielId}/fichiers`);
      setFichiers(res.data);
      console.log(res.data);
      console.log(materielId);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [materielId]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const form = new FormData();
    form.append("materiel_id", materielId);
    form.append("file", file);
    form.append("nom", e.target.nom.value);

    try {
      await api.post(`/materiels/fichiers`, form, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setFile(null);
      e.target.reset();
      fetchFiles();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce fichier ?")) return;
    try {
      await api.delete(`/materiels/fichiers/${id}`);
      fetchFiles();
    } catch (err) {
      console.error(err);
    }
  };

  const openFile = (path) => {
    window.open(`http://localhost:8000/storage/${path}`, "_blank");
  };

  const downloadFile = (id) => {
    window.open(`http://localhost:8000/api/materiels/fichiers/${id}/download`, "_blank");
  };

  const exportPDF = () => {
    window.open(`http://localhost:8000/api/materiels/${materielId}/export/pdf`, "_blank");
  };

  const exportExcel = () => {
    window.open(`http://localhost:8000/api/materiels/${materielId}/export/excel`, "_blank");
  };

  return (
    <div className="mt-5 bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
      <h3 className="text-lg font-bold mb-3">📎 Documents & QR Codes du matériel</h3>

      {/* Upload */}
      <form onSubmit={handleUpload} className="flex space-x-2 mb-4">
        <input 
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 rounded w-full"
        />
        <input type="text" className="border p-2 rounded w-full" name="nom" placeholder="Le nom du fichier"/>
        <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center">
          <Upload size={18} className="mr-1" /> Ajouter
        </button>
      </form>

      {/* Table files */}
      <table className="w-full text-sm border rounded">
        <thead className="bg-gray-200 dark:bg-gray-700 text-left">
          <tr>
            <th className="p-2">Nom</th>
            <th className="p-2">Type</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {fichiers.length > 0 ? (
            fichiers.map((f) => (
              <tr key={f.id} className="border-b">
                <td className="p-2">{f.nom}</td>
                <td className="p-2">{f.type}</td>
                <td className="p-2 flex space-x-3">
                  <button onClick={() => openFile(f.path)} className="text-green-600">
                    <Eye size={18} />
                  </button>
                  <button onClick={() => downloadFile(f.id)} className="text-blue-600">
                    <Download size={18} />
                  </button>
                  <button onClick={() => handleDelete(f.id)} className="text-red-600">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3" className="p-2 text-center text-gray-500">Aucun fichier</td></tr>
          )}
        </tbody>
      </table>

      {/* Export buttons */}
      <div className="flex space-x-2 mt-4">
        <button onClick={exportPDF} className="bg-red-600 text-white px-3 py-2 rounded flex items-center">
          <FileText size={18} className="mr-1" /> Export PDF
        </button>
        <button onClick={exportExcel} className="bg-green-600 text-white px-3 py-2 rounded flex items-center">
          <FileSpreadsheet size={18} className="mr-1" /> Export Excel
        </button>
      </div>
    </div>
  );
};

export default MaterielFiles;
