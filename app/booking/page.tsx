"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import Image from "next/image";

export default function BookingPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen relative pt-32 pb-20 px-6 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car3.jpg"
                        alt="Booking Background"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <div className="container mx-auto relative z-10">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-[family-name:var(--font-outfit)]">
                            Confirm Your <span className="text-primary-500">Journey</span>
                        </h1>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Secure your premium vehicle today. Fill out the details below to get started.
                        </p>
                    </div>

                    <BookingForm />
                </div>
            </main>
            <Footer />
        </>
    );
}
