"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input, Card, CardBody } from "@nextui-org/react";
import { Search, HelpCircle, FileText, CreditCard, User, MessageSquare } from "lucide-react";
import Image from "next/image";

const categories = [
    {
        icon: User,
        title: "Account & Profile",
        description: "Manage settings, password, and preferences."
    },
    {
        icon: FileText,
        title: "Booking & Reservations",
        description: "Change dates, cancel trips, or view history."
    },
    {
        icon: CreditCard,
        title: "Billing & Payments",
        description: "Invoices, payment methods, and refunds."
    },
    {
        icon: HelpCircle,
        title: "Safety & Insurance",
        description: "Coverage details and roadside assistance."
    }
];

export default function HelpPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                {/* Hero */}
                <div className="relative h-[40vh] w-full mb-12">
                    <Image
                        src="/images/car3.jpg"
                        alt="Help Center"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)]">
                            How can we help?
                        </h1>
                        <div className="w-full max-w-lg">
                            <Input
                                placeholder="Search for answers..."
                                startContent={<Search className="text-default-400" />}
                                size="lg"
                                classNames={{
                                    inputWrapper: "bg-white/90 backdrop-blur-md dark:bg-black/60 shadow-xl"
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12">
                    <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Browse by Category</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat, index) => (
                            <Card
                                key={index}
                                isPressable
                                className="bg-default-50 border border-default-200 hover:border-primary/50 transition-all duration-300"
                            >
                                <CardBody className="text-center p-6 flex flex-col items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                                        <cat.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold text-lg text-foreground">{cat.title}</h3>
                                    <p className="text-sm text-foreground/60">{cat.description}</p>
                                </CardBody>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-16 p-8 rounded-3xl glass-strong border border-white/10 text-center">
                        <MessageSquare className="w-10 h-10 text-primary mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-foreground mb-2">Still need help?</h3>
                        <p className="text-foreground/70 mb-4">Our support team is available 24/7.</p>
                        <a href="/contact" className="text-primary font-semibold hover:underline">Contact Support</a>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
