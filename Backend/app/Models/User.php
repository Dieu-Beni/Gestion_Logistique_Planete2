<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use App\Models\Campus;
use App\Models\Materiel;
use App\Models\Transfert;
use App\Models\FichierMateriel;
use App\Models\Reclamation;
use Laravel\Sanctum\HasApiTokens; // ← ajoute cette ligne


class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'nom',
        'prenom',
        'email',
        'password',
        'telephone',
        'role',
        'campus_id',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
     // 🔗 Relations
    public function campus()
    {
        return $this->belongsTo(Campus::class);
    }

    public function materiels()
    {
        return $this->hasMany(Materiel::class, 'utilisateur_id');
    }

    public function transfertsCrees()
    {
        return $this->hasMany(Transfert::class, 'cree_par');
    }

    public function transfertsSource()
    {
        return $this->hasMany(Transfert::class, 'utilisateur_source_id');
    }

    public function transfertsDestination()
    {
        return $this->hasMany(Transfert::class, 'utilisateur_destination_id');
    }

    public function fichiersUploades()
    {
        return $this->hasMany(FichierMateriel::class, 'upload_by');
    }

    public function reclamations()
    {
        return $this->hasMany(Reclamation::class, 'utilisateur_id');
    }
}
