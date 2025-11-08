<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Campus;
use App\Models\Categorie;
use App\Models\Materiel;
use App\Models\Transfert;   
use App\Models\Reclamation;
use App\Models\Demande;

class StatsController extends Controller
{
    public function stats()
    {
        return response()->json([
            'utilisateurs' => User::count(),
            'campus' => Campus::count(),
            'categories' => Categorie::count(),
            'materiels' => Materiel::count(),
            'transferts' => Transfert::count(),
            'reclamations' => Reclamation::count(),
            'demandes' => Demande::count(),
            'transferts_par_mois' => Transfert::selectRaw('MONTH(created_at) as mois, COUNT(*) as total')
                ->groupBy('mois')
                ->orderBy('mois')
                ->get(),
            'dernières_demandes' => Demande::with(['utilisateur', 'materiel'])
                ->latest()
                ->take(5)
                ->get(),
        ]);
    }

    public function dashboard($id)
    {
        $user = User::findOrFail($id);

        $stats = [
            'materiels' => $user->materiels()->count(),
            'transferts' => Transfert::where('utilisateur_source_id', $id)
                ->orWhere('utilisateur_destination_id', $id)
                ->count(),
            'reclamations' => Reclamation::where('utilisateur_id', $id)->count(),
            'demandes' => Demande::where('utilisateur_id', $id)->count(),
        ];

        $activity = Transfert::selectRaw('MONTH(created_at) as mois, COUNT(*) as total')
            ->where(function ($q) use ($id) {
                $q->where('utilisateur_source_id', $id)
                ->orWhere('utilisateur_destination_id', $id);
            })
            ->groupBy('mois')
            ->orderBy('mois')
            ->get();

        return response()->json([
            'stats' => $stats,
            'activity' => $activity,
        ]);
    }


}
