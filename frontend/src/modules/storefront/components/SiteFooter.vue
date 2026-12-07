<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';
import BrandLogo from '@shared/components/BrandLogo.vue';
import { home, login, register } from '@/routes';

const currentYear = new Date().getFullYear();

const currencies = [
    { code: 'PHP', label: 'PHP (₱ Philippine Peso)' },
    { code: 'USD', label: 'USD ($ US Dollar)' },
    { code: 'SGD', label: 'SGD (S$ Singapore Dollar)' },
    { code: 'JPY', label: 'JPY (¥ Japanese Yen)' },
    { code: 'EUR', label: 'EUR (€ Euro)' },
    { code: 'GBP', label: 'GBP (£ British Pound)' },
    { code: 'AUD', label: 'AUD (A$ Australian Dollar)' },
];

const selectedCurrency = ref('PHP');

onMounted(() => {
    const saved = window.localStorage.getItem('xhopy_currency');
    if (saved && currencies.some((c) => c.code === saved)) {
        selectedCurrency.value = saved;
    }
});

function handleCurrencyChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    selectedCurrency.value = value;
    window.localStorage.setItem('xhopy_currency', value);
}
</script>

<template>
    <footer class="border-t border-border bg-charcoal text-charcoal-foreground">
        <!-- Primary Footer Navigation -->
        <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 gap-8 md:grid-cols-4">
                <div class="space-y-3 md:col-span-2">
                    <Link :href="home()" class="inline-flex items-center">
                        <BrandLogo size="md" tone="dark" />
                    </Link>
                    <p class="max-w-sm text-sm text-charcoal-foreground/75">
                        Modern e-commerce storefront engineered for speed,
                        accessibility, and data integrity.
                    </p>
                </div>

                <div>
                    <h4 class="text-xs font-semibold tracking-wider uppercase">
                        Storefront
                    </h4>
                    <ul
                        class="mt-3 space-y-2 text-sm text-charcoal-foreground/75"
                    >
                        <li>
                            <Link
                                :href="home()"
                                class="hover:text-white focus-visible:underline focus-visible:outline-none"
                            >
                                Home &amp; Catalog
                            </Link>
                        </li>
                        <li>
                            <a
                                href="#top-products-heading"
                                class="hover:text-white focus-visible:underline focus-visible:outline-none"
                            >
                                Top Products
                            </a>
                        </li>
                        <li>
                            <a
                                href="#categories-heading"
                                class="hover:text-white focus-visible:underline focus-visible:outline-none"
                            >
                                Categories
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-xs font-semibold tracking-wider uppercase">
                        Customer Account
                    </h4>
                    <ul
                        class="mt-3 space-y-2 text-sm text-charcoal-foreground/75"
                    >
                        <li>
                            <Link
                                :href="login()"
                                class="hover:text-white focus-visible:underline focus-visible:outline-none"
                            >
                                Sign In
                            </Link>
                        </li>
                        <li>
                            <Link
                                :href="register()"
                                class="hover:text-white focus-visible:underline focus-visible:outline-none"
                            >
                                Create Account
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div
                class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-charcoal-foreground/60 sm:flex-row"
            >
                <p>&copy; {{ currentYear }} XHopy. All rights reserved.</p>
                <div class="flex flex-wrap items-center gap-2">
                    <label
                        for="footer-currency"
                        class="text-charcoal-foreground/70"
                    >
                        Currency:
                    </label>
                    <select
                        id="footer-currency"
                        :value="selectedCurrency"
                        class="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-charcoal-foreground focus:border-primary focus:outline-none"
                        @change="handleCurrencyChange"
                    >
                        <option
                            v-for="currency in currencies"
                            :key="currency.code"
                            :value="currency.code"
                            class="bg-neutral-900 text-white"
                        >
                            {{ currency.label }}
                        </option>
                    </select>
                    <span
                        v-if="selectedCurrency !== 'PHP'"
                        class="text-[11px] text-charcoal-foreground/50"
                    >
                        (Checkout settles in PHP)
                    </span>
                </div>
            </div>
        </div>
    </footer>
</template>
