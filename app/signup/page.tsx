"use client";

import ProfessionalNavbar from "@/components/Navbar";
import { Input, Button } from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            router.push("/verify-otp?context=signup");
        }, 1500);
    };

    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen flex items-center justify-center relative px-4 py-32">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car4.jpg"
                        alt="Signup Background"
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
                                Create Account
                            </h1>
                            <p className="text-gray-300">
                                Join Cool Breeze Cars for exclusive premium rentals.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="First Name"
                                    placeholder="John"
                                    variant="bordered"
                                    required
                                    startContent={<User className="text-gray-400 w-4 h-4" />}
                                    classNames={{
                                        inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10",
                                        input: "text-white",
                                        label: "text-gray-300"
                                    }}
                                />
                                <Input
                                    label="Last Name"
                                    placeholder="Doe"
                                    variant="bordered"
                                    required
                                    classNames={{
                                        inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10",
                                        input: "text-white",
                                        label: "text-gray-300"
                                    }}
                                />
                            </div>
                            <Input
                                type="email"
                                label="Email"
                                placeholder="you@example.com"
                                variant="bordered"
                                required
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
                                required
                                startContent={<Lock className="text-gray-400 w-4 h-4" />}
                                classNames={{
                                    inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10",
                                    input: "text-white",
                                    label: "text-gray-300"
                                }}
                            />
                            <Input
                                type="password"
                                label="Confirm Password"
                                placeholder="••••••••"
                                variant="bordered"
                                required
                                startContent={<Lock className="text-gray-400 w-4 h-4" />}
                                classNames={{
                                    inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10",
                                    input: "text-white",
                                    label: "text-gray-300"
                                }}
                            />

                            <Button
                                type="submit"
                                size="lg"
                                isLoading={isLoading}
                                className="w-full bg-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25"
                                endContent={!isLoading && <ArrowRight className="w-4 h-4" />}
                            >
                                Create Account
                            </Button>
                        </form>

                        <div className="mt-8 text-center text-gray-400 text-sm">
                            Already have an account?{" "}
                            <Link href="/login" className="text-white font-medium hover:underline">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
