"use client";

import { motion } from "framer-motion";
import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input, Textarea, Button } from "@nextui-org/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-background to-background/50 relative">
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                    <Image
                        src="/images/car2.jpg"
                        alt="Background"
                        fill
                        className="object-cover mask-gradient-left"
                    />
                </div>

                <div className="container mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold mb-4 font-[family-name:var(--font-outfit)]">
                            Get in <span className="gradient-text">Touch</span>
                        </h1>
                        <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
                            Have a question or need a custom quote? Our team is ready to assist you.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div className="glass-strong p-8 rounded-3xl border border-white/10">
                                <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-outfit)]">
                                    Contact Information
                                </h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                                            <Phone className="w-5 h-5 text-primary-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-lg">Phone</h4>
                                            <p className="text-foreground/70">+1 (555) 123-4567</p>
                                            <p className="text-foreground/70 text-sm">Mon-Fri, 9am - 6pm EST</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                                            <Mail className="w-5 h-5 text-primary-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-lg">Email</h4>
                                            <p className="text-foreground/70">support@coolbreezecars.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                                            <MapPin className="w-5 h-5 text-primary-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-lg">Headquarters</h4>
                                            <p className="text-foreground/70">123 Luxury Lane, Beverly Hills, CA 90210</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Integration */}
                            <div className="h-64 rounded-3xl overflow-hidden glass border border-white/10 relative shadow-lg">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52862.06786439031!2d-118.44186411425674!3d34.08255956041684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1709825631256!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: "grayscale(100%) invert(90%)" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="opacity-80 hover:opacity-100 transition-opacity duration-500"
                                />
                            </div>
                        </motion.div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-strong p-8 md:p-10 rounded-3xl border border-white/10"
                        >
                            <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-outfit)]">
                                Send us a Message
                            </h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="First Name"
                                        placeholder="John"
                                        variant="bordered"
                                        classNames={{ inputWrapper: "border-white/20" }}
                                    />
                                    <Input
                                        label="Last Name"
                                        placeholder="Doe"
                                        variant="bordered"
                                        classNames={{ inputWrapper: "border-white/20" }}
                                    />
                                </div>
                                <Input
                                    label="Email"
                                    placeholder="john@example.com"
                                    type="email"
                                    variant="bordered"
                                    classNames={{ inputWrapper: "border-white/20" }}
                                />
                                <Input
                                    label="Subject"
                                    placeholder="Rental Inquiry"
                                    variant="bordered"
                                    classNames={{ inputWrapper: "border-white/20" }}
                                />
                                <Textarea
                                    label="Message"
                                    placeholder="How can we help you?"
                                    minRows={4}
                                    variant="bordered"
                                    classNames={{ inputWrapper: "border-white/20" }}
                                />
                                <Button
                                    size="lg"
                                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold text-lg py-6 glow-primary"
                                    endContent={<Send className="w-4 h-4" />}
                                >
                                    Send Message
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
