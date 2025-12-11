"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@nextui-org/react";
import { Building2, Users, CreditCard, ShieldCheck } from "lucide-react";
import Image from "next/image";

const features = [
    {
        icon: Building2,
        title: "Dedicated Account Manager",
        description: "A single point of contact for all your company's transportation needs."
    },
    {
        icon: Users,
        title: "Team Management",
        description: "Easily add employees and manage permissions through our business portal."
    },
    {
        icon: CreditCard,
        title: "Consolidated Billing",
        description: "Simplified monthly invoicing with detailed usage reports."
    },
    {
        icon: ShieldCheck,
        title: "Complete Protection",
        description: "Comprehensive insurance coverage included for all business rentals."
    }
];

export default function CorporatePage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                {/* Hero */}
                <div className="relative h-[50vh] w-full mb-12">
                    <Image
                        src="/images/car3.jpg"
                        alt="Corporate Services"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)]">
                            Corporate Solutions
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-8">
                            Premium mobility for your business. Impress clients and reward employees.
                        </p>
                        <Button
                            color="primary"
                            size="lg"
                            className="font-semibold"
                            as="a"
                            href="/contact?type=corporate"
                        >
                            Open Business Account
                        </Button>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="glass p-6 rounded-2xl border border-white/10 hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-4">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                                <p className="text-foreground/70">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
