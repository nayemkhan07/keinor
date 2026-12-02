
"use client";

import { Suspense } from "react";
import Navbar from "@/components/header";
import ProductCard from "@/components/AllItem";
import Footer from "@/components/Footer";
import { useSearchParams } from "next/navigation";
import { products } from "@/app/Data/Product";

function AllProductContent() {
    const searchParams = useSearchParams();
    const selectedCategory = searchParams.get("category");

    const filteredProducts = selectedCategory
        ? products.filter(
            (product) => product.category === selectedCategory
        )
        : products;

    const categoryNames: Record<string, string> = {
        premium: "Premium Collection",
        classic: "Classic Collection",
        festive: "Festive Collection",
        wedding: "Wedding Collection",
    };

    return (
        <>
            <Navbar />

            <div>
                <h2 className="mt-10 text-center text-4xl font-medium">
                    {selectedCategory
                        ? categoryNames[selectedCategory] || "All Products"
                        : "All Products"}
                </h2>

                <section className="mx-auto max-w-7xl px-6 py-16">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                </section>
            </div>

            <Footer />
        </>
    );
}

export default function AllProduct() {
    return (
        <Suspense
            fallback={
                <div className="py-20 text-center">
                    Loading products...
                </div>
            }
        >
            <AllProductContent />
        </Suspense>
    );
}
