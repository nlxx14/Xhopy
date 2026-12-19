import { ref } from 'vue';

export type CurrencyCode =
    | 'PHP'
    | 'USD'
    | 'SGD'
    | 'JPY'
    | 'EUR'
    | 'GBP'
    | 'AUD';

export interface CurrencyOption {
    code: CurrencyCode;
    label: string;
    rateFromPhp: number;
    locale: string;
    decimals: number;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
    {
        code: 'PHP',
        label: 'PHP (₱ Philippine Peso)',
        rateFromPhp: 1,
        locale: 'en-PH',
        decimals: 2,
    },
    {
        code: 'USD',
        label: 'USD ($ US Dollar)',
        rateFromPhp: 0.0172,
        locale: 'en-US',
        decimals: 2,
    },
    {
        code: 'SGD',
        label: 'SGD (S$ Singapore Dollar)',
        rateFromPhp: 0.023,
        locale: 'en-SG',
        decimals: 2,
    },
    {
        code: 'JPY',
        label: 'JPY (¥ Japanese Yen)',
        rateFromPhp: 2.65,
        locale: 'ja-JP',
        decimals: 0,
    },
    {
        code: 'EUR',
        label: 'EUR (€ Euro)',
        rateFromPhp: 0.016,
        locale: 'en-IE',
        decimals: 2,
    },
    {
        code: 'GBP',
        label: 'GBP (£ British Pound)',
        rateFromPhp: 0.0135,
        locale: 'en-GB',
        decimals: 2,
    },
    {
        code: 'AUD',
        label: 'AUD (A$ Australian Dollar)',
        rateFromPhp: 0.027,
        locale: 'en-AU',
        decimals: 2,
    },
];

const STORAGE_KEY = 'xhopy_currency';

function readInitialCurrency(): CurrencyCode {
    if (typeof window === 'undefined') {
        return 'PHP';
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && CURRENCY_OPTIONS.some((opt) => opt.code === saved)) {
        return saved as CurrencyCode;
    }

    return 'PHP';
}

const selectedCurrency = ref<CurrencyCode>(readInitialCurrency());

function currentOption(): CurrencyOption {
    return (
        CURRENCY_OPTIONS.find((opt) => opt.code === selectedCurrency.value) ??
        CURRENCY_OPTIONS[0]
    );
}

function formatAmount(phpAmount: number, option: CurrencyOption): string {
    const converted = phpAmount * option.rateFromPhp;

    return new Intl.NumberFormat(option.locale, {
        style: 'currency',
        currency: option.code,
        minimumFractionDigits: option.decimals,
        maximumFractionDigits: option.decimals,
    }).format(converted);
}

export function useCurrency() {
    function setCurrency(code: string): void {
        const match = CURRENCY_OPTIONS.find((opt) => opt.code === code);
        if (!match) {
            return;
        }

        selectedCurrency.value = match.code;
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(STORAGE_KEY, match.code);
        }
    }

    /**
     * Converts a server-formatted PHP string (e.g. "₱2,499.00" or "Save ₱700.00")
     * into the currently selected display currency.
     */
    function convertFormattedPrice(phpText: string): string {
        const option = currentOption();
        if (option.code === 'PHP') {
            return phpText;
        }

        return phpText.replace(/₱\s*([\d,]+(?:\.\d{1,2})?)/g, (_m, rawNum) => {
            const parsed = Number.parseFloat(String(rawNum).replace(/,/g, ''));
            if (!Number.isFinite(parsed)) {
                return _m;
            }

            return formatAmount(parsed, option);
        });
    }

    return {
        currencies: CURRENCY_OPTIONS,
        selectedCurrency,
        setCurrency,
        convertFormattedPrice,
    };
}
