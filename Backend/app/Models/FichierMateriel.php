<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Materiel;
use App\Models\User;

class FichierMateriel extends Model
{
    protected $table = 'fichiers_materiels';
    protected $fillable = [
        'materiel_id',
        'nom',
        'type',
        'path',
        'mime',
        'upload_by',
    ];

    public function materiel()
    {
        return $this->belongsTo(Materiel::class);
    }

    public function uploader()
    {
        return $this->belongsTo(User::class, 'upload_by');
    }
}
