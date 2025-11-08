<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Materiel;
use App\Models\Campus;
use App\Models\User;

class Transfert extends Model
{
    protected $fillable = [
        'materiel_id',
        'campus_source_id',
        'campus_destination_id',
        'utilisateur_source_id',
        'utilisateur_destination_id',
        'etat',
        'commentaire',
        'cree_par',
    ];

    public function materiel()
    {
        return $this->belongsTo(Materiel::class);
    }

    public function sourceCampus()
    {
        return $this->belongsTo(Campus::class, 'campus_source_id');
    }

    public function destinationCampus()
    {
        return $this->belongsTo(Campus::class, 'campus_destination_id');
    }

    public function sourceUser()
    {
        return $this->belongsTo(User::class, 'utilisateur_source_id');
    }

    public function destinationUser()
    {
        return $this->belongsTo(User::class, 'utilisateur_destination_id');
    }

    public function createur()
    {
        return $this->belongsTo(User::class, 'cree_par');
    }
}
