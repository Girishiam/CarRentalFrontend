"use client";

import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Chip } from "@nextui-org/react";
import { Users, Fuel, Gauge, Star, Info, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface CarCardProps {
    id: string;
    name: string;
    category: string;
    image: string;
    price: number;
    rating: number;
    passengers: number;
    transmission: string;
    fuelType: string;
    featured?: boolean;
    description?: string;
}

export default function CarCard({
    id,
    name,
    category,
    image,
    price,
    rating,
    passengers,
    transmission,
    fuelType,
    featured = false,
    description,
}: CarCardProps) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="h-full group"
        >
            <Card className="h-full bg-white/70 dark:bg-black/40 backdrop-blur-xl border border-default-200/50 dark:border-white/10 hover:border-primary/50 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden">
                <div className="flex flex-col h-full">
                    {/* Image Section */}
                    <div className="relative h-56 overflow-hidden">
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                        {/* Tags Overlay */}
                        <div className="absolute top-4 left-4 flex gap-2">
                            {featured && (
                                <Chip
                                    className="bg-accent text-white font-bold shadow-lg border border-white/20"
                                    size="sm"
                                    variant="solid"
                                >
                                    Featured
                                </Chip>
                            )}
                            <Chip
                                size="sm"
                                className="bg-black/50 text-white backdrop-blur-md border border-white/20"
                            >
                                {category}
                            </Chip>
                        </div>

                        {/* Price Badge */}
                        <div className="absolute bottom-4 left-4">
                            <p className="text-white text-xs font-medium opacity-80 mb-0.5">Daily Rate</p>
                            <div className="flex items-baseline gap-1 text-white">
                                <span className="text-lg font-bold">${price}</span>
                                <span className="text-xs opacity-70">/day</span>
                            </div>
                        </div>

                        {/* Rating Badge */}
                        <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg backdrop-blur-md border border-white/10">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-bold text-white">{rating}</span>
                        </div>
                    </div>

                    <CardBody className="p-6 flex-grow">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-foreground mb-2 font-[family-name:var(--font-outfit)] group-hover:text-primary transition-colors">
                                {name}
                            </h3>
                            {description && (
                                <p className="text-sm text-foreground/60 line-clamp-2 leading-relaxed h-[40px]">
                                    {description}
                                </p>
                            )}
                        </div>

                        {/* Specifications - Redesigned */}
                        <div className="flex justify-between items-center p-3 rounded-2xl bg-default-100/50 dark:bg-white/5 border border-default-200/50 dark:border-white/5">
                            <div className="flex flex-col items-center gap-1 px-2">
                                <Users className="w-4 h-4 text-primary-500" />
                                <span className="text-[10px] uppercase font-bold text-foreground/70">{passengers} Seats</span>
                            </div>
                            <div className="w-px h-8 bg-default-300/30" />
                            <div className="flex flex-col items-center gap-1 px-2">
                                <Gauge className="w-4 h-4 text-primary-500" />
                                <span className="text-[10px] uppercase font-bold text-foreground/70">{transmission}</span>
                            </div>
                            <div className="w-px h-8 bg-default-300/30" />
                            <div className="flex flex-col items-center gap-1 px-2">
                                <Fuel className="w-4 h-4 text-primary-500" />
                                <span className="text-[10px] uppercase font-bold text-foreground/70">{fuelType}</span>
                            </div>
                        </div>
                    </CardBody>

                    <CardFooter className="p-6 pt-0 flex gap-3">
                        <Button
                            as={Link}
                            href={`/browse/${id}`}
                            className="flex-1 bg-transparent border-2 border-default-200 hover:border-foreground text-foreground font-semibold rounded-xl"
                            variant="bordered"
                        >
                            Details
                        </Button>
                        <Button
                            as={Link}
                            href="/booking"
                            className="flex-1 bg-foreground text-background font-bold rounded-xl hover:opacity-90 shadow-lg"
                            endContent={<ArrowRight className="w-4 h-4" />}
                        >
                            Book Now
                        </Button>
                    </CardFooter>
                </div>
            </Card>
        </motion.div>
    );
}
