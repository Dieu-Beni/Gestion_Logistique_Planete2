<?php

namespace App\Http\Controllers;

use App\Models\FichierMateriel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FichierMaterielController extends Controller
{
    // Liste des fichiers d’un matériel
    public function index($materielId)
    {
        return response()->json(
            FichierMateriel::where('materiel_id', $materielId)->get()
        );
    }

    // Upload d’un fichier
    public function store(Request $request)
    {
        $validated = $request->validate([
            'materiel_id' => 'required|exists:materiels,id',
            'file' => 'required|file|max:2048|mimes:jpg,jpeg,png,pdf',
            'type' => 'nullable|string',
            'nom' => 'nullable|string|max:255',
        ]);

        $file = $request->file('file');
        $path = $file->store("materiels/{$validated['materiel_id']}/documents", 'public');

        $fichier = FichierMateriel::create([
            'materiel_id' => $validated['materiel_id'],
            'nom' => $validated['nom'],
            'type' => $validated['type'] ?? 'document',
            'path' => $path,
            'mime' => $file->getMimeType(),
            'upload_by' => auth()->id(),
        ]);

        return response()->json(['message' => 'Fichier ajouté', 'data' => $fichier], 201);
    }

    public function destroy(FichierMateriel $fichier)
    {
        if (!auth()->user()->isAdmin() && $fichier->upload_by !== auth()->id()) {
            return response()->json(['error' => 'Non autorisé'], 403);
        }

        Storage::disk('public')->delete($fichier->path); // 👈 important: disk public
        $fichier->delete();

        return response()->json(['message' => 'Fichier supprimé']);
    }

    public function download(FichierMateriel $fichier)
    {
        return Storage::disk('public')->download($fichier->path, $fichier->nom.'.'.pathinfo($fichier->path, PATHINFO_EXTENSION));
    }


}
