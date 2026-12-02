import Image from "next/image";
import Link from "next/link";

export default function AllProductSection() {
    return (
        <section className="bg-[#F5F1E8] px-6 py-16">
            <div className="mx-auto max-w-7xl">
                <Link
                    href="/AllProduct"
                    className="group relative block h-[420px] overflow-hidden"
                >
                    <Image
                        src="/image/panjabi-5.jpg"
                        alt="Nooron Panjabi Collection"
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/35 transition duration-500 group-hover:bg-black/45" />

                    <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                        <div className="max-w-2xl text-white">

                            <p className="mb-4 text-sm uppercase tracking-[0.35em]">
                                The KEINOR Collection
                            </p>

                            <h2 className="text-4xl font-medium md:text-5xl">
                                Discover Our Panjabis
                            </h2>

                            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-200 md:text-base">
                                Explore our complete collection of timeless
                                Panjabis, thoughtfully crafted for every occasion.
                            </p>

                            <span className="mt-8 inline-block border border-white px-8 py-3 text-sm transition duration-300 group-hover:bg-white group-hover:text-green-950">
                                View All Products
                            </span>

                        </div>
                    </div>
                </Link>
            </div>
        </section>
    );
};

