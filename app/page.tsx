import Navbar from "@/components/header";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer"
import Category from "@/components/Category"
import NewArrival from "@/components/NewArrival";
import AllProductSection from "@/components/ViewAllProduct";

export default function Home() {
    return (
        <>
            <Navbar></Navbar>

            <div className="relative w-full h-screen">
                <Image
                    src="/image/Cover-photo1.jpeg"
                    alt="Home image"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 top-0 left-0"></div>
            </div>
            <div className="absolute inset-0 top-6/12 text-center">
                <h1 className="text-white text-6xl font-medium">KEINOR</h1>
                <p className="text-white mt-4 text-xl font-medium">Timeless Design, Premium Fabric, Unmatched Comfort — Crafted for Your Everyday Elegance. <br /> Quality You Can Feel</p>
                <Link href="/AllProduct" className="text-white border-b border-white mt-6 inline-block transition-transform duration-300 hover:scale-105">
                    Shop Now
                </Link>
            </div>

            <Category></Category>


            <NewArrival />

            <AllProductSection />

            <Footer></Footer>
        </>
    );
}
