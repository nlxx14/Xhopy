<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import {
    Boxes,
    ClipboardList,
    LayoutGrid,
    Package,
    ShieldCheck,
    ShoppingBag,
    Store,
    Users,
} from '@lucide/vue';
import { computed } from 'vue';
import AppLogo from '@shared/components/AppLogo.vue';
import NavMain from '@shared/components/NavMain.vue';
import NavUser from '@shared/components/NavUser.vue';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@shared/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import { dashboard as adminDashboard } from '@/routes/admin';
import { index as adminCustomersIndex } from '@/routes/admin/customers';
import { index as adminOrdersIndex } from '@/routes/admin/orders';
import { index as adminProductsIndex } from '@/routes/admin/products';
import { index as cartIndex } from '@/routes/cart';
import { index as ordersIndex } from '@/routes/orders';
import type { NavItem } from '@shared/types';

const page = usePage();

const isStaffOrAdmin = computed(() => {
    const role = page.props.auth?.user?.role;

    return role === 'staff' || role === 'admin';
});

interface NavGroup {
    label: string;
    items: NavItem[];
}

const navGroups = computed<NavGroup[]>(() => {
    if (isStaffOrAdmin.value) {
        return [
            {
                label: 'Overview',
                items: [
                    {
                        title: 'Admin Overview',
                        href: adminDashboard(),
                        icon: ShieldCheck,
                    },
                ],
            },
            {
                label: 'Operations',
                items: [
                    {
                        title: 'Catalog & Inventory',
                        href: adminProductsIndex(),
                        icon: Boxes,
                    },
                    {
                        title: 'Order Fulfillment',
                        href: adminOrdersIndex(),
                        icon: ClipboardList,
                    },
                    {
                        title: 'Customers & Audit',
                        href: adminCustomersIndex(),
                        icon: Users,
                    },
                ],
            },
            {
                label: 'Store',
                items: [
                    {
                        title: 'View Storefront',
                        href: home(),
                        icon: Store,
                    },
                ],
            },
        ];
    }

    return [
        {
            label: 'Account',
            items: [
                {
                    title: 'Dashboard',
                    href: dashboard(),
                    icon: LayoutGrid,
                },
                {
                    title: 'My Orders',
                    href: ordersIndex(),
                    icon: Package,
                },
                {
                    title: 'Shopping Cart',
                    href: cartIndex(),
                    icon: ShoppingBag,
                },
            ],
        },
        {
            label: 'Store',
            items: [
                {
                    title: 'View Storefront',
                    href: home(),
                    icon: Store,
                },
            ],
        },
    ];
});
</script>

<template>
    <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton size="lg" as-child>
                        <Link
                            :href="
                                isStaffOrAdmin ? adminDashboard() : dashboard()
                            "
                        >
                            <AppLogo />
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarHeader>

        <SidebarContent class="gap-3">
            <NavMain
                v-for="group in navGroups"
                :key="group.label"
                :label="group.label"
                :items="group.items"
            />
        </SidebarContent>

        <SidebarFooter>
            <NavUser />
        </SidebarFooter>
    </Sidebar>
    <slot />
</template>
