"use client";

import {
    Menu,
    Search,
    Bell,
    Globe,
    ChevronDown,
} from "lucide-react";

export default function DashboardNavbar() {
    return (
        <header className="flex h-16 items-center justify-between border-b border-green-950/10 bg-[#F5F1E8] px-6">

            <button className="rounded-lg p-2 text-green-950 transition hover:bg-green-950/5">
                <Menu size={20} />
            </button>

            <div className="flex items-center gap-3">

                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-green-950/40"
                    />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-64 rounded-lg border border-green-950/10 bg-white py-2 pl-10 pr-4 text-sm text-green-950 outline-none"
                    />
                </div>

                <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-green-950 transition hover:bg-green-950/5">
                    <Globe size={18} />
                    <span>EN</span>
                    <ChevronDown size={16} />
                </button>

                <button className="relative rounded-lg p-2 text-green-950 transition hover:bg-green-950/5">
                    <Bell size={20} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
                </button>

                <button className="flex items-center gap-3 rounded-lg px-2 py-1 transition hover:bg-green-950/5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-950 text-sm text-white">
                        A
                    </div>

                    <div className="text-left">
                        <p className="text-sm font-medium text-green-950">
                            Admin
                        </p>
                        <p className="text-xs text-green-950/50">
                            admin@keinor.com
                        </p>
                    </div>

                    <ChevronDown
                        size={16}
                        className="text-green-950/50"
                    />
                </button>

            </div>
        </header>
    );
}