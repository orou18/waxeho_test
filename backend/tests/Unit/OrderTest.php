<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Tests\TestCase;

class OrderTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;
    protected Product $product;

    protected function setUp(): void
    {
        parent::setUp();
        // Nous retirons Artisan::call('migrate:fresh') pour ne pas mélanger
        // les Seeders avec les Factories. RefreshDatabase gère la migration.

        // CORRECTION : Création explicite de l'utilisateur de test ici.
        $this->user = User::factory()->create([
            'email' => 'utilisateur@test.com',
            'role' => 'utilisateur'
        ]);

        // Crée un produit de test avec un stock suffisant
        $this->product = Product::factory()->create([
            'name' => 'Test Product',
            // CORRECTION : Ajout du 'sku' manquant qui est NOT NULL
            'sku' => 'TESTSKU001',
            'price' => 100.00,
            'stock' => 5, // Stock initial de 5
        ]);
    }

    /** @test */
    public function a_user_can_place_an_order_and_stock_is_decremented_successfully()
    {
        // 1. Connexion de l'utilisateur
        $token = $this->user->createToken('test-token')->plainTextToken;

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $token,
        ])->postJson('/api/orders', [
            'items' => [
                [
                    'product_id' => $this->product->id,
                    'qty' => 3, // Commande de 3 (Stock de 5 -> Reste 2)
                ],
            ],
        ]);

        $response->assertStatus(201)
                 // CORRECTION: Assouplissement de l'assertion pour les floats
                 ->assertJsonPath('data.total', 300); // Anciennement 300.00

        // 2. Vérification que la commande est enregistrée
        $this->assertDatabaseHas('orders', [
            'user_id' => $this->user->id,
            'total' => 300.00,
            'status' => 'PENDING',
        ]);

        // 3. Vérification CRITIQUE : Le stock a bien été décrémenté
        $this->assertEquals(2, $this->product->fresh()->stock);
    }

    /** @test */
    public function order_fails_and_transaction_is_rolled_back_if_stock_is_insufficient()
    {
        // 1. Connexion de l'utilisateur
        $token = $this->user->createToken('test-token')->plainTextToken;

        // Stock initial du produit est de 5
        $initialStock = $this->product->stock;

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $token,
        ])->postJson('/api/orders', [
            'items' => [
                [
                    'product_id' => $this->product->id,
                    'qty' => 10, // Demande 10 (Stock insuffisant)
                ],
            ],
        ]);

        $response->assertStatus(400) // Assure que l'API renvoie une erreur 400
                 ->assertJson(['message' => 'Stock insuffisant pour certains articles.']);

        // 2. Vérification CRITIQUE : Aucune commande n'a été créée
        $this->assertDatabaseCount('orders', 0);

        // 3. Vérification CRITIQUE : Le stock initial DOIT être restauré
        $this->assertEquals($initialStock, $this->product->fresh()->stock);
    }
}
