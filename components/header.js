
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import CartDrawer from "./CartDrawer";
import { useCart } from "@/Context/CartContext";

export default function Navbar() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const { cartItems } = useCart();
    const pathname = usePathname();

    const isHomeTop = pathname === "/" && !isScrolled;

    // Handle Scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    let navItem = [
        {
            id: 1,
            title: "Home",
            link: "/"
        },
        {
            id: 2,
            title: "All Product",
            link: "/AllProduct"
        },
        {
            id: 3,
            title: "About",
            link: "/About"
        },
        {
            id: 4,
            title: "Contact",
            link: "/Contact"
        },
    ];

    return (
        <nav
            className={`z-50 w-full transition-all duration-300 ${pathname === "/"
                ? `fixed top-0 left-0 ${isScrolled
                    ? "bg-[#F5F1E8] shadow-sm"
                    : "bg-transparent"
                }`
                : "sticky top-0 bg-[#F5F1E8] shadow-sm"
                }`}
        >
            <div className="flex justify-between mx-auto max-w-6xl py-4">

                {/* Logo */}
                <h2
                    className={`text-2xl font-medium transition-colors duration-300 ${isHomeTop ? "text-white" : "text-green-950"
                        }`}
                >
                    KEINOR
                </h2>

                {/* Navigation Links */}
                <ul
                    className={`flex items-center gap-6 transition-colors duration-300 ${isHomeTop ? "text-white" : "text-green-950"
                        }`}
                >
                    {navItem.map((el) => (
                        <li key={el.id}>
                            <Link
                                href={el.link}
                                className="relative group inline-block"
                            >
                                {el.title}

                                <span
                                    className={`absolute bottom-0 left-0 h-[2px] w-0
                                    transition-all duration-300 group-hover:w-full
                                    ${isHomeTop ? "bg-white" : "bg-green-950"}`}
                                ></span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Search & Cart */}
                <div className="flex items-center gap-5">

                    {/* Search Icon */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className={`hover:cursor-pointer h-6 w-6 transition-colors duration-300 ${isHomeTop ? "text-white" : "text-green-950"
                            }`}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m21 21-5.197-5.197m0 0A7.5
                            7.5 0 1 0 5.196 5.196a7.5
                            7.5 0 0 0 10.607 10.607Z"
                        />
                    </svg>

                    {/* Cart Icon */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative flex items-center justify-center"
                        aria-label={`Open cart, ${cartItems.length} items`}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className={`h-6 w-6 hover:cursor-pointer transition-colors duration-300 ${isHomeTop ? "text-white" : "text-green-950"
                                }`}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.25 3h1.386c.51 0
                                .955.343 1.087.835l.383
                                1.437M7.5 14.25a3 3 0
                                0 0-3 3h15.75m-12.75-3h11.218
                                c1.121-2.3 2.1-4.684
                                2.924-7.138a60.114 60.114
                                0 0 0-16.536-1.84M7.5
                                14.25 5.106 5.272M6
                                20.25a.75.75 0 1 1-1.5
                                0 .75.75 0 0 1 1.5 0Zm12.75
                                0a.75.75 0 1 1-1.5 0
                                .75.75 0 0 1 1.5 0Z"
                            />
                        </svg>

                        {/* Cart Count Badge */}
                        {cartItems.length > 0 && (
                            <span
                                className="absolute -top-2 -right-2
                                flex h-4 w-4 items-center justify-center
                                rounded-full bg-green-950
                                text-[10px] font-medium text-white"
                            >
                                {cartItems.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Cart Drawer */}
            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />
        </nav>
    );
}
