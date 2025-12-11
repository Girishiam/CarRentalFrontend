"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";


export default function TermsPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-32 pb-20 bg-background relative overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-[family-name:var(--font-outfit)]">
                            Terms of <span className="text-primary-500">Service</span>
                        </h1>
                        <p className="text-foreground/60 text-lg">
                            Please read these terms carefully before using our services.
                        </p>
                    </div>

                    <div className="glass-strong rounded-3xl border border-white/10 dark:border-white/5 p-8 md:p-12">
                        <article className="prose prose-lg dark:prose-invert max-w-none text-foreground/80">
                            <p className="lead text-xl font-medium text-foreground">
                                Last Updated: December 11, 2025
                            </p>

                            <div className="space-y-12">
                                <section>
                                    <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                                        <span className="text-primary-500">01.</span> Agreement to Terms
                                    </h2>
                                    <p>
                                        By accessing our website and using our services, you agree to be bound by these Terms of Service. If you do not agree to any part of these terms, you may not access our services. These terms constitute a legally binding agreement between you ("User" or "Renter") and Cool Breeze Cars ("Company").
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                                        <span className="text-primary-500">02.</span> Eligibility & Requirements
                                    </h2>
                                    <ul>
                                        <li><strong>Age:</strong> Renters must be at least 21 years old. For "Supercar" and "Luxury" categories, the minimum age is 25.</li>
                                        <li><strong>License:</strong> A valid driver's license held for at least one year is required. International renters must provide an International Driving Permit (IDP) alongside their domestic license.</li>
                                        <li><strong>Insurance:</strong> Proof of full comprehensive insurance coverage is required unless purchased directly through Cool Breeze Cars.</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                                        <span className="text-primary-500">03.</span> Booking & Cancellation
                                    </h2>
                                    <p>
                                        <strong>Booking Policy:</strong> A reservation is only confirmed once a deposit has been processed. We reserve the right to refuse service to anyone for any reason at any time.
                                    </p>
                                    <p>
                                        <strong>Cancellation:</strong>
                                    </p>
                                    <ul>
                                        <li>Cancellations made <strong>48 hours or more</strong> prior to the start time are eligible for a full refund.</li>
                                        <li>Cancellations made <strong>less than 48 hours</strong> prior will incur a fee equal to 50% of the daily rate (1-day minimum).</li>
                                        <li>No-shows will be charged the full rental amount.</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                                        <span className="text-primary-500">04.</span> Vehicle Usage
                                    </h2>
                                    <p>
                                        Vehicles are strictly for personal use on paved public roads. The following activities are <strong>strictly prohibited</strong> and will result in immediate termination of the rental agreement and loss of deposit:
                                    </p>
                                    <ul>
                                        <li>Racing, rallying, or usage on any track.</li>
                                        <li>Off-road driving (unless explicitly authorized for specific SUV models).</li>
                                        <li>Smoking inside the vehicle.</li>
                                        <li>Transporting pets without a carrier (cleaning fees will apply).</li>
                                        <li>Subleasing or allowing unauthorized drivers to operate the vehicle.</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                                        <span className="text-primary-500">05.</span> Liability & Insurance
                                    </h2>
                                    <p>
                                        You are responsible for the vehicle during the rental period. This includes responsibility for traffic violations, parking fines, and toll charges. In the event of an accident, you must notify Cool Breeze Cars and local authorities immediately.
                                    </p>
                                </section>
                            </div>
                        </article>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
