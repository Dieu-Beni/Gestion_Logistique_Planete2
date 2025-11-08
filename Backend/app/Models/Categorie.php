<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Materiel;

class Categorie extends Model
{
    protected $fillable = [
        'nom',
        'description',
    ];

    public function materiels()
    {
        return $this->hasMany(Materiel::class);
    }
}
