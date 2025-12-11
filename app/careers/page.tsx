"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@nextui-org/react";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import Image from "next/image";

const jobs = [
    {
        title: "Senior Fleet Manager",
        department: "Operations",
        location: "New York, NY",
        type: "Full-time",
        description: "We are looking for an experienced Fleet Manager to oversee our luxury vehicle operations."
    },
    {
        title: "Customer Success Specialist",
        department: "Support",
        location: "Remote / Hybrid",
        type: "Full-time",
        description: "Join our dedicated support team to provide premium service to our exclusive clients."
    },
    {
        title: "Automotive Technician",
        department: "Maintenance",
        location: "Los Angeles, CA",
        type: "Full-time",
        description: "Expert technician needed to maintain our high-end fleet of sports cars and SUVs."
    }
];

export default function CareersPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                {/* Hero */}
                <div className="relative h-[40vh] w-full mb-12">
                    <Image
                        src="/images/car1.jpg"
                        alt="Careers at Cool Breeze"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-[family-name:var(--font-outfit)]">
                            Join Our Team
                        </h1>
                        <p className="text-xl text-white/90 max-w-2xl">
                            Build the future of premium mobility with us.
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12">
                    <div className="grid gap-6">
                        {jobs.map((job, index) => (
                            <div
                                key={index}
                                className="glass p-6 md:p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-300 group"
                            >
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-outfit)]">
                                                {job.title}
                                            </h2>
                                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                                                {job.department}
                                            </span>
                                        </div>
                                        <p className="text-foreground/70 mb-4 max-w-2xl">
                                            {job.description}
                                        </p>
                                        <div className="flex flex-wrap gap-4 text-sm text-foreground/60">
                                            <div className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                <span>{job.location}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                <span>{job.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        className="bg-primary hover:bg-primary-600 text-white font-medium"
                                        endContent={<ArrowRight className="w-4 h-4" />}
                                    >
                                        Apply Now
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <h3 className="text-2xl font-bold text-foreground mb-4">Don't see your role?</h3>
                        <p className="text-foreground/70 mb-8">
                            We are always looking for talent. Send your resume to careers@coolbreezecars.com
                        </p>
                        <Button variant="bordered" className="border-foreground/20 text-foreground">
                            Contact HR Team
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
