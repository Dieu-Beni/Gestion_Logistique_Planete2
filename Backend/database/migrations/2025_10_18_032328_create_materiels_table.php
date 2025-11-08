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
        Schema::create('materiels', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('nom');
            $table->string('description');
            $table->foreignId('categorie_id')->constrained('categories');
            $table->foreignId('campus_id')->constrained('campus');
            $table->foreignId('utilisateur_id')->nullable()->constrained('users');
            $table->enum('etat', ['neuf','bon','endommagé','hors_service'])->default('bon');
            $table->enum('statut', ['disponible','attribué','en_transfert','réformé'])->default('disponible');
            $table->decimal('prix_unitaire', 12, 2)->nullable();
            $table->date('date_acquisition')->nullable();
            $table->text('observations')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('materiels');
    }
};
