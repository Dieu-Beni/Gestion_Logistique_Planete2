<?php

namespace App\Http\Controllers;

use App\Models\Campus;
use Illuminate\Http\Request;

class CampusController extends Controller
{
    /**
     * Liste des campus
     */
    public function index()
    {
        $campus = Campus::withCount(['utilisateurs', 'materiels'])->orderBy('nom')->get();
        return response()->json($campus);
    }

    /**
     * Créer un nouveau campus
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255|unique:campus,nom',
            'adresse' => 'nullable|string|max:255',
        ]);

        // Étape 1️⃣ : Créer le campus sans code (on a besoin de l'ID d'abord)
        $campus = Campus::create([
            'nom' => $validated['nom'],
            'adresse' => $validated['adresse'] ?? null,
        ]);

        // Étape 2️⃣ : Générer un code basé sur le nom + ID
        $prefix = strtoupper(substr(preg_replace('/[^A-Za-z]/', '', $campus->nom), 0, 3));
        $campus->code = sprintf('%s%03d', $prefix, $campus->id);

        // Étape 3️⃣ : Sauvegarder la mise à jour
        $campus->save();

        return response()->json([
            'message' => 'Campus ajouté avec succès',
            'data' => $campus,
        ], 201);
    }


    /**
     * Afficher un campus
     */
    public function show(Campus $campus)
    {
        return response()->json($campus->load(['utilisateurs', 'materiels']));
    }

    /**
     * Mettre à jour un campus
     */
    public function update(Request $request, Campus $campus)
    {
        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255|unique:campus,nom,' . $campus->id,
            'code' => 'nullable|string|max:50|unique:campus,code,' . $campus->id,
            'adresse' => 'nullable|string|max:255',
        ]);

        $campus->update($validated);
        return response()->json(['message' => 'Campus mis à jour', 'data' => $campus]);
    }

    /**
     * Supprimer un campus
     */
    public function destroy(Campus $campus)
    {
        if ($campus->utilisateurs()->exists() || $campus->materiels()->exists()) {
            return response()->json(['message' => 'Impossible de supprimer ce campus : il contient encore des utilisateurs ou des matériels.'], 409);
        }

        $campus->delete();
        return response()->json(['message' => 'Campus supprimé avec succès']);
    }
}
