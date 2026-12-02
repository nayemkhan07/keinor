"use client";

import Image from "next/image";
import Navbar from "@/components/header";
import Footer from "@/components/Footer";
import { products } from "@/app/Data/Product";
import { useCart } from "@/Context/CartContext";
import { useParams } from "next/navigation";

export default function ProductDetails() {
    const { addToCart } = useCart();
    const params = useParams();

    const product = products.find(
        (item) => item.id === Number(params.id)
    );

    if (!product) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <h1 className="text-3xl text-green-950">
                    Product not found
                </h1>
            </div>
        );
    }

    return (
        <>
            <Navbar />

            <section className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-12 md:grid-cols-2">

                    <div className="relative h-[600px] overflow-hidden bg-stone-100">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="flex flex-col justify-center">

                        <p className="text-sm uppercase tracking-widest text-stone-500">
                            {product.category}
                        </p>

                        <h1 className="mt-3 text-4xl font-medium text-green-950">
                            {product.name}
                        </h1>

                        <p className="mt-5 text-3xl font-medium text-green-950">
                            ৳ {product.price.toLocaleString()}
                        </p>

                        <p className="mt-8 leading-7 text-stone-600">
                            {product.description}
                        </p>

                        <button
                            onClick={() => addToCart(product)}
                            className="mt-8 w-fit rounded-2xl bg-green-950 px-8 py-4 text-white transition hover:bg-green-900"
                        >
                            Add To Cart
                        </button>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}