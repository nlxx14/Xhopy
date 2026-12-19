<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3';
import StorefrontLayout from '@modules/storefront/layouts/StorefrontLayout.vue';
import { home } from '@/routes';
import { index as cartIndex } from '@/routes/cart';
import { show as categoryRoute } from '@/routes/categories';
import { index as productsIndex } from '@/routes/products';
import type { CartSummary } from '@modules/cart';
import type { CategorySummary } from '@modules/storefront/types';

defineProps<{
    categories: CategorySummary[];
    cartSummary: CartSummary;
}>();

function handleSearch(query: string): void {
    const trimmed = query.trim();
    router.get(
        productsIndex.url({ query: trimmed !== '' ? { q: trimmed } : {} }),
    );
}

function handleSelectCategory(slug: string | null): void {
    if (slug === null) {
        router.get(productsIndex.url());
        return;
    }

    router.get(categoryRoute.url(slug));
}
</script>

<template>
    <Head title="Terms & Conditions — XHopy" />

    <StorefrontLayout
        :categories="categories"
        :cart="cartSummary"
        @search="handleSearch"
        @select-category="handleSelectCategory"
        @open-cart="router.get(cartIndex.url())"
    >
        <main class="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <div class="mb-8 border-b border-border pb-6">
                <p
                    class="text-xs font-semibold tracking-widest text-primary uppercase"
                >
                    Legal
                </p>
                <h1
                    class="mt-2 text-3xl font-bold tracking-tight text-foreground"
                >
                    Terms &amp; Conditions
                </h1>
                <p class="mt-2 text-sm text-muted-foreground">
                    Last updated: December 2026
                </p>
            </div>

            <div class="space-y-8 text-sm leading-relaxed text-foreground/85">
                <section class="space-y-2">
                    <h2 class="text-base font-semibold text-foreground">
                        1. Acceptance of Terms
                    </h2>
                    <p>
                        By accessing or placing an order on XHopy, you agree to
                        these Terms &amp; Conditions. If you do not agree with
                        any part of these terms, please refrain from using the
                        storefront.
                    </p>
                </section>

                <section class="space-y-2">
                    <h2 class="text-base font-semibold text-foreground">
                        2. Accounts &amp; Security
                    </h2>
                    <p>
                        You are responsible for maintaining the confidentiality
                        of your account credentials, verification codes, and
                        registered passkeys. You must provide accurate contact
                        and shipping information when creating an account or
                        placing an order.
                    </p>
                </section>

                <section class="space-y-2">
                    <h2 class="text-base font-semibold text-foreground">
                        3. Products, Variants &amp; Pricing
                    </h2>
                    <p>
                        All prices are listed and settled in Philippine Pesos
                        (PHP). Products with multiple options (such as color,
                        size, or technical specifications) may carry different
                        prices and stock levels per variant. Final prices,
                        discounts, and availability are verified on the server
                        at checkout.
                    </p>
                </section>

                <section class="space-y-2">
                    <h2 class="text-base font-semibold text-foreground">
                        4. Orders, Payments &amp; Cancellations
                    </h2>
                    <p>
                        Orders may be paid via supported payment methods
                        (including PayMongo Checkout or Cash on Delivery, where
                        available). Pending or unshipped orders may be cancelled
                        from your account order history, which automatically
                        releases reserved stock.
                    </p>
                </section>

                <section class="space-y-2">
                    <h2 class="text-base font-semibold text-foreground">
                        5. Shipping &amp; Delivery
                    </h2>
                    <p>
                        Please ensure your recipient name, phone number, and
                        delivery address are accurate before confirming
                        checkout. Delivery timelines vary by destination and
                        courier availability.
                    </p>
                </section>

                <section class="space-y-2">
                    <h2 class="text-base font-semibold text-foreground">
                        6. Changes to These Terms
                    </h2>
                    <p>
                        XHopy may update these Terms &amp; Conditions from time
                        to time. Continued use of the storefront after updates
                        take effect constitutes acceptance of the revised terms.
                    </p>
                </section>
            </div>

            <div class="mt-10 border-t border-border pt-6">
                <Link
                    :href="home()"
                    class="text-sm font-medium text-primary hover:underline"
                >
                    &larr; Back to Storefront
                </Link>
            </div>
        </main>
    </StorefrontLayout>
</template>
