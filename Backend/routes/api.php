<?php
use App\Http\Controllers\MaterielController;
use App\Http\Controllers\TransfertController;
use App\Http\Controllers\ReclamationController;
use App\Http\Controllers\FichierMaterielController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CampusController;
use App\Http\Controllers\CategorieController;
use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DemandeController;
use App\Http\Controllers\StatsController;
use App\Http\Controllers\MaterielExportController;


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // 🧩 Routes protégées
    Route::apiResource('users', UserController::class);
    Route::apiResource('campus', CampusController::class);
    Route::apiResource('categories', CategorieController::class);
    Route::apiResource('materiels', MaterielController::class);
    Route::apiResource('transferts', TransfertController::class);
    Route::apiResource('reclamations', ReclamationController::class);
    Route::get('materiels/{materiel}/fichiers', [FichierMaterielController::class, 'index']);
    Route::post('fichiers', [FichierMaterielController::class, 'store']);
    Route::delete('fichiers/{fichier}', [FichierMaterielController::class, 'destroy']);
    Route::get('/users/{id}/materiels', [UserController::class, 'materiels']);
    Route::get('/transferts/materiel/{materielId}', [TransfertController::class, 'transfertsByMateriel']);  
    Route::get('/transferts/user/{userId}', [TransfertController::class, 'transfertsByUser']);
    Route::get('/reclamations/materiel/{materielId}', [ReclamationController::class, 'reclamationsByMateriel']);
    Route::get('/reclamations/user/{userId}', [ReclamationController::class, 'reclamationsByUser']);
    Route::apiResource('demandes', DemandeController::class);
    Route::get('demandes/user/{userId}', [DemandeController::class, 'demandesByUser']);
    Route::put('/users/{id}/password', [UserController::class, 'updatePassword']);
    Route::get('/stats', [StatsController::class, 'stats']);
    Route::get('/stats/user/{id}', [StatsController::class, 'dashboard']);


    Route::get('/materiels/{materiel}/fichiers', [FichierMaterielController::class, 'index']);
    Route::post('/materiels/fichiers', [FichierMaterielController::class, 'store']);
    Route::delete('/materiels/fichiers/{fichier}', [FichierMaterielController::class, 'destroy']);
    
    
    
    
});
Route::get('/materiels/{materiel}/export/pdf', [MaterielExportController::class, 'exportPdf']);
Route::get('/materiels/export/pdf', [MaterielExportController::class, 'exportAllPdf']);
Route::get('/materiels/{materiel}/export/excel', [MaterielExportController::class, 'exportExcel']);
Route::get('/materiels/export/excel', [MaterielExportController::class, 'exportAllExcel']);
Route::get('/materiels/fichiers/{fichier}/download', [FichierMaterielController::class, 'download']);

