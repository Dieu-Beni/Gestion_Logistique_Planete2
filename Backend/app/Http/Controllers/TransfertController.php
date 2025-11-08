<?php

namespace App\Http\Controllers;

use App\Models\Transfert;
use App\Models\Materiel;
use Illuminate\Http\Request;

class TransfertController extends Controller
{
    // Liste de tous les transferts
    public function index()
    {
        $transferts = Transfert::with(['materiel', 'sourceCampus', 'destinationCampus', 'sourceUser', 'destinationUser', 'createur'])->latest()->get();
        return response()->json($transferts);
    }

    // Création d’un transfert
    public function store(Request $request)
    {
        $validated = $request->validate([
            'materiel_id' => 'required|exists:materiels,id',
            'campus_source_id' => 'required|exists:campus,id',
            'campus_destination_id' => 'required|exists:campus,id',
            'cree_par' => 'required|exists:users,id',
            'utilisateur_source_id' => 'required|exists:users,id',
            'utilisateur_destination_id' => 'required|exists:users,id',
            'etat' => 'required|string',
            'commentaire' => 'nullable|string',
        ]);

        $transfert = Transfert::create($validated);

        // Mettre à jour le statut du matériel
        $materiel = Materiel::find($validated['materiel_id']);
        $materiel->update(['statut' => 'attribué']);
        $materiel->update(['utilisateur_id' => $validated['utilisateur_destination_id']]);

        return response()->json(['message' => 'Transfert enregistré', 'data' => $transfert], 201);
    }

    // Afficher un transfert
    public function show(Transfert $transfert)
    {
        return response()->json($transfert->load(['materiel', 'sourceCampus', 'destinationCampus']));
    }

    // Mettre à jour l’état du transfert
    public function update(Request $request, Transfert $transfert)
    {
        $validated = $request->validate([
            'etat' => 'required|in:en_cours,livré,annulé',
            'utilisateur_source_id' => 'required|exists:users,id',
            'utilisateur_destination_id' => 'required|exists:users,id',
            'commentaire' => 'nullable|string',
            'materiel_id' => 'required|exists:materiels,id',
            'campus_source_id' => 'required|exists:campus,id',
            'campus_destination_id' => 'required|exists:campus,id',

        ]);

        $transfert->update($validated);

        if ($validated['etat'] === 'livré') {
            $transfert->materiel->update([
                'campus_id' => $transfert->campus_destination_id,
                'statut' => 'attribué',
                'utilisateur_id' => $validated['utilisateur_destination_id'],
            ]);
        }else if($validated['etat'] === 'annulé'){
            $transfert->materiel->update([
                'campus_id' => $transfert->campus_source_id,
                'statut' => 'disponible',
                'utilisateur_id' => $validated['utilisateur_source_id'],
            ]);
        }else if($validated['etat'] === 'en_cours'){
            $transfert->materiel->update([
                'campus_id' => $transfert->campus_destination_id,
                'statut' => 'en_transfert',
                'utilisateur_id' => $validated['utilisateur_destination_id'],
            ]);
        }

        return response()->json(['message' => 'Transfert mis à jour', 'data' => $transfert]);
    }

    // Supprimer un transfert
    public function destroy(Transfert $transfert)
    {
        $transfert->delete();
        return response()->json(['message' => 'Transfert supprimé']);
    }

    // Liste des transferts par matériel
    public function transfertsByMateriel($materielId)
    {
        $transferts = Transfert::with(['sourceCampus', 'destinationCampus', 'createur', 'sourceUser', 'destinationUser'])
            ->where('materiel_id', $materielId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json($transferts);
    }

    public function transfertsByUser($userId)
    {
        $transferts = Transfert::with(['materiel', 'sourceCampus', 'destinationCampus', 'sourceUser', 'destinationUser', 'createur'])
            ->where('utilisateur_source_id', $userId)
            ->orWhere('utilisateur_destination_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json($transferts);
    }
}
