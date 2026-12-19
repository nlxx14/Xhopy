<script setup lang="ts">
import { computed } from 'vue';
import { Badge } from '@shared/components/ui/badge';
import { useCurrency } from '@shared/composables/useCurrency';

const props = withDefaults(
    defineProps<{
        priceFormatted: string;
        originalPriceFormatted?: string | null;
        discountLabel?: string | null;
        size?: 'sm' | 'md' | 'lg';
    }>(),
    {
        originalPriceFormatted: null,
        discountLabel: null,
        size: 'md',
    },
);

const { convertFormattedPrice } = useCurrency();

const displayPrice = computed(() =>
    convertFormattedPrice(props.priceFormatted),
);
const displayOriginalPrice = computed(() =>
    props.originalPriceFormatted
        ? convertFormattedPrice(props.originalPriceFormatted)
        : null,
);
const displayDiscount = computed(() =>
    props.discountLabel ? convertFormattedPrice(props.discountLabel) : null,
);
</script>

<template>
    <div class="flex flex-wrap items-baseline gap-2">
        <span
            :class="[
                'font-semibold tracking-tight text-foreground',
                size === 'sm' && 'text-sm',
                size === 'md' && 'text-base',
                size === 'lg' && 'text-xl',
            ]"
        >
            {{ displayPrice }}
        </span>

        <span
            v-if="displayOriginalPrice"
            class="text-xs text-muted-foreground line-through"
        >
            <span class="sr-only">Original price: </span>
            {{ displayOriginalPrice }}
        </span>

        <Badge
            v-if="displayDiscount"
            variant="secondary"
            class="bg-brand-subtle px-1.5 py-0 text-[11px] font-semibold text-brand-foreground"
        >
            {{ displayDiscount }}
        </Badge>
    </div>
</template>
