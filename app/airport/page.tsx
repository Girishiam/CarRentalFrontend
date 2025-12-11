"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@nextui-org/react";
import { Plane, Clock, UserCheck, Map } from "lucide-react";
import Image from "next/image";

export default function AirportPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                {/* Hero */}
                <div className="relative h-[60vh] w-full mb-12">
                    <Image
                        src="/images/car4.jpg"
                        alt="Airport Transfer"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)]">
                            Luxury Airport Transfers
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-8">
                            Start your journey the moment you land. Professional chauffeurs, real-time flight tracking.
                        </p>
                        <Button
                            color="primary"
                            size="lg"
                            className="font-semibold"
                            as="a"
                            href="/booking"
                        >
                            Book Transfer
                        </Button>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                                <UserCheck className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">Meet & Greet</h3>
                            <p className="text-foreground/70">
                                Your chauffeur will be waiting in the arrival hall with a personalized name board, ready to assist with your luggage.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                                <Clock className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">Flight Tracking</h3>
                            <p className="text-foreground/70">
                                We monitor your flight schedule in real-time. Whether early or delayed, we will be there when you arrive.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                                <Plane className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">Priority Access</h3>
                            <p className="text-foreground/70">
                                Enjoy access to exclusive pick-up and drop-off zones for a seamless and swift transition.
                            </p>
                        </div>
                    </div>

                    <div className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-32 bg-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div>
                                <h2 className="text-3xl font-bold text-foreground mb-4 font-[family-name:var(--font-outfit)]">
                                    Serving Major Airports
                                </h2>
                                <ul className="grid grid-cols-2 gap-x-12 gap-y-4 text-foreground/80 font-medium">
                                    <li className="flex items-center gap-2"><Map className="w-4 h-4 text-primary" /> JFK International</li>
                                    <li className="flex items-center gap-2"><Map className="w-4 h-4 text-primary" /> Los Angeles (LAX)</li>
                                    <li className="flex items-center gap-2"><Map className="w-4 h-4 text-primary" /> London Heathrow</li>
                                    <li className="flex items-center gap-2"><Map className="w-4 h-4 text-primary" /> Dubai International</li>
                                </ul>
                            </div>
                            <Button size="lg" variant="bordered" className="border-foreground/30 text-foreground">
                                View All Locations
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
