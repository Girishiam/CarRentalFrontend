"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Accordion, AccordionItem } from "@nextui-org/react";
import Image from "next/image";

const faqs = [
    {
        question: "What documents do I need to rent a car?",
        answer: "You will need a valid driver's license held for at least 1 year, a credit card in the main driver's name, and a passport or ID card."
    },
    {
        question: "Is there a mileage limit?",
        answer: "Most of our rentals come with unlimited mileage. However, some high-performance vehicles may have a daily limit of 150 miles. Additional miles are charged at a standard rate."
    },
    {
        question: "What is your fuel policy?",
        answer: "We operate a Full-to-Full policy. You will receive the car with a full tank and should return it full to avoid refueling charges."
    },
    {
        question: "Can I cancel my reservation?",
        answer: "Yes, you can cancel for free up to 48 hours before your booking starts. Cancellations made within 48 hours may incur a fee."
    },
    {
        question: "Do you offer insurance?",
        answer: "Yes, all rentals include basic CDW (Collision Damage Waiver) and Theft Protection. You can upgrade to Premium Protection for zero deductible."
    }
];

export default function FAQPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                <div className="relative h-[30vh] w-full mb-12">
                    <Image
                        src="/images/car4.jpg"
                        alt="FAQ"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-outfit)]">
                            Frequently Asked Questions
                        </h1>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12 max-w-4xl">
                    <Accordion
                        variant="splitted"
                        itemClasses={{
                            base: "group-[.is-splitted]:px-6 group-[.is-splitted]:bg-default-50 group-[.is-splitted]:shadow-sm border border-default-200 my-2",
                            title: "font-semibold text-foreground",
                            trigger: "px-2 py-4",
                            content: "text-foreground/70 pb-6 px-2",
                        }}
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} aria-label={faq.question} title={faq.question}>
                                {faq.answer}
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </main>
            <Footer />
        </>
    );
}
