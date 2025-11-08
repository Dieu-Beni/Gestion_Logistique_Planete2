<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demande;

class DemandeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $demandes = Demande::with(['utilisateur', 'materiel'])->latest()->get();
        return response()->json($demandes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'utilisateur_id' => 'required|exists:users,id',
            'materiel_id' => 'required|exists:materiels,id',
            'raison' => 'required|string',
        ]);

        $demande = Demande::create($validated);

        return response()->json(['message' => 'Demande créée', 'data' => $demande], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $demande = Demande::with(['utilisateur', 'materiel'])->findOrFail($id);
        return response()->json($demande);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'etat' => 'required|in:en_attente,approuvée,rejetée',
            'raison' => 'sometimes|string',
            'materiel_id' => 'sometimes|exists:materiels,id',
        ]);

        $demande = Demande::findOrFail($id);
        $demande->update($validated);

        return response()->json(['message' => 'Demande mise à jour', 'data' => $demande]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $demande = Demande::findOrFail($id);
        $demande->delete();
        return response()->json(['message' => 'Demande supprimée']);
    }

    public function demandesByUser($userId)
    {
        $demandes = Demande::with(['utilisateur', 'materiel'])
            ->where('utilisateur_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json($demandes);
    }
}
