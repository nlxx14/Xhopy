import type {
    ProductSummary,
    ProductVariantPrice,
} from '@modules/catalog/types';

export interface ActivePrice {
    priceFormatted: string;
    originalPriceFormatted: string | null;
    discountLabel: string | null;
}

function norm(value: string | null | undefined): string {
    return (value ?? '').trim().toLowerCase();
}

export function findVariantPrice(
    product: Pick<ProductSummary, 'variants'>,
    color: string | null | undefined,
    size: string | null | undefined,
): ProductVariantPrice | null {
    const variants = product.variants ?? [];

    return (
        variants.find(
            (variant) =>
                norm(variant.color) === norm(color) &&
                norm(variant.size) === norm(size),
        ) ?? null
    );
}

/**
 * Display price for the selected spec. Falls back to the product's starting price when the product
 * has no per-spec pricing. The server still re-prices every cart line, so this is display-only.
 */
export function resolveActivePrice(
    product: Pick<
        ProductSummary,
        | 'variants'
        | 'priceFormatted'
        | 'originalPriceFormatted'
        | 'discountLabel'
    >,
    color: string | null | undefined,
    size: string | null | undefined,
): ActivePrice {
    const variant = findVariantPrice(product, color, size);

    if (variant === null) {
        return {
            priceFormatted: product.priceFormatted,
            originalPriceFormatted: product.originalPriceFormatted ?? null,
            discountLabel: product.discountLabel ?? null,
        };
    }

    return {
        priceFormatted: variant.priceFormatted,
        originalPriceFormatted: variant.originalPriceFormatted ?? null,
        discountLabel: variant.discountLabel ?? null,
    };
}

export function priceRangeLabel(
    product: Pick<
        ProductSummary,
        'hasPriceRange' | 'priceFormatted' | 'priceMaxFormatted'
    >,
): string | null {
    if (!product.hasPriceRange || !product.priceMaxFormatted) {
        return null;
    }

    return `${product.priceFormatted} – ${product.priceMaxFormatted}`;
}
