<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Materiel;
use App\Models\User;

class Reclamation extends Model
{
    protected $fillable = [
        'materiel_id',
        'utilisateur_id',
        'description',
        'etat',
    ];

    public function materiel()
    {
        return $this->belongsTo(Materiel::class);
    }

    public function utilisateur()
    {
        return $this->belongsTo(User::class);
    }
}
