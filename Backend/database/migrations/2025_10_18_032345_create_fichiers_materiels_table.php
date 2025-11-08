<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('fichiers_materiels', function (Blueprint $table) {
            $table->id();
            $table->foreignId('materiel_id')->constrained('materiels');
            $table->string('nom');
            $table->string('type')->nullable(); // facture, photo, etc.
            $table->string('path'); // chemin du fichier
            $table->string('mime')->nullable();
            $table->foreignId('upload_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('fichiers_materiels');
    }
};
