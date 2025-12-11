"use client";

import { motion } from "framer-motion";
import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { Award, Shield, Users, Clock } from "lucide-react";
import { Button } from "@nextui-org/react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen">
                {/* Hero View */}
                <div className="relative h-[60vh] flex items-center justify-center">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/car6.jpg"
                            alt="About Hero"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-black/60" />
                    </div>
                    <div className="relative z-10 text-center px-6">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)]"
                        >
                            Driven by <span className="text-primary-500">Excellence</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-200 max-w-2xl mx-auto"
                        >
                            We are redefining the premium car rental experience with a fleet of the world's most desirable vehicles.
                        </motion.p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="container mx-auto px-6 py-20">
                    <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-4xl font-bold font-[family-name:var(--font-outfit)]">
                                Our Story
                            </h2>
                            <p className="text-foreground/70 text-lg leading-relaxed">
                                Founded in 2023, Cool Breeze Cars started with a simple mission: to make luxury mobility accessible, seamless, and unforgettable. We noticed a gap in the market for a service that combined high-end vehicles with white-glove customer support.
                            </p>
                            <p className="text-foreground/70 text-lg leading-relaxed">
                                Today, we host an exclusive collection of over 50 vehicles, ranging from electric supercars to chauffeur-driven limousines, serving clients who demand nothing but the best.
                            </p>
                            <Button
                                as={Link}
                                href="/contact"
                                className="bg-primary-500 text-white font-semibold px-8 py-6 text-lg hover:scale-105 transition-transform"
                            >
                                Get in Touch
                            </Button>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative h-[400px] rounded-3xl overflow-hidden glass-strong border border-white/10"
                        >
                            <Image
                                src="/images/car2.jpg"
                                alt="Our Fleet"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Values Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Award, title: "Premium Quality", desc: "Hand-picked vehicles maintained to perfection." },
                            { icon: Shield, title: "Secure & Safe", desc: "Comprehensive insurance and 24/7 roadside assistance." },
                            { icon: Users, title: "Client First", desc: "Dedicated concierge service for every booking." },
                            { icon: Clock, title: "Flexible Terms", desc: "Hourly, daily, or monthly rentals to suit your needs." }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 rounded-2xl glass hover:glass-strong transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors">
                                    <item.icon className="w-6 h-6 text-primary-500 group-hover:text-white" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-foreground/60 leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
