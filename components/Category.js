import Image from "next/image";
import Link from "next/link";



export default function CategorySection() {
    const categories = [
        {
            id: 1,
            name: "Classic Collection",
            image: "/image/panjabi-1.jpg",
            href: "/AllProduct?category=classic",
        },
        {
            id: 2,
            name: "Premium Collection",
            image: "/image/panjabi-2.jpg",
            href: "/AllProduct?category=premium",
        },
        {
            id: 3,
            name: "Festive Collection",
            image: "/image/panjabi-3.jpg",
            href: "/AllProduct?category=festive",
        },
        {
            id: 4,
            name: "Wedding Collection",
            image: "/image/panjabi-4.jpg",
            href: "/AllProduct?category=wedding",
        },
    ];
    return (
        <section className="bg-[#F5F1E8] px-6 py-20">

            <div className="mx-auto mb-12 max-w-7xl text-center">
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-green-950">
                    Explore Our Collections
                </p>

                <h2 className="text-3xl font-medium text-stone-900 md:text-4xl">
                    Shop by Category
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-600">
                    Discover thoughtfully crafted Panjabis designed for
                    everyday elegance, festive celebrations, and timeless moments.
                </p>
            </div>

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={category.href}
                        className="group relative h-[420px] overflow-hidden"
                    >

                        <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            className="object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/35" />

                        <div className="absolute inset-x-0 bottom-0 p-6 text-white">

                            <h3 className="text-xl font-medium">
                                {category.name}
                            </h3>

                            <span className="mt-3 inline-block border-b border-white pb-1 text-sm">
                                Explore Collection
                            </span>

                        </div>

                    </Link>
                ))}

            </div>
        </section>
    );
};

