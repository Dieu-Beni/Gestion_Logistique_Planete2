<?php

namespace App\Http\Controllers;

use App\Models\Materiel;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Storage;
use App\Models\FichierMateriel;

class MaterielController extends Controller
{
    // 📋 Liste de tous les matériels
    public function index()
    {
        $materiels = Materiel::with(['categorie', 'campus', 'utilisateur', 'fichiers'])->latest()->get();
        return response()->json($materiels);
    }

    // ➕ Création d’un ou plusieurs matériels

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'description' => 'nullable|string',
            'categorie_id' => 'required|exists:categories,id',
            'campus_id' => 'required|exists:campus,id', 
            'etat' => 'required|in:neuf,bon,endommagé,hors_service',
            'statut' => 'required|in:disponible,attribué,en_transfert,réformé',
            'prix_unitaire' => 'nullable|numeric',
            'quantite' => 'required|integer|min:1',
        ]);

        $materiels = [];
        $prefix = strtoupper(substr(Str::slug($validated['nom']), 0, 3));

        for ($i = 1; $i <= $validated['quantite']; $i++) {

            $materiel = Materiel::create([
                'nom' => $validated['nom'],
                'description' => $validated['description'] ?? null,
                'categorie_id' => $validated['categorie_id'],
                'campus_id' => $validated['campus_id'],
                'etat' => $validated['etat'],
                'statut' => $validated['statut'],
                'prix_unitaire' => $validated['prix_unitaire'] ?? 0,
                'date_acquisition' => now(),
            ]);

            // ✅ Génération code matériel après création
            $materiel->update([
                'code' => $prefix . '-' . str_pad($materiel->id, 4, '0', STR_PAD_LEFT)
            ]);

            // ✅ QR Code
            $qrCode = QrCode::format('svg')
                ->size(300)
                ->generate(route('materiels.show', $materiel->id));

            $qrPath = "materiels/{$materiel->id}/qr_code.svg";
            Storage::disk('public')->put($qrPath, $qrCode);

            FichierMateriel::create([
                'materiel_id' => $materiel->id,
                'nom' => 'QR Code',
                'type' => 'qr_code',
                'path' => $qrPath,
                'mime' => 'image/svg',
                'upload_by' => auth()->id(),
            ]);

            // ✅ Upload document optionnel
            if ($request->hasFile('fichier')) {
                $file = $request->file('fichier');
                $path = $file->store("materiels/{$materiel->id}/documents", 'public');

                FichierMateriel::create([
                    'materiel_id' => $materiel->id,
                    'nom' => $file->getClientOriginalName(),
                    'type' => 'document',
                    'path' => $path,
                    'mime' => $file->getMimeType(),
                    'upload_by' => auth()->id(),
                ]);
            }

            $materiels[] = $materiel;
        }

        return response()->json([
            'message' => count($materiels) . ' matériels créés avec succès.',
            'data' => $materiels,
        ], 201);
    }



    // 🔍 Affichage d’un matériel
    public function show(Materiel $materiel)
    {
        return response()->json($materiel->load(['categorie', 'campus', 'utilisateur', 'fichiers', 'transferts']));
    }

    // ✏️ Mise à jour
    public function update(Request $request, Materiel $materiel)
    {
        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'etat' => 'sometimes|in:neuf,bon,endommagé,hors_service',
            'statut' => 'sometimes|in:disponible,attribué,en_transfert,réformé',
            'campus_id' => 'nullable|exists:campus,id',
            'utilisateur_id' => 'nullable|exists:users,id',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png,doc,docx',
        ]);

        // Récupérer l'ancien QR code (si existant)
        $ancienQr = FichierMateriel::where('materiel_id', $materiel->id)
                    ->where('type', 'qr_code')
                    ->first();

        // Mettre à jour le matériel
        $materiel->update($validated);

        // --- Regénération systématique du QR (tu peux conditionner cela si tu veux) ---
        // Générer le contenu du QR (ici : URL vers la fiche du matériel)
        $qrContent = route('materiels.show', $materiel->id);

        $qrImage = QrCode::format('svg')->size(300)->generate($qrContent);

        $qrPath = "materiels/{$materiel->id}/qr_code_" . time() . ".svg"; // nom unique

        // Stocker le nouveau QR dans le disque 'public'
        Storage::disk('public')->put($qrPath, $qrImage);

        // Enregistrer / mettre à jour la ligne FichierMateriel
        $fichierQr = FichierMateriel::updateOrCreate(
            ['materiel_id' => $materiel->id, 'type' => 'qr_code'],
            [
                'nom' => 'QR Code',
                'path' => $qrPath,
                'mime' => 'image/png',
                'upload_by' => auth()->id(),
            ]
        );

        // Supprimer l'ancien fichier QR si différent du nouveau
        if ($ancienQr && $ancienQr->path && $ancienQr->path !== $qrPath) {
            // vérifier que le fichier existe avant suppression
            if (Storage::disk('public')->exists($ancienQr->path)) {
                Storage::disk('public')->delete($ancienQr->path);
            }
            // supprimer l'ancienne entrée DB si on veut (optionnel)
            // $ancienQr->delete();
            // ici on a choisi de remplacer l'entrée via updateOrCreate, donc on laisse ou supprime selon préférence
        }

        // --- Upload d'un document optionnel (garantie, facture, photo...) ---
        if ($request->hasFile('fichier')) {
            $file = $request->file('fichier');
            $path = $file->store("materiels/{$materiel->id}/documents", 'public');

            FichierMateriel::create([
                'materiel_id' => $materiel->id,
                'nom' => $file->getClientOriginalName(),
                'type' => 'document',
                'path' => $path,
                'mime' => $file->getMimeType(),
                'upload_by' => auth()->id(),
            ]);
        }

        return response()->json([
            'message' => 'Matériel mis à jour avec succès',
            'data' => $materiel->fresh(['categorie', 'campus', 'utilisateur'])
        ]);
    }


    // 🗑️ Suppression
    public function destroy(Materiel $materiel)
    {
        $materiel->delete();
        return response()->json(['message' => 'Matériel supprimé']);
    }
}
