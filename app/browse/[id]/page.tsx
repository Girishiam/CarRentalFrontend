"use client";

import { motion } from "framer-motion";
import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Button, Chip } from "@nextui-org/react";
import { ArrowLeft, Star, Users, Gauge, Fuel, CheckCircle, Zap, Timer, ArrowRight } from "lucide-react";
import { cars } from "@/lib/cars";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Car } from "@/lib/cars";

export default function CarDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const [car, setCar] = useState<Car | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            const foundCar = cars.find((c) => c.id === params.id);
            if (foundCar) {
                setCar(foundCar);
            } else {
                router.push("/browse");
            }
            setLoading(false);
        }
    }, [params.id, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!car) return null;

    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pb-20">
                {/* Hero / Image Section */}
                <div className="relative h-[60vh] w-full">
                    <Image
                        src={car.image}
                        alt={car.name}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />

                    <div className="absolute top-32 left-6 z-10">
                        <Button
                            as={Link}
                            href="/browse"
                            variant="light"
                            className="text-white/80 hover:text-white"
                            startContent={<ArrowLeft className="w-5 h-5" />}
                        >
                            Back to Fleet
                        </Button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-20 container mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex flex-wrap items-center gap-4 mb-4">
                                <Chip className="bg-primary-500 text-white font-semibold shadow-lg shadow-primary-500/20">
                                    {car.category}
                                </Chip>
                                <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                    <Star className="w-4 h-4 fill-accent-500 text-accent-500" />
                                    <span className="text-white font-bold">{car.rating}</span>
                                    <span className="text-gray-400 text-xs ml-1">(120+ reviews)</span>
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2 font-[family-name:var(--font-outfit)]">
                                {car.name}
                            </h1>
                        </motion.div>
                    </div>
                </div>

                {/* Content */}
                <div className="container mx-auto px-6 py-12">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Left Column: Details */}
                        <div className="lg:col-span-2 space-y-12">

                            {/* Key Stats Grid */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                            >
                                <div className="glass p-4 rounded-2xl border border-default-200/50 flex flex-col items-center justify-center text-center gap-2">
                                    <Users className="w-6 h-6 text-primary-500" />
                                    <div>
                                        <div className="text-lg font-bold text-foreground">{car.passengers}</div>
                                        <div className="text-xs text-foreground/60">Passengers</div>
                                    </div>
                                </div>
                                <div className="glass p-4 rounded-2xl border border-default-200/50 flex flex-col items-center justify-center text-center gap-2">
                                    <Gauge className="w-6 h-6 text-primary-500" />
                                    <div>
                                        <div className="text-lg font-bold text-foreground">{car.transmission}</div>
                                        <div className="text-xs text-foreground/60">Transmission</div>
                                    </div>
                                </div>
                                <div className="glass p-4 rounded-2xl border border-default-200/50 flex flex-col items-center justify-center text-center gap-2">
                                    <Fuel className="w-6 h-6 text-primary-500" />
                                    <div>
                                        <div className="text-lg font-bold text-foreground">{car.fuelType}</div>
                                        <div className="text-xs text-foreground/60">Fuel Type</div>
                                    </div>
                                </div>
                                <div className="glass p-4 rounded-2xl border border-default-200/50 flex flex-col items-center justify-center text-center gap-2">
                                    <Zap className="w-6 h-6 text-accent-500" />
                                    <div>
                                        <div className="text-lg font-bold text-foreground">{car.topSpeed || "N/A"}</div>
                                        <div className="text-xs text-foreground/60">Top Speed</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Description */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                                <p className="text-foreground/80 text-lg leading-relaxed">
                                    {car.description}
                                    <br /><br />
                                    Experience the pinnacle of automotive engineering with the {car.name}.
                                    Whether you're planning a weekend getaway or need a statement vehicle for a business trip,
                                    this {car.category.toLowerCase()} delivers on all fronts.
                                </p>
                            </motion.div>

                            {/* Features */}
                            {car.features && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <h2 className="text-2xl font-bold text-foreground mb-6">Key Features</h2>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {car.features.map((feature, index) => (
                                            <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-default-100/50 border border-default-200/50">
                                                <CheckCircle2 className="w-5 h-5 text-primary-500" />
                                                <span className="text-foreground/80">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Right Column: Booking Card */}
                        <div className="lg:col-span-1">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="sticky top-32"
                            >
                                <div className="glass-strong p-6 rounded-3xl border border-default-200/50 shadow-2xl">
                                    <div className="flex justify-between items-end mb-6">
                                        <div>
                                            <p className="text-foreground/60 text-sm">Daily Rate</p>
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-4xl font-bold text-foreground">${car.price}</span>
                                                <span className="text-foreground/60">/day</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="bg-success-500/20 text-success-600 text-xs px-2 py-1 rounded-md font-medium inline-block mb-1">
                                                Available Now
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-sm py-2 border-b border-default-200/50">
                                            <span className="text-foreground/60">Mileage Limit</span>
                                            <span className="text-foreground font-medium">150 miles/day</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-2 border-b border-default-200/50">
                                            <span className="text-foreground/60">Insurance</span>
                                            <span className="text-foreground font-medium">Included</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-2 border-b border-default-200/50">
                                            <span className="text-foreground/60">Deposit</span>
                                            <span className="text-foreground font-medium">$500 (Refundable)</span>
                                        </div>
                                    </div>

                                    <Button
                                        as={Link}
                                        href="/booking"
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold text-lg py-8 shadow-xl shadow-primary-500/25 mb-4 glow-primary"
                                        endContent={<ArrowRight className="w-5 h-5" />}
                                    >
                                        Book This Car
                                    </Button>

                                    <p className="text-center text-xs text-foreground/50">
                                        Free cancellation up to 48 hours before pickup.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

// Helper icon component
function CheckCircle2({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    )
}
