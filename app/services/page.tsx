"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
    User,
    Plane,
    Sparkles,
    Camera,
    Calendar,
    Bell,
    ArrowRight,
    ShieldCheck,
    CheckCircle2
} from "lucide-react";
import { Button } from "@nextui-org/react";
import Link from "next/link";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const services = [
    {
        icon: User,
        title: "Chauffeur Driven",
        description: "Sit back and relax. Our professional chauffeurs provide a seamless, safe, and sophisticated travel experience.",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        icon: Plane,
        title: "Airport Transfers",
        description: "First-class service before you even fly. Punctual, reliable, and exceptionally comfortable airport commutes.",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20"
    },
    {
        icon: Sparkles,
        title: "Weddings & Events",
        description: "Make a grand entrance. We offer bespoke packages to ensure your special day is picture-perfect.",
        color: "text-pink-500",
        bg: "bg-pink-500/10",
        border: "border-pink-500/20"
    },
    {
        icon: Camera,
        title: "Media & Production",
        description: "The perfect prop for your scene. We supply premium vehicles for film, commercials, and photo shoots.",
        color: "text-orange-500",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20"
    },
    {
        icon: Calendar,
        title: "Long Term Lease",
        description: "Extended luxury. Flexible leasing options for those who want the lifestyle without the commitment of ownership.",
        color: "text-green-500",
        bg: "bg-green-500/10",
        border: "border-green-500/20"
    },
    {
        icon: Bell,
        title: "Concierge Services",
        description: "We handle the details. From itinerary planning to restaurant reservations, we curate your entire journey.",
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20"
    }
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-background selection:bg-primary-500/30">
            <ProfessionalNavbar />

            {/* Header Section */}
            <section className="relative pt-40 pb-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                    >
                        <h1 className="text-4xl md:text-7xl font-bold mb-6 font-[family-name:var(--font-outfit)]">
                            Curated for <span className="text-primary-500">Excellence</span>
                        </h1>
                        <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                            More than just a rental. We offer a suite of premium services designed to elevate your lifestyle and meet your every need.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-12 md:py-24 bg-default-50/50">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ y: -10 }}
                                className={`group p-8 rounded-[2rem] bg-background/50 backdrop-blur-md border ${service.border} hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
                            >
                                <div className={`absolute -right-10 -top-10 w-40 h-40 ${service.bg} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <service.icon className={`w-7 h-7 ${service.color}`} />
                                </div>

                                <h3 className="text-2xl font-bold text-foreground mb-3 font-[family-name:var(--font-outfit)]">
                                    {service.title}
                                </h3>
                                <p className="text-foreground/60 leading-relaxed">
                                    {service.description}
                                </p>

                                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-foreground/40 group-hover:text-primary-500 transition-colors">
                                    <span>Learn More</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Corporate/Business Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="bg-foreground text-background rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-10" />
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />

                        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-bold mb-6 font-[family-name:var(--font-outfit)]">
                                    Corporate Partnership
                                </h2>
                                <p className="text-background/70 text-lg mb-8 leading-relaxed">
                                    Elevate your business processing with our corporate fleet solutions. Priority booking, detailed billing, and a dedicated account manager.
                                </p>
                                <ul className="space-y-4 mb-10">
                                    {["Priority Vehicle Access", "Flexible Corporate Rates", "Dedicated Account Manager", "Monthly Consolidated Billing"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <CheckCircle2 className="w-6 h-6 text-primary-500" />
                                            <span className="font-medium">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    size="lg"
                                    className="bg-primary-500 text-white font-bold px-8 shadow-lg shadow-primary-500/20"
                                    endContent={<ArrowRight className="w-5 h-5" />}
                                    as={Link}
                                    href="/contact"
                                >
                                    Inquire Now
                                </Button>
                            </div>
                            <div className="hidden md:block relative h-[400px] bg-white/5 rounded-3xl border border-white/10 p-8 backdrop-blur-sm">
                                {/* Abstract Card UI Mockup */}
                                <div className="h-full flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="w-16 h-16 rounded-full bg-white/10 animate-pulse" />
                                        <div className="w-24 h-8 rounded-lg bg-green-500/20" />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="w-3/4 h-8 rounded-lg bg-white/10" />
                                        <div className="w-1/2 h-6 rounded-lg bg-white/5" />
                                        <div className="w-full h-32 rounded-xl bg-white/5 mt-8 border border-white/5 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 bg-background relative z-10">
                <div className="container mx-auto px-6 mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-[family-name:var(--font-outfit)]">
                        Seamless Experience
                    </h2>
                    <p className="text-foreground/60 max-w-2xl mx-auto">
                        We've optimized every step to ensure your journey is as effortless as it is exceptional.
                    </p>
                </div>

                <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {[
                        { num: "01", title: "Select Service", desc: "Choose your desired service and vehicle category from our curated collection." },
                        { num: "02", title: "Personalize", desc: "Customize your itinerary, add special requests, and choose your preferred amenities." },
                        { num: "03", title: "Enjoy", desc: "Your vehicle arrives pristine and on time. Simply step in and enjoy the journey." }
                    ].map((step, i) => (
                        <div key={i} className="relative p-8 rounded-3xl border border-default-200 dark:border-white/10 bg-default-50/50 hover:bg-default-100 transition-colors">
                            <span className="text-8xl font-bold text-default-200 dark:text-white/5 absolute -top-4 -right-4 font-[family-name:var(--font-outfit)] select-none">
                                {step.num}
                            </span>
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-foreground/60 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-default-50">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-3xl font-bold mb-10 text-center font-[family-name:var(--font-outfit)]">
                        Service FAQs
                    </h2>
                    <div className="space-y-4">
                        {[
                            { q: "Are chauffeurs available 24/7?", a: "Yes, our chauffeur services are available around the clock. We recommend booking at least 24 hours in advance for specific night-time requests." },
                            { q: "Can I view the vehicle before booking for a wedding?", a: "Absolutely. We encourage private viewings for special events to ensure the vehicle matches your exact vision." },
                            { q: "Do you offer decorations for event cars?", a: "We offer valid packages for ribbons and floral arrangements. Custom decorations can be accommodated upon request." },
                            { q: "Is fuel included in long-term leases?", a: "For short-term rentals, vehicles are provided with a full tank and should be returned full. For long-term leases, maintenance is included, but fuel is the client's responsibility." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-background rounded-2xl p-6 shadow-sm border border-default-100">
                                <h3 className="font-bold text-lg mb-2 text-foreground">{faq.q}</h3>
                                <p className="text-foreground/60 text-sm">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
