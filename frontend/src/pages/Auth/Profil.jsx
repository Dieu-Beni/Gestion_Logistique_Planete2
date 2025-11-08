import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { User, Mail, MapPin, Shield, Edit3, LogOut, KeyRound } from "lucide-react";
import toast from "react-hot-toast";

const Profil = () => {
  const [user, setUser] = useState(JSON.parse(sessionStorage.getItem("user")) || {});
  const [editMode, setEditMode] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [formData, setFormData] = useState({ ...user });
  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [loading, setLoading] = useState(false);

  // ✅ Mise à jour du profil
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put(`/users/${user.id}`, formData);
      setUser(res.data);
      sessionStorage.setItem("user", JSON.stringify(res.data));
      toast.success("Profil mis à jour avec succès !");
      setEditMode(false);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la mise à jour du profil.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Changement de mot de passe
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.new_password !== passwordData.confirm_password) {
      toast.error("Les mots de passe ne correspondent pas !");
      return;
    }

    try {
      await api.put(`/users/${user.id}/password`, {
        current_password: passwordData.current_password,
        new_password: passwordData.new_password,
        confirm_password: passwordData.confirm_password,
      });
      toast.success("Mot de passe mis à jour avec succès !");
      setPasswordData({ current_password: "", new_password: "", confirm_password: "" });
      setShowPasswordForm(false);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du changement de mot de passe !");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    toast.success("Déconnexion réussie !");
    setTimeout(() => (window.location.href = "/login"), 800);
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePasswordInput = (e) =>
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 transition-all duration-300">
        {/* 🧑‍💼 En-tête du profil */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-gray-700 flex items-center justify-center mb-4">
            <User size={50} className="text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {user.nom} {user.prenom}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            {user.role?.toUpperCase()}
          </p>
        </div>

        {/* 🔹 Mode affichage / édition */}
        {!editMode ? (
          <>
            <div className="space-y-3 text-gray-700 dark:text-gray-300">
              <p className="flex items-center gap-2">
                <Mail size={18} /> {user.email}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={18} /> {user.campus?.nom || "Non attribué"}
              </p>
              <p className="flex items-center gap-2">
                <Shield size={18} /> Rôle : {user.role}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-between gap-3">
              <button
                onClick={() => setEditMode(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700"
              >
                <Edit3 size={18} /> Modifier
              </button>

              <button
                onClick={() => setShowPasswordForm(true)}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-600"
              >
                <KeyRound size={18} /> Changer mot de passe
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-red-600"
              >
                <LogOut size={18} /> Déconnexion
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              name="nom"
              value={formData.nom || ""}
              onChange={handleChange}
              className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Nom"
              required
            />
            <input
              type="text"
              name="prenom"
              value={formData.prenom || ""}
              onChange={handleChange}
              className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Prénom"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Email"
              required
            />

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {loading ? "Enregistrement..." : "Sauvegarder"}
              </button>
            </div>
          </form>
        )}

        {/* 🔐 SECTION CHANGEMENT DE MOT DE PASSE */}
        {showPasswordForm && (
          <div className="mt-10 border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <KeyRound size={20} /> Changer le mot de passe
            </h3>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <input
                type="password"
                name="current_password"
                value={passwordData.current_password}
                onChange={handlePasswordInput}
                placeholder="Mot de passe actuel"
                className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                required
              />
              <input
                type="password"
                name="new_password"
                value={passwordData.new_password}
                onChange={handlePasswordInput}
                placeholder="Nouveau mot de passe"
                className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                required
              />
              <input
                type="password"
                name="confirm_password"
                value={passwordData.confirm_password}
                onChange={handlePasswordInput}
                placeholder="Confirmer le mot de passe"
                className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                required
              />

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setShowPasswordForm(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                >
                  Mettre à jour
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profil;
