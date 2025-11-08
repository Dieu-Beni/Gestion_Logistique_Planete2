<?php

namespace App\Http\Controllers;

use App\Models\Materiel;
use App\Models\FichierMateriel;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\ArrayExport;

class MaterielExportController extends Controller
{
    public function exportPdf( Materiel $materiel)
    {
        //$materiel = Materiel::find(4);
        $files = FichierMateriel::where('materiel_id', $materiel->id)->get();

        $pdf = Pdf::loadView('exports.materiel_pdf', [
            'materiel' => $materiel,
            'files' => $files,
        ]);

        return $pdf->download("materiel-{$materiel->id}.pdf");
        //return view('exports.materiel_pdf', compact('materiel', 'files'));

    }

    public function exportAllPdf()
    {
        $materiels = Materiel::with(['categorie', 'campus', 'utilisateur', 'fichiers'])->latest()->get();
        $pdf = Pdf::loadView('materiels', [
            'materiels' => $materiels,
        ]);

        return $pdf->download("liste_materiels.pdf");
        //return view('exports.materiel_pdf', compact('materiel', 'files'));

    }

    public function exportExcel($id)
    {
        $materiel = Materiel::with(['categorie', 'campus', 'utilisateur'])->findOrFail($id);

        $headers = [
            'Code',
            'Nom',
            'Description',
            'Catégorie',
            'Campus',
            'Utilisateur',
            'État',
            'Statut',
            'Prix unitaire',
            'Date acquisition',
            'Observations'
        ];

        $data = [[
            $materiel->code,
            $materiel->nom,
            $materiel->description,
            $materiel->categorie->nom ?? '-',
            $materiel->campus->nom ?? '-',
            $materiel->utilisateur ? $materiel->utilisateur->nom . ' ' . $materiel->utilisateur->prenom : '-',
            $materiel->etat,
            $materiel->statut,
            $materiel->prix_unitaire,
            $materiel->date_acquisition,
            $materiel->observations ?? '-',
        ]];

        return Excel::download(new ArrayExport($data, $headers), 'materiel_'.$materiel->code.'.xlsx');
    }

    public function exportAllExcel()
    {
        // 🔹 Charger tous les matériels avec leurs relations
        $materiels = Materiel::with(['categorie', 'campus', 'utilisateur', 'fichiers'])->get();

        // 🔹 En-têtes des colonnes
        $headers = [
            'Code',
            'Nom',
            'Description',
            'Catégorie',
            'Campus',
            'Utilisateur',
            'État',
            'Statut',
            'Prix unitaire (FCFA)',
            'Date acquisition',
            'Observations',
ssssss        ];

        // 🔹 Préparer les données pour Excel
        $data = $materiels->map(function ($m) {
           
        
            return [
                $m->code,
                $m->nom,
                $m->description ?? '-',
                $m->categorie->nom ?? '-',
                $m->campus->nom ?? '-',
                $m->utilisateur ? ($m->utilisateur->nom . ' ' . $m->utilisateur->prenom) : '-',
                ucfirst($m->etat),
                ucfirst($m->statut),
                number_format($m->prix_unitaire, 0, ',', ' '),
                $m->date_acquisition ? \Carbon\Carbon::parse($m->date_acquisition)->format('d/m/Y') : '-',
                $m->observations ?? '-',
            ];
        })->toArray();

        // 🔹 Export Excel
        return Excel::download(
            new ArrayExport($data, $headers),
            'materiels_' . now()->format('Ymd_His') . '.xlsx'
        );
    }




}
