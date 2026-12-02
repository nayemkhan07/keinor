"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import { useCart } from "@/Context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group">

      <div className="relative h-[400px] overflow-hidden bg-stone-100">
        <Link href={`/product/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
      </div>

      <div className="pt-4">

        <Link href={`/product/${product.id}`}>
          <p className="text-xs uppercase tracking-widest text-stone-500">
            {product.category}
          </p>

          <h3 className="mt-2 text-lg font-medium text-green-950">
            {product.name}
          </h3>

          <p className="mt-2 text-base font-semibold text-green-950">
            ৳ {product.price.toLocaleString()}
          </p>
        </Link>

        <div className="mt-4">
          <Button onClick={() => addToCart(product)}>
            Add To Cart
          </Button>
        </div>

      </div>

    </div>
  );
}