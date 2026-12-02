import Navbar from "@/components/header";
import Button from "@/components/Button";
import Image from "next/image";
import Footer from "@/components/Footer";

export default function About() {
    const features = [
        {
            title: "Premium Fabrics",
            description: "Only the finest materials for comfort and quality.",
        },
        {
            title: "Skilled Craftsmanship",
            description: "Every piece is made with care and precision.",
        },
        {
            title: "Timeless Designs",
            description: "Classic styles designed for today's generation.",
        },
        {
            title: "For Every Generation",
            description: "Tradition that connects us through style.",
        },
    ];

    return (
        <>
            <Navbar />

            <section className="bg-white px-6 py-24 text-center">
                <div className="mx-auto max-w-3xl">

                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-green-950">
                        About KEINOR
                    </p>

                    <h1 className="text-4xl font-medium text-stone-900 md:text-5xl">
                        Tradition in Every Stitch
                    </h1>

                    <p className="mx-auto mt-6 text-sm leading-8 text-stone-600 md:text-base">
                        At KEINOR, we create our own fabrics, design every piece
                        ourselves, and craft each Panjabi by hand. Every stitch
                        reflects our dedication to authentic craftsmanship,
                        timeless design, and quality made with pride.
                    </p>

                </div>
            </section>


            <section className="bg-[#F5F1E8] px-6 py-20">
                <div className="mx-auto max-w-6xl">

                    <div className="grid items-center gap-12 md:grid-cols-2">

                        <div>
                            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-green-950">
                                Our Philosophy
                            </p>

                            <h2 className="text-4xl font-medium leading-tight text-stone-900">
                                Tradition Meets
                                <span className="block text-green-950">
                                    Modern Elegance
                                </span>
                            </h2>
                        </div>

                        <div>
                            <p className="text-sm leading-8 text-stone-600 md:text-base">
                                We believe that tradition never goes out of style.
                                At KEINOR, we blend the timeless beauty of traditional
                                craftsmanship with modern design to create Panjabis
                                that feel both classic and contemporary.
                            </p>

                            <p className="mt-5 text-sm leading-8 text-stone-600 md:text-base">
                                Every piece is thoughtfully designed and carefully
                                crafted with attention to detail, comfort, and quality.
                                From special occasions to everyday moments, our
                                Panjabis are made to reflect individuality and heritage.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            <section className="bg-white px-6 py-20">
                <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

                    <div className="relative h-[480px] w-full max-w-[520px]">
                        <Image
                            src="/image/about-image-2.webp"
                            alt="About us section image"
                            width={320}
                            height={400}
                            className="absolute left-0 top-0 h-[380px] w-[260px] object-cover shadow-lg"
                        />

                        <Image
                            src="/image/craftmanship.png"
                            alt="About us section image"
                            width={220}
                            height={220}
                            className="absolute right-0 top-16 z-10 h-[220px] w-[220px] object-cover shadow-lg"
                        />

                        <Image
                            src="/image/about-3.jpeg"
                            alt="About us section image"
                            width={260}
                            height={200}
                            className="absolute bottom-0 left-10 h-[200px] w-[260px] object-cover shadow-lg"
                        />
                    </div>

                    <div>
                        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-green-950">
                            Our Craft
                        </p>

                        <h2 className="text-4xl font-medium leading-tight text-stone-900">
                            Made by Hand.
                            <span className="block text-green-950">
                                Made with Meaning.
                            </span>
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-stone-600 md:text-base">
                            Every KEINOR Panjabi begins with an idea and is brought
                            to life by skilled hands. From choosing the fabric to
                            completing the smallest detail, we take pride in every
                            step of the process.
                        </p>

                        <p className="mt-5 text-sm leading-8 text-stone-600 md:text-base">
                            Our goal is simple — preserve the beauty of our heritage
                            while creating clothing that feels natural and timeless
                            in the modern world.
                        </p>

                        <div className="mt-8">
                            <Button>
                                Explore Our Collection
                            </Button>
                        </div>
                    </div>

                </div>
            </section>


            <section className="bg-[#F5F1E8] px-6 py-20">
                <div className="mx-auto max-w-6xl">

                    <div className="mb-12 text-center">

                        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-green-950">
                            What Defines Us
                        </p>

                        <h2 className="text-4xl font-medium text-stone-900">
                            The KEINOR Values
                        </h2>

                    </div>


                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="border border-stone-200 p-7 text-center transition duration-300 hover:border-green-950 hover:bg-[#F5F1E8]"
                            >

                                <span className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-green-950 text-sm text-white">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <h3 className="text-lg font-medium text-stone-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-stone-500">
                                    {feature.description}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            <Footer />
        </>
    );
}
