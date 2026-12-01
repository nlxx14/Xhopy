<?php

namespace App\Domain\Catalog\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * One purchasable spec (color + size combination) of a product with its own price and stock.
 *
 * @property int $id
 * @property int $product_id
 * @property string $color
 * @property string $size
 * @property string|null $sku
 * @property string $price
 * @property string|null $compare_at_price
 * @property int $stock_quantity
 * @property int $sort_order
 * @property-read Product $product
 */
class ProductVariant extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = [
        'product_id',
        'color',
        'size',
        'sku',
        'price',
        'compare_at_price',
        'stock_quantity',
        'sort_order',
    ];

    /**
     * @return array<string, mixed>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'compare_at_price' => 'decimal:2',
            'stock_quantity' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<Product, $this>
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function stockKey(): string
    {
        return Product::variantStockKey($this->color, $this->size);
    }

    public function label(): string
    {
        return implode(' / ', array_filter([$this->color, $this->size], fn (string $part): bool => $part !== ''));
    }
}
