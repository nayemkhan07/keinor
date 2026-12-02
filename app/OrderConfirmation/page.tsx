"use client";
import Link from "next/link";
import Navbar from "@/components/header";


export default function OrderSuccessPage() {

    return (
        <>
            <Navbar></Navbar>

            <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#faf7f1] px-5">
                <div className="w-full max-w-[730px]">
                    <div className="rounded-3xl border border-[#e3d5c2] bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-9">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#315b3a] text-4xl font-bold text-white shadow-md">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>

                        </div>

                        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#315b3a]">
                            Keinor
                        </p>
                        <h1 className="mt-2 font-serif text-3xl font-bold text-[#30251e] sm:text-4xl">
                            Your order in confirmed
                        </h1>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#80694e]">
                            Thank you for shopping with keinor.
                            Your order has been received successfully.
                        </p>

                        <Link href="/AllProduct" className="mt-4 inline-block text-sm font-medium text-[#315b3a] hover:underline" >Back to All Product</Link>
                    </div>
                </div>
            </main>
        </>
    );
}