import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Navbar from "@/components/header";

export default function Contact() {
    return (
        <>
            <Navbar></Navbar>

            <section className="bg-white px-6 py-20">
                <div className="mx-auto max-w-3xl">

                    <div className="text-center">
                        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-green-950">
                            Get In Touch
                        </p>

                        <h1 className="text-4xl font-medium leading-tight text-stone-900">
                            We'd Love to
                            <span className="block text-green-950">
                                Hear From You
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-stone-600 md:text-base">
                            Have a question about our collection, an order, or
                            just want to say hello? Send us a message and we'll
                            get back to you as soon as we can.
                        </p>
                    </div>

                    <form className="mt-14 space-y-6">

                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm text-stone-700">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    className="w-full border border-stone-300 bg-transparent px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-green-950 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-stone-700">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    className="w-full border border-stone-300 bg-transparent px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-green-950 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm text-stone-700">
                                Message
                            </label>
                            <textarea
                                rows={6}
                                placeholder="Tell us how we can help"
                                className="w-full border border-stone-300 bg-transparent px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-green-950 focus:outline-none"
                            />
                        </div>

                        <div className="text-center">
                            <Button>
                                Send Message
                            </Button>
                        </div>

                    </form>

                    <div className="mt-16 grid gap-8 border-t border-stone-300 pt-12 text-center md:grid-cols-3">
                        <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-green-950">
                                Email
                            </p>
                            <p className="mt-2 text-sm text-stone-600">
                                hello@nooronpanjabi.com
                            </p>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-green-950">
                                Phone
                            </p>
                            <p className="mt-2 text-sm text-stone-600">
                                +880 1XXX-XXXXXX
                            </p>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-green-950">
                                Studio
                            </p>
                            <p className="mt-2 text-sm text-stone-600">
                                Dhaka, Bangladesh
                            </p>
                        </div>
                    </div>

                </div>
            </section>


            <Footer></Footer>
        </>
    )
}