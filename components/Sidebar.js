"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    Tags,
    Users,
    BarChart3,
    Star,
    Settings,
    LogOut,
} from "lucide-react";

const menuItems = [
    {
        name: "Dashboard",
        href: "/Dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Orders",
        href: "/Dashboard/Orders",
        icon: ShoppingCart,
    },
    {
        name: "Products",
        href: "/Dashboard/Products",
        icon: Package,
    },
    {
        name: "Categories",
        href: "/Dashboard/Categories",
        icon: Tags,
    },
    {
        name: "Customers",
        href: "/Dashboard/Customers",
        icon: Users,
    },
    {
        name: "Analytics",
        href: "/Dashboard/Analytics",
        icon: BarChart3,
    },
    {
        name: "Reviews",
        href: "/Dashboard/Reviews",
        icon: Star,
    },
];

export default function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-[#F5F1E8] border-r border-green-950/10 px-5 py-6">

            <div className="mb-10 px-3">
                <h1 className="text-2xl font-medium tracking-wide text-green-950">
                    KEINOR
                </h1>

                <p className="mt-1 text-xs text-green-950/50">
                    Admin Dashboard
                </p>
            </div>

            <nav className="space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${isActive
                                ? "bg-green-950 text-white"
                                : "text-green-950/70 hover:bg-green-950/5 hover:text-green-950"
                                }`}
                        >
                            <Icon size={19} strokeWidth={1.8} />

                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="absolute bottom-6 left-5 right-5 space-y-1">
                <Link
                    href="/Dashboard/Settings"
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${pathname.startsWith("/Dashboard/Settings")
                        ? "bg-green-950 text-white"
                        : "text-green-950/70 hover:bg-green-950/5 hover:text-green-950"
                        }`}
                >
                    <Settings size={19} strokeWidth={1.8} />
                    <span>Settings</span>
                </Link>

                <button
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-700 transition hover:bg-red-50"
                >
                    <LogOut size={19} strokeWidth={1.8} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}