<?php

namespace App\Http\Controllers;

use App\Models\Reclamation;
use Illuminate\Http\Request;

class ReclamationController extends Controller
{
    // Liste de toutes les réclamations
    public function index()
    {
        $reclamations = Reclamation::with(['materiel', 'utilisateur'])->latest()->get();
        return response()->json($reclamations);
    }

    // Créer une réclamation
    public function store(Request $request)
    {
        $validated = $request->validate([
            'materiel_id' => 'required|exists:materiels,id',
            'utilisateur_id' => 'required|exists:users,id',
            'description' => 'required|string',
        ]);

        $reclamation = Reclamation::create($validated);

        return response()->json(['message' => 'Réclamation enregistrée', 'data' => $reclamation], 201);
    }

    // Afficher une réclamation
    public function show(Reclamation $reclamation)
    {
        return response()->json($reclamation->load(['materiel', 'utilisateur']));
    }

    // Mettre à jour le statut
    public function update(Request $request, Reclamation $reclamation)
    {
        $validated = $request->validate([
            'etat' => 'required|in:en_cours,résolue',
        ]);

        $reclamation->update($validated);
        return response()->json(['message' => 'Réclamation mise à jour', 'data' => $reclamation]);
    }

    // Supprimer une réclamation
    public function destroy(Reclamation $reclamation)
    {
        $reclamation->delete();
        return response()->json(['message' => 'Réclamation supprimée']);
    }

    public function reclamationsByMateriel($materielId)
    {
        $reclamations = Reclamation::with(['materiel', 'utilisateur'])
            ->where('materiel_id', $materielId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json($reclamations);
    }

    public function reclamationsByUser($userId)
    {
        $reclamations = Reclamation::with(['materiel', 'utilisateur'])
            ->where('utilisateur_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json($reclamations);
    }
}
