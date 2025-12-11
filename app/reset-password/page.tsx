"use client";

import ProfessionalNavbar from "@/components/Navbar";
import { Input, Button } from "@nextui-org/react";
import Image from "next/image";
import { Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function ResetPasswordPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
        }, 1500);
    };

    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen flex items-center justify-center relative px-4">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car3.jpg"
                        alt="Background"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <div className="w-full max-w-md relative z-10">
                    <div className="glass-strong p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
                        {isSuccess ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-2">Password Reset!</h2>
                                <p className="text-gray-300 mb-8">
                                    Your password has been successfully updated. You can now log in with your new credentials.
                                </p>
                                <Button
                                    as={Link}
                                    href="/login"
                                    size="lg"
                                    className="w-full bg-primary-500 text-white font-semibold"
                                >
                                    Back to Login
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="text-center mb-8">
                                    <h1 className="text-3xl font-bold text-white mb-2 font-[family-name:var(--font-outfit)]">
                                        Set New Password
                                    </h1>
                                    <p className="text-gray-300">
                                        Create a strong password for your account.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <Input
                                        type="password"
                                        label="New Password"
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
                                        Reset Password
                                    </Button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </>
    );
}
