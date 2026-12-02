"use client";

import Image from "next/image";
import { useCart } from "@/Context/CartContext";
import { useRouter } from "next/navigation";


export default function CartDrawer({ isOpen, onClose }) {
    const router = useRouter();

    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
    } = useCart();

    return (
        <>
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                    }`}
            />

            <div
                className={`fixed top-0 right-0 h-screen w-96 bg-[#F5F1E8] shadow-xl z-50 transform transition-transform duration-300 flex flex-col ${isOpen
                    ? "translate-x-0"
                    : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between p-5 border-b">
                    <h2 className="text-xl font-bold">
                        Shopping Cart
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-2xl cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                    {cartItems.length === 0 ? (
                        <p className="text-gray-500">
                            Your cart is empty.
                        </p>
                    ) : (
                        cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-4 py-4"
                            >
                                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <h3 className="font-medium">
                                        {item.name}
                                    </h3>

                                    <p className="mt-1">
                                        ৳ {item.price}
                                    </p>

                                    <div className="flex items-center gap-3 mt-3">
                                        <button
                                            onClick={() =>
                                                decreaseQuantity(
                                                    item.id
                                                )
                                            }
                                            className="w-8 h-8 border rounded cursor-pointer"
                                        >
                                            -
                                        </button>

                                        <span>
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(
                                                    item.id
                                                )
                                            }
                                            className="w-8 h-8 border rounded cursor-pointer"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <div className="mt-2 text-sm font-semibold">
                                        Subtotal: ৳ {(item.price * item.quantity).toLocaleString()}
                                    </div>

                                    <button
                                        onClick={() =>
                                            removeFromCart(
                                                item.id
                                            )
                                        }
                                        className="text-red-500 text-sm mt-3 cursor-pointer"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-5 border-t bg-[#F5F1E8] flex justify-center">
                    <button
                        onClick={() => router.push("/Checkout")}
                        className="w-[90%] bg-black text-white py-3 rounded-lg hover:opacity-90 transition cursor-pointer">
                        Checkout
                    </button>
                </div>


            </div>
        </>
    );
}