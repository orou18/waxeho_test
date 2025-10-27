<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    /**
     * Crée une nouvelle commande et décrémente le stock de manière atomique.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        // 1. Validation de la requête
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.qty' => 'required|integer|min:1',
        ]);

        $items = $request->items;
        $order = null;

        try {
            // 2. Début de la transaction atomique
            DB::beginTransaction();

            $total = 0;
            $orderItemsData = [];

            // 3. Vérification du stock et calcul du total
            foreach ($items as $item) {
                $product = Product::lockForUpdate()->find($item['product_id']);

                if (!$product || $product->stock < $item['qty']) {
                    // Si le stock est insuffisant, une exception est lancée,
                    // déclenchant le rollback
                    throw new \Exception('Stock insuffisant pour certains articles.');
                }

                $orderItemsData[] = [
                    'product_id' => $product->id,
                    'qty' => $item['qty'],
                    'unit_price' => $product->price,
                ];

                $total += $product->price * $item['qty'];
            }

            // 4. Création de la Commande
            $order = Order::create([
                'user_id' => auth()->id(),
                'total' => $total,
                'status' => 'PENDING',
            ]);

            // 5. Création des Lignes de Commande et Décrémentation du Stock
            foreach ($orderItemsData as $itemData) {
                // Associer à l'ID de la commande
                $itemData['order_id'] = $order->id;

                // Enregistrer l'item
                $order->items()->create($itemData);

                // Décrémenter le stock dans une transaction
                Product::where('id', $itemData['product_id'])
                    ->decrement('stock', $itemData['qty']);
            }

            // 6. Si tout est OK, commit de la transaction
            DB::commit();

            // 7. Retour de la réponse (Répond au test #1)
            return response()->json([
                'message' => 'Commande créée avec succès.',
                // Le test attend le total sous la clé 'data'
                'data' => [
                    'id' => $order->id,
                    'user_id' => $order->user_id,
                    'total' => $order->total,
                    'status' => $order->status,
                    'items' => $order->items, // Pour la clarté
                ]
            ], 201);

        } catch (\Exception $e) {
            // 8. Rollback en cas d'erreur (stock, DB, etc.)
            DB::rollBack();

            // 9. Retour de l'erreur (Répond au test #2)
            // On utilise 400 pour les erreurs métier spécifiques (stock)
            $statusCode = ($e->getMessage() === 'Stock insuffisant pour certains articles.') ? 400 : 500;

            return response()->json([
                'message' => $e->getMessage()
            ], $statusCode);
        }
    }
}
