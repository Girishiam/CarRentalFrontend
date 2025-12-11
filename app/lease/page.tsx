"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Card, CardBody } from "@nextui-org/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";

const benefits = [
    "Significant savings compared to daily rates",
    "Maintenance and insurance included",
    "Flexible terms (1-12 months)",
    "Vehicle swap option every 3 months",
    "24/7 dedicated support line",
    "Door-to-door delivery service"
];

export default function LeasePage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                {/* Hero */}
                <div className="relative h-[50vh] w-full mb-12">
                    <Image
                        src="/images/car5.jpg"
                        alt="Long Term Lease"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)]">
                            Long-Term Leasing
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-8">
                            Enjoy the freedom of ownership without the hassle. Flexible plans from 1 to 12 months.
                        </p>
                        <Button
                            color="primary"
                            size="lg"
                            className="font-semibold"
                            endContent={<ArrowRight className="w-5 h-5" />}
                            as="a"
                            href="/contact"
                        >
                            Inquire Now
                        </Button>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-6 font-[family-name:var(--font-outfit)]">
                                Why Choose Our Monthly Subscription?
                            </h2>
                            <p className="text-foreground/70 mb-6 text-lg">
                                Whether you're in town for an extended project, waiting for your new car to arrive, or just love switching up your ride, our long-term lease program offers the ultimate flexibility.
                            </p>
                            <ul className="space-y-4">
                                {benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                                        <span className="text-foreground/80 font-medium">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="glass-strong p-2 rounded-3xl border border-white/10 rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden">
                                <Image
                                    src="/images/car1.jpg"
                                    alt="Luxury Fleet"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
