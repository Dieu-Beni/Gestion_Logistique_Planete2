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
        Schema::create('transferts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('materiel_id')->constrained('materiels');
            $table->foreignId('campus_source_id')->constrained('campus');
            $table->foreignId('campus_destination_id')->constrained('campus');
            $table->foreignId('utilisateur_source_id')->nullable()->constrained('users');
            $table->foreignId('utilisateur_destination_id')->nullable()->constrained('users');
            $table->enum('etat', ['en_cours','livré','annulé'])->default('en_cours');
            $table->text('commentaire')->nullable();
            $table->foreignId('cree_par')->constrained('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transferts');
    }
};
