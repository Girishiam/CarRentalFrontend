"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Car, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@nextui-org/react";
import Image from "next/image";
import { useState, useEffect } from "react";

const heroImages = [
    "/images/car1.jpg",
    "/images/car2.jpg",
    "/images/car3.jpg",
    "/images/car8.jpg"
];

export default function HeroSection() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
            {/* Background Image Carousel */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentImage}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={heroImages[currentImage]}
                            alt="Hero Background"
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10" />
            </div>

            {/* Hero Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20 w-full mt-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div className="text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-block px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-6">
                                <span className="text-white text-sm font-medium tracking-wider uppercase">
                                    Premium Experience
                                </span>
                            </div>

                            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 font-[family-name:var(--font-poppins)] leading-tight text-white drop-shadow-lg">
                                Drive Your <span className="text-primary-500">Dream</span>
                            </h1>

                            <p className="text-xl text-gray-200 mb-8 font-light max-w-lg leading-relaxed drop-shadow-md">
                                Experience the thrill of the open road with our exclusive fleet of luxury and sports cars. Unmatched comfort, performance, and style.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Button
                                    size="lg"
                                    className="bg-primary-500 text-white font-semibold px-8 py-6 text-lg hover:scale-105 transition-transform shadow-lg shadow-primary-500/20"
                                    endContent={<ArrowRight className="w-5 h-5" />}
                                >
                                    Book Now
                                </Button>
                                <Button
                                    size="lg"
                                    variant="bordered"
                                    className="border-2 border-white/30 text-white font-semibold px-8 py-6 text-lg hover:bg-white/10"
                                >
                                    Explore Fleet
                                </Button>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-8">
                                <div>
                                    <h3 className="text-3xl font-bold text-white mb-1">50+</h3>
                                    <p className="text-gray-400 text-sm">Premium Cars</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-white mb-1">24/7</h3>
                                    <p className="text-gray-400 text-sm">Support</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-white mb-1">15k+</h3>
                                    <p className="text-gray-400 text-sm">Happy Clients</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Booking Widget */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:ml-auto w-full max-w-md"
                    >
                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">
                            <h3 className="text-2xl font-bold text-white mb-6 font-[family-name:var(--font-poppins)]">
                                Quick Booking
                            </h3>

                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-300 ml-1">Pick-up Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Enter city or airport"
                                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm text-gray-300 ml-1">Pick-up Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                                            <input
                                                type="date"
                                                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-2 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm text-gray-300 ml-1">Return Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                                            <input
                                                type="date"
                                                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-2 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <Button
                                        className="w-full bg-primary-500 text-white font-bold py-7 text-lg shadow-lg shadow-primary-500/25"
                                    >
                                        Find Your Car
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
