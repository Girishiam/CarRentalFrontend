"use client";

import ProfessionalNavbar from "@/components/Navbar";
import { Button, Card, Radio, RadioGroup, cn } from "@nextui-org/react";
import Image from "next/image";
import { CreditCard, Wallet, CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";

const CustomRadio = (props: any) => {
    const { children, isSelected, description, icon: Icon, value } = props;

    return (
        <div
            className={cn(
                "group flex flex-col gap-4 p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2",
                isSelected
                    ? "bg-primary-500/10 border-primary-500 shadow-xl shadow-primary-500/10"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
            )}
            onClick={props.onChange}
        >
            <div className="flex justify-between items-start">
                <div className={cn(
                    "p-3 rounded-xl transition-colors",
                    isSelected ? "bg-primary-500 text-white" : "bg-white/10 text-gray-400"
                )}>
                    <Icon className="w-6 h-6" />
                </div>
                {isSelected && (
                    <CheckCircle2 className="w-6 h-6 text-primary-500" />
                )}
            </div>

            <div>
                <h3 className={cn(
                    "text-lg font-bold mb-1 transition-colors",
                    isSelected ? "text-primary-500" : "text-white"
                )}>
                    {children}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default function PaymentPage() {
    const router = useRouter();
    const [selectedPayment, setSelectedPayment] = useState("upfront");
    const [isLoading, setIsLoading] = useState(false);

    const handleConfirm = () => {
        setIsLoading(true);
        // Simulate Processing
        setTimeout(() => {
            setIsLoading(false);
            router.push("/dashboard");
            // In a real app we'd probably show a success message first.
            // For now, redirecting to dashboard implies detailed view or similar.
            // Or maybe just show an alert and go home.
            alert(`Payment Method Selected: ${selectedPayment === 'upfront' ? 'Upfront Payment' : 'Pay After Service'}. Booking Confirmed!`);
            router.push("/");
        }, 1500);
    };

    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen flex items-center justify-center relative px-4 py-32">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/car5.jpg"
                        alt="Payment Background"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
                </div>

                <div className="w-full max-w-2xl relative z-10">
                    <div className="bg-black/60 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
                        <div className="text-center mb-10">
                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 font-[family-name:var(--font-outfit)]">
                                Payment Method
                            </h1>
                            <p className="text-gray-300">
                                Choose how you would like to pay for your reservation.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-8">
                            <CustomRadio
                                value="upfront"
                                isSelected={selectedPayment === "upfront"}
                                onChange={() => setSelectedPayment("upfront")}
                                icon={CreditCard}
                                description="Pay the full amount now securely. Save 5% on your total booking."
                            >
                                Upfront Payment
                            </CustomRadio>

                            <CustomRadio
                                value="after-service"
                                isSelected={selectedPayment === "after-service"}
                                onChange={() => setSelectedPayment("after-service")}
                                icon={Wallet}
                                description="Pay when you return the vehicle. A valid credit card is required for deposit."
                            >
                                Pay After Service
                            </CustomRadio>
                        </div>

                        <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-8">
                            <div className="flex justify-between items-center text-sm mb-2">
                                <span className="text-gray-400">Booking Total</span>
                                <span className="text-white font-semibold">$500.00</span>
                            </div>
                            {selectedPayment === "upfront" && (
                                <div className="flex justify-between items-center text-sm mb-2 text-green-400">
                                    <span>Upfront Discount (5%)</span>
                                    <span>-$25.00</span>
                                </div>
                            )}
                            <div className="border-t border-white/10 my-3" />
                            <div className="flex justify-between items-center text-lg font-bold">
                                <span className="text-white">Total to Pay {selectedPayment === 'after-service' ? 'Later' : 'Now'}</span>
                                <span className="text-primary-400">
                                    ${selectedPayment === "upfront" ? "475.00" : "500.00"}
                                </span>
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className="w-full bg-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25 py-8 text-lg"
                            endContent={!isLoading && <ArrowRight className="w-5 h-5" />}
                            isLoading={isLoading}
                            onPress={handleConfirm}
                        >
                            Confirm Booking
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
