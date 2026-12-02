import Link from "next/link"

export default function Footer() {
    return (
        <footer className="bg-green-950 text-stone-200">

            <div className="mx-auto max-w-7xl px-6 py-16">

                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    <div>
                        <h2 className="mb-5 text-2xl font-semibold tracking-wide text-white">
                            KEINOR
                        </h2>

                        <p className="max-w-xs text-sm leading-7 text-stone-300">
                            We blend timeless tradition with modern design to create
                            premium Panjabis that are comfortable, elegant, and made
                            to be worn with pride.
                        </p>
                    </div>


                    <div>
                        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
                            Navigation
                        </h3>

                        <ul className="space-y-3 text-sm text-stone-300">
                            <li>
                                <Link href="/" className="transition hover:text-white">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link href="/shop" className="transition hover:text-white">
                                    Shop
                                </Link>
                            </li>

                            <li>
                                <Link href="/about" className="transition hover:text-white">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link href="/contact" className="transition hover:text-white">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
                            Customer Care
                        </h3>

                        <ul className="space-y-3 text-sm text-stone-300">
                            <li>
                                <Link
                                    href="/shipping"
                                    className="transition hover:text-white"
                                >
                                    Shipping & Delivery
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/returns"
                                    className="transition hover:text-white"
                                >
                                    Returns & Exchange
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/privacy"
                                    className="transition hover:text-white"
                                >
                                    Privacy Policy
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/terms"
                                    className="transition hover:text-white"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                        </ul>
                    </div>


                    <div>

                        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">
                            Follow Us
                        </h3>

                        <div className="flex gap-5 text-sm text-stone-300">
                            <Link
                                href="#"
                                className="transition hover:text-white"
                            >
                                Facebook
                            </Link>

                            <Link
                                href="#"
                                className="transition hover:text-white"
                            >
                                Instagram
                            </Link>
                        </div>


                        <div className="mt-10">
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">
                                Stay Updated
                            </h3>

                            <div className="flex border-b border-stone-500 pb-2">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-stone-400"
                                />

                                <button
                                    type="button"
                                    className="cursor-pointer text-sm font-medium text-white transition hover:text-stone-300"
                                >
                                    →
                                </button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            <div className="border-t border-green-950">
                <div className="mx-auto max-w-7xl px-6 py-5 text-center">
                    <p className="text-xs tracking-wide text-stone-400">
                        © 2026 KEINOR. All rights reserved.
                    </p>
                </div>
            </div>

        </footer>
    );
};

