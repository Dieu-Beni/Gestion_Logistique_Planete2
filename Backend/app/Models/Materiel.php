<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Categorie;
use App\Models\Campus;
use App\Models\User;
use App\Models\FichierMateriel;
use App\Models\Transfert;
use App\Models\Reclamation;

class Materiel extends Model
{
    protected $fillable = [
        'code',
        'nom',
        'description',
        'categorie_id',
        'campus_id',
        'utilisateur_id',
        'etat',
        'statut',
        'prix_unitaire',
        'date_acquisition',
        'observations',
    ];

    public function categorie()
    {
        return $this->belongsTo(Categorie::class);
    }

    public function campus()
    {
        return $this->belongsTo(Campus::class);
    }

    public function utilisateur()
    {
        return $this->belongsTo(User::class);
    }

    public function fichiers()
    {
        return $this->hasMany(FichierMateriel::class);
    }

    public function transferts()
    {
        return $this->hasMany(Transfert::class);
    }

    public function reclamations()
    {
        return $this->hasMany(Reclamation::class);
    }
}
