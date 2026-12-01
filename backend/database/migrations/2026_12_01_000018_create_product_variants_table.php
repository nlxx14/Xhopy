<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * A product variant is one purchasable spec (color + size combination) with its own price and stock.
     * `products.price` remains the starting ("from") price and `products.variant_stocks` stays a derived
     * mirror of the variant stock so the existing storefront keeps working.
     */
    public function up(): void
    {
        Schema::create('product_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();

            // Empty string (not NULL) means "no value" so the composite unique key is enforced everywhere.
            $table->string('color', 80)->default('');
            $table->string('size', 80)->default('');

            $table->string('sku', 64)->nullable()->unique();
            $table->decimal('price', 12, 2);
            $table->decimal('compare_at_price', 12, 2)->nullable();
            $table->unsignedInteger('stock_quantity')->default(0);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['product_id', 'color', 'size']);
            $table->index(['product_id', 'price']);
        });

        if (DB::getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE product_variants ADD CONSTRAINT product_variants_price_check CHECK (price >= 0 AND (compare_at_price IS NULL OR compare_at_price >= 0))');
        }

        $this->backfillFromVariantStocks();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }

    /**
     * Turn every existing per-variant stock entry into a variant row priced at the product's current price.
     */
    private function backfillFromVariantStocks(): void
    {
        $now = now();

        DB::table('products')
            ->whereNotNull('variant_stocks')
            ->orderBy('id')
            ->each(function (object $product) use ($now): void {
                $stocks = json_decode((string) $product->variant_stocks, true);

                if (! is_array($stocks) || $stocks === []) {
                    return;
                }

                $order = 0;
                foreach ($stocks as $key => $quantity) {
                    [$color, $size] = array_pad(explode('|', (string) $key, 2), 2, '');

                    DB::table('product_variants')->insert([
                        'product_id' => $product->id,
                        'color' => trim($color),
                        'size' => trim($size),
                        'price' => $product->price,
                        'compare_at_price' => $product->compare_at_price,
                        'stock_quantity' => max(0, (int) $quantity),
                        'sort_order' => $order++,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            });
    }
};
