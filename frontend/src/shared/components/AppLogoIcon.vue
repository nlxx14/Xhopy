<script setup lang="ts">
import type { HTMLAttributes } from 'vue';

defineOptions({
    inheritAttrs: false,
});

type Props = {
    className?: HTMLAttributes['class'];
    accentClass?: string;
};

withDefaults(defineProps<Props>(), {
    className: undefined,
    accentClass: 'text-[#c90c22] dark:text-[#ff4d5a]',
});
</script>

<template>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        fill="none"
        :class="className"
        v-bind="$attrs"
    >
        <!-- Primary structural wings -->
        <path
            fill="currentColor"
            d="M25.5 6H34L25.55 18.13L21.3 12.03L25.5 6ZM14.5 34H6L14.45 21.87L18.7 27.97L14.5 34Z"
        />
        <!-- Precision crimson diagonal slash -->
        <path
            :class="accentClass"
            fill="currentColor"
            d="M6 6H14.5L34 34H25.5L6 6Z"
        />
    </svg>
</template>
