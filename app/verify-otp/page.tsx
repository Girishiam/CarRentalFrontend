"use client";

import ProfessionalNavbar from "@/components/Navbar";
import { Input, Button } from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function VerifyOtpContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const context = searchParams.get("context");
    const [isLoading, setIsLoading] = useState(false);
    const [otp, setOtp] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate Verification
        setTimeout(() => {
            setIsLoading(false);
            if (context === "forgot-password") {
                router.push("/reset-password");
            } else {
                router.push("/dashboard"); // Or success page for signup
            }
        }, 1500);
    };

    return (
        <div className="w-full max-w-md relative z-10">
            <div className="glass-strong p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
                        Verify Account
                    </h1>
                    <p className="text-gray-300 text-sm">
                        Enter the 6-digit code sent to your email.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex justify-center">
                        <Input
                            type="text"
                            maxLength={6}
                            placeholder="000000"
                            value={otp}
                            onChange={(e) => {
                                const val = e.target.value.replace(/[^0-9]/g, '');
                                setOtp(val);
                            }}
                            classNames={{
                                inputWrapper: "border-white/20 bg-white/5 hover:bg-white/10 w-48 mx-auto h-16",
                                input: "text-white text-3xl font-bold text-center tracking-[0.5em]",
                            }}
                            variant="bordered"
                            autoComplete="one-time-code"
                        />
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        isLoading={isLoading}
                        isDisabled={otp.length !== 6}
                        className="w-full bg-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25"
                        endContent={!isLoading && <ArrowRight className="w-4 h-4" />}
                    >
                        Verify Code
                    </Button>

                    <div className="text-center">
                        <button
                            type="button"
                            className="text-sm text-primary-400 hover:text-primary-300 flex items-center justify-center gap-2 mx-auto transition-colors"
                        >
                            <RotateCcw className="w-3 h-3" />
                            Resend Code
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function VerifyOtpPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen flex items-center justify-center relative px-4">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car6.jpg"
                        alt="Background"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <Suspense fallback={<div className="text-white">Loading...</div>}>
                    <VerifyOtpContent />
                </Suspense>
            </main>
        </>
    );
}
