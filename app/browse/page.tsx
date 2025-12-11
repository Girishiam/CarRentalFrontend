"use client";

import { motion } from "framer-motion";
import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { useState, useMemo, useEffect } from "react";
import { Input, Pagination } from "@nextui-org/react";
import { Search } from "lucide-react";
import { cars } from "@/lib/cars";

// Local images
// car1..car8.jpg

const categories = ["All", "Luxury", "Sports", "SUV", "Electric"];

export default function BrowsePage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredCars = useMemo(() => {
        return cars.filter((car) => {
            const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                car.description?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "All" || car.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory]);

    const totalPages = Math.ceil(filteredCars.length / itemsPerPage);
    const paginatedCars = filteredCars.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-background to-background/50">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-4 font-[family-name:var(--font-outfit)]">
                            Our <span className="gradient-text">Premium Fleet</span>
                        </h1>
                        <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
                            Experience the extraordinary. Choose from our exclusive collection of world-class vehicles.
                        </p>
                    </motion.div>

                    {/* Filters */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-12 space-y-6"
                    >
                        <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 shadow-xl">
                            {/* Category Tabs */}
                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === cat
                                            ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25 scale-105"
                                            : "bg-white/5 text-foreground/70 hover:bg-white/10 hover:text-foreground"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {/* Search */}
                            <div className="w-full md:w-72">
                                <Input
                                    placeholder="Search cars..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    startContent={<Search className="w-4 h-4 text-gray-400" />}
                                    classNames={{
                                        inputWrapper: "bg-white/10 border-white/10 backdrop-blur-md hover:bg-white/20 focus-within:!bg-white/20",
                                        input: "text-foreground placeholder:text-gray-500"
                                    }}
                                    isClearable
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Car Grid */}
                    {filteredCars.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {paginatedCars.map((car, index) => (
                                <motion.div
                                    key={car.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <CarCard {...car} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <h3 className="text-2xl font-bold text-foreground mb-2">No cars found</h3>
                            <p className="text-foreground/60">Try adjusting your filters or search terms.</p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div className="flex justify-center mt-16">
                            <Pagination
                                total={totalPages}
                                page={currentPage}
                                onChange={setCurrentPage}
                                size="lg"
                                showControls
                                color="primary"
                                classNames={{
                                    cursor: "bg-primary-500 shadow-lg font-bold",
                                    item: "text-foreground-500 font-medium bg-transparent hover:bg-white/10",
                                }}
                            />
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
