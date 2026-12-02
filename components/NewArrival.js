import Link from "next/link";
import ProductCard from "@/components/AllItem";
import { products } from "@/app/Data/Product";

export default function NewArrival() {

    const newProducts = products.filter(
        (product) => product.category === "New Arrival"
    );

    return (
        <section className="bg-[#F5F1E8] px-6 py-20">

            <div className="mx-auto max-w-7xl">

                <div className="mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">

                    <div>
                        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-green-950">
                            Just Arrived
                        </p>

                        <h2 className="text-3xl font-medium text-stone-900 md:text-4xl">
                            New Arrivals
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600">
                            Discover our latest Panjabi designs, crafted with
                            timeless details and modern elegance.
                        </p>
                    </div>

                    <Link
                        href="/AllProduct"
                        className="border-b border-green-950 pb-1 text-sm font-medium text-green-950 transition hover:text-green-800"
                    >
                        View All Products →
                    </Link>

                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">

                    {newProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
}