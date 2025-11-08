<?php

namespace App\Http\Controllers;

use App\Models\Categorie;
use Illuminate\Http\Request;

class CategorieController extends Controller
{
    /**
     * Liste des catégories
     */
    public function index()
    {
        $categories = Categorie::withCount('materiels')->orderBy('nom')->get();
        return response()->json($categories);
    }

    /**
     * Créer une catégorie
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255|unique:categories,nom',
            'description' => 'nullable|string',
        ]);

        $categorie = Categorie::create($validated);

        return response()->json(['message' => 'Catégorie créée avec succès', 'data' => $categorie], 201);
    }

    /**
     * Afficher une catégorie
     */
    public function show(Categorie $categorie)
    {
        return response()->json($categorie->load('materiels'));
    }

    /**
     * Modifier une catégorie
     */
    public function update(Request $request, Categorie $categorie)
    {
        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255|unique:categories,nom,' . $categorie->id,
            'description' => 'nullable|string',
        ]);

        $categorie->update($validated);
        return response()->json(['message' => 'Catégorie mise à jour', 'data' => $categorie]);
    }

    /**
     * Supprimer une catégorie
     */
    public function destroy(Categorie $categorie)
    {
        if ($categorie->materiels()->exists()) {
            return response()->json(['message' => 'Impossible de supprimer : des matériels dépendent de cette catégorie.'], 409);
        }

        $categorie->delete();
        return response()->json(['message' => 'Catégorie supprimée avec succès']);
    }
}
