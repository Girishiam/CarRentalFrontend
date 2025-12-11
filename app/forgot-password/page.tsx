"use client";

import ProfessionalNavbar from "@/components/Navbar";
import { Input, Button } from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            // Redirect to OTP page with context
            router.push("/verify-otp?context=forgot-password");
        }, 1500);
    };

    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen flex items-center justify-center relative px-4">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car8.jpg"
                        alt="Background"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="glass-strong p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
                        <div className="mb-6">
                            <Link
                                href="/login"
                                className="inline-flex items-center text-sm text-gray-400 hover:text-white transition-colors mb-4"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Login
                            </Link>
                            <h1 className="text-3xl font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
                                Forgot Password?
                            </h1>
                            <p className="text-gray-300 text-sm">
                                Enter your email address and we'll send you a One-Time Password (OTP) to reset your account.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                type="email"
                                label="Email Address"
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

                            <Button
                                type="submit"
                                size="lg"
                                isLoading={isLoading}
                                className="w-full bg-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25"
                                endContent={!isLoading && <ArrowRight className="w-4 h-4" />}
                            >
                                Send OTP
                            </Button>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}
