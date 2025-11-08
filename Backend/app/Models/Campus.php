<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Materiel;
use App\Models\Transfert;



class Campus extends Model
{
    protected $table = "campus";
    protected $fillable = [
        'nom',
        'code',
        'adresse',
    ];

    public function utilisateurs()
    {
        return $this->hasMany(User::class);
    }

    public function materiels()
    {
        return $this->hasMany(Materiel::class);
    }

    public function transfertsDepart()
    {
        return $this->hasMany(Transfert::class, 'campus_source_id');
    }

    public function transfertsArrivee()
    {
        return $this->hasMany(Transfert::class, 'campus_destination_id');
    }
}
