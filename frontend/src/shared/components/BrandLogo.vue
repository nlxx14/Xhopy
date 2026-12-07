<script setup lang="ts">
import AppLogoIcon from '@shared/components/AppLogoIcon.vue';

type Props = {
    name?: string;
    subtitle?: string;
    size?: 'sm' | 'md' | 'lg';
    tone?: 'default' | 'dark';
    showSubtitleOnMobile?: boolean;
};

const props = withDefaults(defineProps<Props>(), {
    name: 'XHopy',
    subtitle: undefined,
    size: 'md',
    tone: 'default',
    showSubtitleOnMobile: false,
});

const iconSizes: Record<NonNullable<Props['size']>, string> = {
    sm: 'size-6',
    md: 'size-7',
    lg: 'size-8',
};

const titleSizes: Record<NonNullable<Props['size']>, string> = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-[19px]',
};
</script>

<template>
    <span class="inline-flex items-center gap-2.5">
        <AppLogoIcon
            :class="[
                'shrink-0',
                iconSizes[props.size],
                props.tone === 'dark'
                    ? 'text-charcoal-foreground'
                    : 'text-foreground',
            ]"
            :accent-class="
                props.tone === 'dark' ? 'text-[#ff4d5a]' : 'text-primary'
            "
            aria-hidden="true"
        />

        <span class="flex flex-col leading-none">
            <span
                :class="[
                    'font-black tracking-tight uppercase',
                    titleSizes[props.size],
                    props.tone === 'dark'
                        ? 'text-charcoal-foreground'
                        : 'text-foreground',
                ]"
            >
                {{ props.name }}
            </span>
            <span
                v-if="props.subtitle"
                :class="[
                    'mt-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase',
                    props.showSubtitleOnMobile ? 'inline' : 'hidden sm:inline',
                    props.tone === 'dark'
                        ? 'text-charcoal-foreground/65'
                        : 'text-muted-foreground',
                ]"
            >
                {{ props.subtitle }}
            </span>
        </span>
    </span>
</template>
