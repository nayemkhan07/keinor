
"use client";

import Navbar from "@/components/header";
import { useCart } from "@/Context/CartContext";
import { useRouter } from "next/navigation";

interface CartItem {
    id: string | number;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}

export default function CheckoutPage() {
    const { cartItems } = useCart() as {
        cartItems: CartItem[];
    };

    const total = cartItems.reduce(
        (sum: number, item: CartItem) =>
            sum + item.price * item.quantity,
        0
    );

    const router = useRouter();

    const LinkPlaceOrder = () => {
        router.push("/OrderConfirmation");
    };

    return (
        <>
            <Navbar />

            <main className="max-w-4xl mx-auto px-5 py-10">
                <h1 className="text-3xl font-bold mb-8">
                    Checkout
                </h1>

                <div className="flex items-start gap-20">
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full border rounded-lg p-3"
                        />

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full border rounded-lg p-3"
                        />

                        <textarea
                            rows={4}
                            placeholder="Address"
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold mb-4">
                            Order Summary
                        </h2>

                        {cartItems.map((item: CartItem) => (
                            <div
                                key={item.id}
                                className="flex justify-between py-2 border-b"
                            >
                                <span>
                                    {item.name} × {item.quantity}
                                </span>

                                <span>
                                    ৳ {item.price * item.quantity}
                                </span>
                            </div>
                        ))}

                        <div className="flex justify-between mt-5 text-lg font-bold">
                            <span>Total</span>
                            <span>৳ {total}</span>
                        </div>

                        <button
                            onClick={LinkPlaceOrder}
                            className="w-full mt-6 bg-green-950 text-white py-3 rounded-lg"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}
