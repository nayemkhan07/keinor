
import Navbar from "@/components/header";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Category from "@/components/Category";
import NewArrival from "@/components/NewArrival";
import AllProductSection from "@/components/ViewAllProduct";

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <div className="relative w-full h-screen">

                {/* Navbar */}
                <Navbar />

                {/* Hero Image */}
                <Image
                    src="/image/Cover-photo1.jpeg"
                    alt="Home image"
                    fill
                    priority
                    className="object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Hero Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <h1 className="text-white text-6xl font-medium">
                        KEINOR
                    </h1>

                    <p className="text-white mt-4 text-xl font-medium">
                        Timeless Design, Premium Fabric, Unmatched Comfort — Crafted for Your Everyday Elegance.
                        <br />
                        Quality You Can Feel
                    </p>

                    <Link
                        href="/AllProduct"
                        className="text-white border-b border-white mt-6 inline-block transition-transform duration-300 hover:scale-105"
                    >
                        Shop Now
                    </Link>
                </div>

            </div>

            <Category />

            <NewArrival />

            <AllProductSection />

            <Footer />
        </>
    );
}
