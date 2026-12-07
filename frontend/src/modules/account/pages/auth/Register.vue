<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import InputError from '@shared/components/InputError.vue';
import PasswordInput from '@shared/components/PasswordInput.vue';
import TextLink from '@shared/components/TextLink.vue';
import { Button } from '@shared/components/ui/button';
import { Input } from '@shared/components/ui/input';
import { Label } from '@shared/components/ui/label';
import { Spinner } from '@shared/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

const props = defineProps<{
    passwordRules: string;
}>();

const passwordValue = ref('');

interface PasswordRequirement {
    label: string;
    met: boolean | null;
}

const passwordRequirements = computed<PasswordRequirement[]>(() => {
    const rules = props.passwordRules ?? '';
    const minMatch = rules.match(/minlength:\s*(\d+)/i);
    const minLength = minMatch ? Number(minMatch[1]) : 8;
    const value = passwordValue.value;
    const hasInput = value.length > 0;

    const items: PasswordRequirement[] = [
        {
            label: `At least ${minLength} characters`,
            met: hasInput ? value.length >= minLength : null,
        },
    ];

    if (/required:\s*upper/i.test(rules) && /required:\s*lower/i.test(rules)) {
        items.push({
            label: 'Uppercase and lowercase letters (A–Z, a–z)',
            met: hasInput ? /[A-Z]/.test(value) && /[a-z]/.test(value) : null,
        });
    } else if (/required:\s*upper/i.test(rules)) {
        items.push({
            label: 'At least one uppercase letter (A–Z)',
            met: hasInput ? /[A-Z]/.test(value) : null,
        });
    } else if (/required:\s*lower/i.test(rules)) {
        items.push({
            label: 'At least one lowercase letter (a–z)',
            met: hasInput ? /[a-z]/.test(value) : null,
        });
    }

    if (/required:\s*digit/i.test(rules)) {
        items.push({
            label: 'At least one number (0–9)',
            met: hasInput ? /\d/.test(value) : null,
        });
    }

    if (/required:\s*special/i.test(rules)) {
        items.push({
            label: 'At least one symbol (e.g. !@#$%^&*)',
            met: hasInput ? /[^A-Za-z0-9]/.test(value) : null,
        });
    }

    if (minLength >= 12) {
        items.push({
            label: 'Not a commonly exposed or breached password',
            met: null,
        });
    }

    return items;
});

defineOptions({
    layout: {
        title: 'Create an account',
        description: 'Enter your details below to create your account',
    },
});
</script>

<template>
    <Head title="Register" />

    <Form
        v-bind="store.form()"
        :reset-on-success="['password', 'password_confirmation']"
        v-slot="{ errors, processing }"
        class="flex flex-col gap-6"
    >
        <div class="grid gap-6">
            <div class="grid gap-2">
                <Label for="name">Name</Label>
                <Input
                    id="name"
                    type="text"
                    required
                    v-focus
                    :tabindex="1"
                    autocomplete="name"
                    name="name"
                    placeholder="Full name"
                />
                <InputError :message="errors.name" />
            </div>

            <div class="grid gap-2">
                <Label for="email">Email address</Label>
                <Input
                    id="email"
                    type="email"
                    required
                    :tabindex="2"
                    autocomplete="email"
                    name="email"
                    placeholder="email@example.com"
                />
                <InputError :message="errors.email" />
            </div>

            <div class="grid gap-2">
                <Label for="password">Password</Label>
                <PasswordInput
                    id="password"
                    v-model="passwordValue"
                    required
                    :tabindex="3"
                    autocomplete="new-password"
                    name="password"
                    placeholder="Password"
                    :passwordrules="passwordRules"
                />
                <ul
                    class="mt-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground"
                    aria-label="Password requirements"
                >
                    <li
                        v-for="req in passwordRequirements"
                        :key="req.label"
                        :class="[
                            req.met === true &&
                                'font-medium text-emerald-600 dark:text-emerald-400',
                            req.met === false && 'text-destructive',
                        ]"
                    >
                        {{ req.label }}
                    </li>
                </ul>
                <InputError :message="errors.password" />
            </div>

            <div class="grid gap-2">
                <Label for="password_confirmation">Confirm password</Label>
                <PasswordInput
                    id="password_confirmation"
                    required
                    :tabindex="4"
                    autocomplete="new-password"
                    name="password_confirmation"
                    placeholder="Confirm password"
                    :passwordrules="passwordRules"
                />
                <InputError :message="errors.password_confirmation" />
            </div>

            <Button
                type="submit"
                class="mt-2 w-full"
                tabindex="5"
                :disabled="processing"
                data-test="register-user-button"
            >
                <Spinner v-if="processing" />
                Create account
            </Button>
        </div>

        <div class="text-center text-sm text-muted-foreground">
            Already have an account?
            <TextLink
                :href="login()"
                class="underline underline-offset-4"
                :tabindex="6"
                >Log in</TextLink
            >
        </div>
    </Form>
</template>
