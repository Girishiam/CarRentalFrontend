"use client";

import { motion } from "framer-motion";
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const footerLinks = {
    company: [
        { label: "About Us", href: "/about" },
        { label: "Our Fleet", href: "/browse" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blog" },
    ],
    support: [
        { label: "Help Center", href: "/help" },
        { label: "Contact Us", href: "/contact" },
        { label: "FAQs", href: "/faq" },
        { label: "Terms of Service", href: "/terms" },
    ],
    services: [
        { label: "Car Rental", href: "/browse" },
        { label: "Long-term Lease", href: "/lease" },
        { label: "Corporate", href: "/corporate" },
        { label: "Airport Transfer", href: "/airport" },
    ],
};

const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
    return (
        <footer className="glass-strong border-t border-white/10 mt-20">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center glow-primary group-hover:scale-110 transition-smooth">
                                <Car className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold font-[family-name:var(--font-outfit)] gradient-text">
                                Cool Breeze Cars
                            </span>
                        </Link>
                        <p className="text-foreground/70 mb-6 max-w-sm">
                            Experience premium car rental services with our extensive fleet of luxury and performance vehicles.
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-foreground/70">
                                <Mail className="w-5 h-5" />
                                <span>info@coolbreezecars.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-foreground/70">
                                <Phone className="w-5 h-5" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3 text-foreground/70">
                                <MapPin className="w-5 h-5" />
                                <span>123 Luxury Lane, City, State 12345</span>
                            </div>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4 font-[family-name:var(--font-outfit)]">
                            Company
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-foreground/70 hover:text-foreground transition-smooth"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4 font-[family-name:var(--font-outfit)]">
                            Support
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-foreground/70 hover:text-foreground transition-smooth"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4 font-[family-name:var(--font-outfit)]">
                            Services
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.services.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-foreground/70 hover:text-foreground transition-smooth"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-foreground/60 text-sm">
                        © {new Date().getFullYear()} Cool Breeze Cars. All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex gap-4">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:glass-strong transition-smooth"
                                aria-label={social.label}
                            >
                                <social.icon className="w-5 h-5" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
