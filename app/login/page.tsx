"use client";

import ProfessionalNavbar from "@/components/Navbar";
import { Input, Button, Checkbox } from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen flex items-center justify-center relative px-4">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car7.jpg"
                        alt="Login Background"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="glass-strong p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
                                Welcome Back
                            </h1>
                            <p className="text-gray-300">
                                Sign in to manage your bookings and account.
                            </p>
                        </div>

                        <form className="space-y-6">
                            <Input
                                type="email"
                                label="Email"
                                placeholder="you@example.com"
                                variant="bordered"
                                startContent={<Mail className="text-gray-400 w-4 h-4" />}
                                classNames={{
                                    inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10",
                                    input: "text-white",
                                    label: "text-gray-300"
                                }}
                            />
                            <Input
                                type="password"
                                label="Password"
                                placeholder="••••••••"
                                variant="bordered"
                                startContent={<Lock className="text-gray-400 w-4 h-4" />}
                                classNames={{
                                    inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10",
                                    input: "text-white",
                                    label: "text-gray-300"
                                }}
                            />

                            <div className="flex items-center justify-between text-sm">
                                <Checkbox classNames={{ label: "text-gray-300" }}>Remember me</Checkbox>
                                <Link href="/forgot-password" className="text-primary-400 hover:text-primary-300 transition-colors">
                                    Forgot Password?
                                </Link>
                            </div>

                            <Button
                                size="lg"
                                className="w-full bg-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25"
                                endContent={<ArrowRight className="w-4 h-4" />}
                            >
                                Sign In
                            </Button>
                        </form>

                        <div className="mt-8 text-center text-gray-400 text-sm">
                            Don't have an account?{" "}
                            <Link href="/signup" className="text-white font-medium hover:underline">
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
