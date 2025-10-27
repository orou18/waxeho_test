<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Les routes API sont chargées par le service provider RouteServiceProvider.
|
*/

// --- 1. Routes d'Authentification (Non protégées) ---
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// --- 2. Routes Protégées par Laravel Sanctum ---
Route::middleware('auth:sanctum')->group(function () {
    // Déconnexion
    Route::post('/logout', [AuthController::class, 'logout']);

    // Utilisateur actuel (pour vérification)
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // CRUD des Produits (GET/POST/PUT/DELETE /api/products)
    // Le middleware gère l'autorisation dans le contrôleur (ex: seuls les admins peuvent créer/éditer)
    Route::resource('products', ProductController::class)->except(['create', 'edit']);

    // Gestion des Commandes
    Route::get('/orders', [OrderController::class, 'index']); // Liste des commandes de l'utilisateur
    Route::get('/orders/{order}', [OrderController::class, 'show']); // Détail d'une commande
    Route::post('/orders', [OrderController::class, 'store']); // Création de commande avec transaction atomique
});
