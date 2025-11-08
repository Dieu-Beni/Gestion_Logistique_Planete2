<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Demande extends Model
{
    protected $fillable = [
        'utilisateur_id',
        'materiel_id',
        'raison',
        'etat',
    ];
    public function utilisateur()
    {
        return $this->belongsTo(User::class);
    }
    public function materiel()
    {
        return $this->belongsTo(Materiel::class);
    }
}
