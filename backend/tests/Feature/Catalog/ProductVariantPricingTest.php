<?php

use App\Domain\Catalog\Models\Category;
use App\Domain\Catalog\Models\Product;
use App\Domain\Catalog\Models\ProductVariant;
use App\Domain\Customer\Models\CustomerAddress;
use App\Domain\Orders\Models\Order;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

function createStorageProduct(User $admin, array $overrides = []): Product
{
    $category = Category::factory()->create();

    test()->actingAs($admin)->post(route('admin.products.store'), [
        'category_id' => $category->id,
        'name' => 'Portable SSD',
        'sku' => 'SSD-PRT-001',
        'price' => '2500.00',
        'stock_quantity' => 0,
        'status' => 'active',
        'available_sizes' => '256GB, 512GB, 1TB',
        'variant_stock_entries' => [
            ['color' => '', 'size' => '256GB', 'quantity' => 5, 'price' => '2500.00', 'sku' => 'SSD-256'],
            ['color' => '', 'size' => '512GB', 'quantity' => 3, 'price' => '3800.00', 'sku' => 'SSD-512'],
            ['color' => '', 'size' => '1TB', 'quantity' => 2, 'price' => '6200.00', 'compare_at_price' => '7000.00'],
        ],
        ...$overrides,
    ])->assertSessionHasNoErrors();

    return Product::query()->where('sku', 'SSD-PRT-001')->firstOrFail();
}

test('admin can save a product with a different price for each spec', function () {
    $admin = User::factory()->admin()->create();

    $product = createStorageProduct($admin);

    expect($product->variants)->toHaveCount(3)
        ->and($product->stock_quantity)->toBe(10)
        ->and($product->price)->toBe('2500.00')
        ->and($product->variants->pluck('price', 'size')->all())->toBe([
            '256GB' => '2500.00',
            '512GB' => '3800.00',
            '1TB' => '6200.00',
        ])
        ->and($product->findVariant(null, '512GB')->sku)->toBe('SSD-512')
        ->and($product->variant_stocks)->toBe(['|256GB' => 5, '|512GB' => 3, '|1TB' => 2]);
});

test('product price becomes the starting price of the cheapest spec and spec edits sync in place', function () {
    $admin = User::factory()->admin()->create();
    $product = createStorageProduct($admin);

    $this->actingAs($admin)->put(route('admin.products.update', $product), [
        'category_id' => $product->category_id,
        'name' => 'Portable SSD',
        'sku' => 'SSD-PRT-001',
        'price' => '2500.00',
        'stock_quantity' => 0,
        'status' => 'active',
        'available_sizes' => '512GB, 1TB',
        'variant_stock_entries' => [
            ['color' => '', 'size' => '512GB', 'quantity' => 3, 'price' => '3500.00', 'sku' => 'SSD-512'],
            ['color' => '', 'size' => '1TB', 'quantity' => 2, 'price' => '6000.00'],
        ],
    ])->assertSessionHasNoErrors();

    $product->refresh();

    expect($product->price)->toBe('3500.00')
        ->and($product->variants)->toHaveCount(2)
        ->and(ProductVariant::query()->where('product_id', $product->id)->where('size', '256GB')->exists())->toBeFalse();
});

test('variant skus must be unique', function () {
    $admin = User::factory()->admin()->create();
    createStorageProduct($admin);
    $category = Category::factory()->create();

    $this->actingAs($admin)->post(route('admin.products.store'), [
        'category_id' => $category->id,
        'name' => 'Other SSD',
        'sku' => 'SSD-OTH-001',
        'price' => '1000.00',
        'stock_quantity' => 0,
        'status' => 'active',
        'available_sizes' => '128GB',
        'variant_stock_entries' => [
            ['color' => '', 'size' => '128GB', 'quantity' => 1, 'price' => '1000.00', 'sku' => 'SSD-256'],
        ],
    ])->assertSessionHasErrors('variant_stock_entries.0.sku');
});

test('storefront shows a price range and each spec price', function () {
    $admin = User::factory()->admin()->create();
    $product = createStorageProduct($admin);

    $this->get(route('products.show', $product->slug))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('product.priceFormatted', '₱2,500.00')
            ->where('product.hasPriceRange', true)
            ->where('product.priceMaxFormatted', '₱6,200.00')
            ->has('product.variants', 3)
            ->where('product.variants.1.size', '512GB')
            ->where('product.variants.1.priceFormatted', '₱3,800.00')
            ->where('product.variants.2.originalPriceFormatted', '₱7,000.00')
        );
});

test('cart and checkout charge the price of the selected spec and ignore client prices', function () {
    $admin = User::factory()->admin()->create();
    $product = createStorageProduct($admin);
    $customer = User::factory()->create();
    $address = CustomerAddress::factory()->for($customer)->create();

    $this->actingAs($customer)->post(route('cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 2,
        'selected_size' => '512GB',
        'unit_price' => '1.00',
    ])->assertSessionHasNoErrors();

    $this->actingAs($customer)->post(route('cart.items.store'), [
        'product_id' => $product->id,
        'quantity' => 1,
        'selected_size' => '256GB',
    ])->assertSessionHasNoErrors();

    $this->actingAs($customer)->get(route('cart.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('cart.items', 2)
            ->where('cart.subtotalFormatted', '₱10,100.00')
        );

    $this->actingAs($customer)->post(route('checkout.store'), [
        'payment_method' => 'cash_on_delivery',
        'address_id' => $address->id,
    ])->assertRedirect();

    $order = Order::query()->with('items')->firstOrFail();
    $big = $order->items->firstWhere('selected_size', '512GB');

    expect($order->total_amount)->toBe('10100.00')
        ->and($big->unit_price)->toBe('3800.00')
        ->and($big->line_total)->toBe('7600.00')
        ->and($big->sku)->toBe('SSD-512');

    $product->refresh();
    expect($product->findVariant(null, '512GB')->stock_quantity)->toBe(1)
        ->and($product->findVariant(null, '256GB')->stock_quantity)->toBe(4)
        ->and($product->stock_quantity)->toBe(7);
});

test('catalog price filter uses the starting price', function () {
    $admin = User::factory()->admin()->create();
    createStorageProduct($admin);

    $this->get(route('products.index', ['max_price' => 2600]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->has('products', 1));
});
