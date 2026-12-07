<script setup lang="ts">
/**
 * Slim brand banner with 3 distinct continuously scrolling promo designs.
 * The second copy is aria-hidden so assistive tech reads the messages once.
 * Motion keeps running on hover and is disabled for users who prefer reduced motion.
 */
const cycles = 2;
</script>

<template>
    <section
        aria-label="XClusive Deals, Tech and Gear Drops, and Storefront Highlights"
        class="overflow-hidden border-b border-border/70 bg-secondary/30"
    >
        <div
            class="flex w-max animate-marquee items-center py-2 motion-reduce:animate-none"
        >
            <template v-for="copy in 2" :key="copy">
                <div
                    class="flex shrink-0 items-center"
                    :aria-hidden="copy === 2 ? 'true' : undefined"
                >
                    <template v-for="cycle in cycles" :key="`${copy}-${cycle}`">
                        <!-- Banner 1: XClusive Deals / XHopy Signature -->
                        <div
                            class="flex shrink-0 items-center gap-5 px-6 sm:gap-6 sm:px-8"
                        >
                            <span
                                class="flex items-center gap-1.5 font-serif text-foreground"
                            >
                                <span
                                    class="text-4xl leading-none font-normal text-primary"
                                    aria-hidden="true"
                                    >X</span
                                >
                                <span
                                    class="flex flex-col items-start justify-center gap-0.5 leading-none"
                                >
                                    <span class="text-[15px] tracking-wide"
                                        >Clusive Deals</span
                                    >
                                    <span
                                        class="text-[22px] font-semibold tracking-wide"
                                        >Hopy</span
                                    >
                                </span>
                            </span>

                            <span
                                class="h-6 w-0.5 rounded-full bg-foreground/70"
                                aria-hidden="true"
                            />

                            <span
                                class="flex items-center gap-3 font-serif text-sm tracking-wide whitespace-nowrap text-foreground sm:gap-4 sm:text-base"
                            >
                                <span>EXPLORE</span>
                                <span class="text-primary" aria-hidden="true"
                                    >•</span
                                >
                                <span>SHOP</span>
                                <span class="text-primary" aria-hidden="true"
                                    >•</span
                                >
                                <span>ENJOY</span>
                            </span>
                        </div>

                        <!-- Banner 2: Crimson Pill / Category Drops -->
                        <div
                            class="flex shrink-0 items-center gap-4 border-l border-border/70 px-6 sm:gap-5 sm:px-8"
                        >
                            <span
                                class="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold tracking-widest text-primary-foreground uppercase shadow-xs"
                            >
                                <span
                                    class="size-1.5 rounded-full bg-primary-foreground"
                                    aria-hidden="true"
                                />
                                New Drops
                            </span>

                            <span
                                class="flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-foreground uppercase sm:text-sm"
                            >
                                <span>Laptops &amp; Computers</span>
                                <span class="text-primary" aria-hidden="true"
                                    >/</span
                                >
                                <span>Audio &amp; Wearables</span>
                                <span class="text-primary" aria-hidden="true"
                                    >/</span
                                >
                                <span>Sports Gear</span>
                            </span>
                        </div>

                        <!-- Banner 3: Dark Charcoal Badge / Storefront Perks -->
                        <div
                            class="flex shrink-0 items-center gap-4 border-l border-border/70 px-6 sm:gap-5 sm:px-8"
                        >
                            <span
                                class="inline-flex items-center rounded-md border border-foreground/20 bg-foreground px-2.5 py-1 text-[11px] font-bold tracking-widest text-background uppercase"
                            >
                                XHopy Official
                            </span>

                            <span
                                class="flex items-center gap-3 text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase sm:text-sm"
                            >
                                <span class="font-semibold text-foreground"
                                    >COD &amp; PayMongo</span
                                >
                                <span class="text-primary" aria-hidden="true"
                                    >•</span
                                >
                                <span>Live Stock</span>
                                <span class="text-primary" aria-hidden="true"
                                    >•</span
                                >
                                <span>PH Nationwide</span>
                            </span>
                        </div>
                    </template>
                </div>
            </template>
        </div>
    </section>
</template>
