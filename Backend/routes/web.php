<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MaterielController;
use App\Http\Controllers\MaterielExportController;

Route::get('/', function () {
    return view('welcome');
});
Route::Resource('materiels', MaterielController::class);
Route::get('materielsie/', [MaterielExportController::class, 'exportPdf']);
