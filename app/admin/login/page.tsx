"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input, Button } from "@nextui-org/react";
import { Mail, Lock, ArrowRight, ChevronLeft, Shield, Eye, EyeOff, KeyRound } from "lucide-react";
import { useRouter } from "next/navigation";

type AuthStep = 'login' | 'forgot' | 'otp' | 'reset' | 'success';

export default function AdminLoginPage() {
    const router = useRouter();
    const [step, setStep] = useState<AuthStep>('login');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Simulate API call - Accept any credentials (no backend)
        setTimeout(() => {
            router.push("/admin/dashboard");
        }, 1500);
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        setTimeout(() => {
            setIsLoading(false);
            setStep('otp');
        }, 1500);
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Accept any OTP (no backend)
        setTimeout(() => {
            setIsLoading(false);
            setStep('reset');
        }, 1500);
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        setTimeout(() => {
            setIsLoading(false);
            setStep('success');
            setTimeout(() => {
                setStep('login');
            }, 2000);
        }, 1500);
    };

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 300 : -300,
            opacity: 0
        })
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden bg-gradient-to-br from-background via-background to-primary-950/20">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Auth Card */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="glass-strong rounded-3xl p-8 border border-white/10 shadow-2xl">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-primary/30">
                            <Shield className="w-8 h-8 text-white" />
                        </div>
                    </div>

                    <AnimatePresence mode="wait" custom={1}>
                        {/* Login Form */}
                        {step === 'login' && (
                            <motion.div
                                key="login"
                                custom={1}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                                <h1 className="text-3xl font-bold text-center mb-2 font-[family-name:var(--font-outfit)]">
                                    Admin <span className="text-primary-500">Portal</span>
                                </h1>
                                <p className="text-center text-foreground/60 mb-8">Sign in to access your dashboard</p>

                                <form onSubmit={handleLogin} className="space-y-4">
                                    <Input
                                        type="email"
                                        label="Email Address"
                                        placeholder="admin@coolbreeze.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        startContent={<Mail className="w-4 h-4 text-foreground/50" />}
                                        classNames={{
                                            inputWrapper: "bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10",
                                        }}
                                        required
                                    />

                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        label="Password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        startContent={<Lock className="w-4 h-4 text-foreground/50" />}
                                        endContent={
                                            <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                                {showPassword ? <EyeOff className="w-4 h-4 text-foreground/50" /> : <Eye className="w-4 h-4 text-foreground/50" />}
                                            </button>
                                        }
                                        classNames={{
                                            inputWrapper: "bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10",
                                        }}
                                        required
                                    />

                                    {error && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-danger text-sm"
                                        >
                                            {error}
                                        </motion.p>
                                    )}

                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-primary-500 to-indigo-600 text-white font-semibold"
                                        size="lg"
                                        endContent={!isLoading && <ArrowRight className="w-4 h-4" />}
                                        isLoading={isLoading}
                                    >
                                        {isLoading ? "Signing in..." : "Sign In"}
                                    </Button>

                                    <button
                                        type="button"
                                        onClick={() => setStep('forgot')}
                                        className="w-full text-center text-sm text-primary-500 hover:text-primary-400 transition-colors"
                                    >
                                        Forgot Password?
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {/* Forgot Password */}
                        {step === 'forgot' && (
                            <motion.div
                                key="forgot"
                                custom={1}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                                <button
                                    onClick={() => setStep('login')}
                                    className="flex items-center gap-2 text-foreground/60 hover:text-foreground mb-6 transition-colors"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Back to Login
                                </button>

                                <h1 className="text-2xl font-bold mb-2 font-[family-name:var(--font-outfit)]">
                                    Forgot Password?
                                </h1>
                                <p className="text-foreground/60 mb-8">Enter your email to receive a verification code</p>

                                <form onSubmit={handleForgotPassword} className="space-y-4">
                                    <Input
                                        type="email"
                                        label="Email Address"
                                        placeholder="admin@coolbreeze.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        startContent={<Mail className="w-4 h-4 text-foreground/50" />}
                                        classNames={{
                                            inputWrapper: "bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10",
                                        }}
                                        required
                                    />

                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-primary-500 to-indigo-600 text-white font-semibold"
                                        size="lg"
                                        isLoading={isLoading}
                                    >
                                        {isLoading ? "Sending..." : "Send Verification Code"}
                                    </Button>
                                </form>
                            </motion.div>
                        )}

                        {/* OTP Verification */}
                        {step === 'otp' && (
                            <motion.div
                                key="otp"
                                custom={1}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                                <button
                                    onClick={() => setStep('forgot')}
                                    className="flex items-center gap-2 text-foreground/60 hover:text-foreground mb-6 transition-colors"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Back
                                </button>

                                <h1 className="text-2xl font-bold mb-2 font-[family-name:var(--font-outfit)]">
                                    Verify OTP
                                </h1>
                                <p className="text-foreground/60 mb-8">Enter the 6-digit code sent to {email}</p>

                                <form onSubmit={handleVerifyOTP} className="space-y-4">
                                    <Input
                                        type="text"
                                        label="Verification Code"
                                        placeholder="123456"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        maxLength={6}
                                        startContent={<KeyRound className="w-4 h-4 text-foreground/50" />}
                                        classNames={{
                                            inputWrapper: "bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10",
                                            input: "text-center text-2xl tracking-widest font-mono"
                                        }}
                                        required
                                    />

                                    {error && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-danger text-sm"
                                        >
                                            {error}
                                        </motion.p>
                                    )}

                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-primary-500 to-indigo-600 text-white font-semibold"
                                        size="lg"
                                        isLoading={isLoading}
                                    >
                                        {isLoading ? "Verifying..." : "Verify Code"}
                                    </Button>

                                    <p className="text-center text-sm text-foreground/60">
                                        Didn't receive code?{" "}
                                        <button type="button" className="text-primary-500 hover:text-primary-400">
                                            Resend
                                        </button>
                                    </p>
                                </form>
                            </motion.div>
                        )}

                        {/* Reset Password */}
                        {step === 'reset' && (
                            <motion.div
                                key="reset"
                                custom={1}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                                <h1 className="text-2xl font-bold mb-2 font-[family-name:var(--font-outfit)]">
                                    Set New Password
                                </h1>
                                <p className="text-foreground/60 mb-8">Create a strong password for your account</p>

                                <form onSubmit={handleResetPassword} className="space-y-4">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        label="New Password"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        startContent={<Lock className="w-4 h-4 text-foreground/50" />}
                                        endContent={
                                            <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                                {showPassword ? <EyeOff className="w-4 h-4 text-foreground/50" /> : <Eye className="w-4 h-4 text-foreground/50" />}
                                            </button>
                                        }
                                        classNames={{
                                            inputWrapper: "bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10",
                                        }}
                                        required
                                    />

                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        label="Confirm Password"
                                        placeholder="Confirm new password"
                                        startContent={<Lock className="w-4 h-4 text-foreground/50" />}
                                        classNames={{
                                            inputWrapper: "bg-white/5 border-white/10 backdrop-blur-md hover:bg-white/10",
                                        }}
                                        required
                                    />

                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-primary-500 to-indigo-600 text-white font-semibold"
                                        size="lg"
                                        isLoading={isLoading}
                                    >
                                        {isLoading ? "Resetting..." : "Reset Password"}
                                    </Button>
                                </form>
                            </motion.div>
                        )}

                        {/* Success */}
                        {step === 'success' && (
                            <motion.div
                                key="success"
                                custom={1}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="text-center py-8"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                    className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
                                >
                                    <Shield className="w-10 h-10 text-green-500" />
                                </motion.div>
                                <h1 className="text-2xl font-bold mb-2 text-green-500">Password Reset!</h1>
                                <p className="text-foreground/60">Redirecting to login...</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <p className="text-center text-sm text-foreground/40 mt-6">
                    © 2024 Cool Breeze Car Rental. All rights reserved.
                </p>
            </motion.div>
        </div>
    );
}
