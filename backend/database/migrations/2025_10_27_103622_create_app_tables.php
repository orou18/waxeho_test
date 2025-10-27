<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Ordre critique : Products -> Orders -> OrderItems
     */
    public function up(): void
    {
        // 1. PRODUCTS (Doit exister avant order_items)
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('sku', 50)->unique();
            $table->decimal('price', 10, 2);
            $table->integer('stock')->default(0);
            $table->timestamps();
        });

        // 2. ORDERS (Doit exister avant order_items)
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            // user_id contraint vers la table 'users' qui est créée par Laravel par défaut
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->decimal('total', 10, 2);
            $table->enum('status', ['PENDING', 'PAID', 'CANCELLED'])->default('PENDING');
            $table->timestamps();
        });

        // 3. ORDER_ITEMS
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            // order_id contraint vers la table 'orders'
            $table->foreignId('order_id')->constrained()->onDelete('cascade');
            // product_id contraint vers la table 'products'
            $table->foreignId('product_id')->constrained()->onDelete('restrict');
            $table->integer('qty');
            $table->decimal('unit_price', 10, 2);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('products');
    }
};
