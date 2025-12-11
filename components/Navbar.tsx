"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, User, LogOut, LayoutDashboard, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@nextui-org/react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/browse", label: "Our Fleet" },
    { href: "/services", label: "Services" },
    { href: "/booking", label: "Book Now" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function ProfessionalNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false); // TODO: Connect to auth
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();
    const { scrollY } = useScroll();

    // Handle scroll behavior - only check for scrolled state to change transparency
    // const [hidden, setHidden] = useState(false); // Removed hide logic
    useMotionValueEvent(scrollY, "change", (latest) => {
        // Removed hide on scroll down logic
        setIsScrolled(latest > 20);
    });

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Trap focus in mobile menu when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    // Close user menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (!target.closest(".user-menu-container")) {
                setIsUserMenuOpen(false);
            }
        };

        if (isUserMenuOpen) {
            document.addEventListener("click", handleClickOutside);
        }

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [isUserMenuOpen]);

    const isActiveLink = (href: string) => {
        return pathname === href;
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 navbar-height transition-all duration-300 ${isScrolled ? "glass-strong shadow-lg" : "glass"
                    } translate-y-0`}
                role="navigation"
                aria-label="Main Navigation"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                    <div className="flex items-center justify-between h-full">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="flex items-center gap-3 group focus-visible:outline-primary"
                            aria-label="Cool Breeze Cars Home"
                        >
                            <div className="relative w-12 h-12 sm:w-14 sm:h-14 transition-transform group-hover:scale-110 duration-300">
                                <Image
                                    src="/logo/logo.png"
                                    alt="Cool Breeze Cars Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="text-xl font-bold font-[family-name:var(--font-poppins)] text-foreground">
                                    Cool Breeze Cars
                                </h1>
                                <p className="text-xs text-muted">Premium Rentals</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <ul className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`relative text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-primary ${isActiveLink(link.href)
                                            ? "text-primary"
                                            : "text-foreground/80"
                                            }`}
                                        aria-current={isActiveLink(link.href) ? "page" : undefined}
                                    >
                                        {link.label}
                                        {isActiveLink(link.href) && (
                                            <motion.div
                                                layoutId="activeLink"
                                                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Right Section - Theme Toggle & Auth */}
                        <div className="flex items-center gap-4">
                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg glass hover:glass-strong transition-all duration-300 focus-visible:outline-primary"
                                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                            >
                                <AnimatePresence mode="wait">
                                    {theme === "light" ? (
                                        <motion.div
                                            key="moon"
                                            initial={{ rotate: -90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: 90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Moon className="w-5 h-5 text-foreground" />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="sun"
                                            initial={{ rotate: 90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: -90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Sun className="w-5 h-5 text-foreground" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>

                            {/* Authentication Section */}
                            {isAuthenticated ? (
                                // Authenticated User Menu
                                <div className="hidden lg:block user-menu-container relative">
                                    <button
                                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                        className="flex items-center gap-2 p-2 pr-3 rounded-lg glass hover:glass-strong transition-all duration-300 focus-visible:outline-primary"
                                        aria-label="User menu"
                                        aria-expanded={isUserMenuOpen}
                                        aria-haspopup="true"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                                            J
                                        </div>
                                        <span className="text-sm font-medium text-foreground">John</span>
                                    </button>

                                    {/* User Dropdown */}
                                    <AnimatePresence>
                                        {isUserMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute right-0 mt-2 w-56 glass-strong rounded-xl overflow-hidden shadow-xl"
                                                role="menu"
                                            >
                                                <Link
                                                    href="/dashboard"
                                                    className="flex items-center gap-3 px-4 py-3 hover:bg-primary/10 transition-colors"
                                                    role="menuitem"
                                                >
                                                    <LayoutDashboard className="w-4 h-4" />
                                                    <span className="text-sm">My Dashboard</span>
                                                </Link>
                                                <Link
                                                    href="/bookings"
                                                    className="flex items-center gap-3 px-4 py-3 hover:bg-primary/10 transition-colors"
                                                    role="menuitem"
                                                >
                                                    <Calendar className="w-4 h-4" />
                                                    <span className="text-sm">My Bookings</span>
                                                </Link>
                                                <button
                                                    onClick={() => setIsAuthenticated(false)}
                                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 text-red-500 transition-colors"
                                                    role="menuitem"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    <span className="text-sm">Log Out</span>
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                // Guest - Login/Sign Up
                                <div className="hidden lg:flex items-center gap-3">
                                    <Button
                                        as={Link}
                                        href="/login"
                                        variant="light"
                                        className="text-foreground font-medium"
                                    >
                                        Login
                                    </Button>
                                    <Button
                                        as={Link}
                                        href="/signup"
                                        className="bg-gradient-to-r from-primary to-accent text-black font-semibold glow-primary hover:scale-105 transition-transform"
                                    >
                                        Sign Up
                                    </Button>
                                </div>
                            )}

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="lg:hidden p-2 rounded-lg glass hover:glass-strong transition-all duration-300 focus-visible:outline-primary"
                                aria-label="Toggle navigation menu"
                                aria-expanded={isOpen}
                                aria-controls="mobile-menu"
                            >
                                {isOpen ? (
                                    <X className="w-6 h-6 text-foreground" />
                                ) : (
                                    <Menu className="w-6 h-6 text-foreground" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            id="mobile-menu"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden glass-strong border-t border-white/10"
                        >
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                                <ul className="space-y-4">
                                    {navLinks.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className={`block py-2 text-base font-medium transition-colors ${isActiveLink(link.href)
                                                    ? "text-primary"
                                                    : "text-foreground/80 hover:text-primary"
                                                    }`}
                                                aria-current={isActiveLink(link.href) ? "page" : undefined}
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                {/* Mobile Auth Buttons */}
                                <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                                    {isAuthenticated ? (
                                        <>
                                            <Link
                                                href="/dashboard"
                                                className="flex items-center gap-3 py-3 text-foreground/80 hover:text-primary transition-colors"
                                            >
                                                <LayoutDashboard className="w-5 h-5" />
                                                <span>My Dashboard</span>
                                            </Link>
                                            <Link
                                                href="/bookings"
                                                className="flex items-center gap-3 py-3 text-foreground/80 hover:text-primary transition-colors"
                                            >
                                                <Calendar className="w-5 h-5" />
                                                <span>My Bookings</span>
                                            </Link>
                                            <button
                                                onClick={() => setIsAuthenticated(false)}
                                                className="flex items-center gap-3 py-3 text-red-500 hover:text-red-600 transition-colors"
                                            >
                                                <LogOut className="w-5 h-5" />
                                                <span>Log Out</span>
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Button
                                                as={Link}
                                                href="/login"
                                                variant="bordered"
                                                className="w-full border-foreground/20 text-foreground"
                                            >
                                                Login
                                            </Button>
                                            <Button
                                                as={Link}
                                                href="/signup"
                                                className="w-full bg-gradient-to-r from-primary to-accent text-black font-semibold"
                                            >
                                                Sign Up
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Spacer to prevent content jump */}
            <div className="navbar-height" aria-hidden="true" />
        </>
    );
}
