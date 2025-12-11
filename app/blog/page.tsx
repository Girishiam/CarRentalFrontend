"use client";

import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Card, CardBody, CardFooter, Image as NextUIImage } from "@nextui-org/react";
import { Calendar, User, ArrowRight } from "lucide-react";
import Image from "next/image";

const posts = [
    {
        title: "Top 5 Scenic Routes for Your Next Road Trip",
        excerpt: "Discover the most breathtaking drives across the country, perfect for our convertible fleet.",
        date: "Dec 10, 2025",
        author: "Alex Driver",
        image: "/images/car3.jpg"
    },
    {
        title: "Maintenance Tips for High-Performance Vehicles",
        excerpt: "Learn how we keep our fleet in pristine condition and what you can do for your own car.",
        date: "Nov 28, 2025",
        author: "Sarah Mechanic",
        image: "/images/car4.jpg"
    },
    {
        title: "The Future of Electric Luxury Cars",
        excerpt: "Exploring the latest additions to our EV collection and the future of sustainable luxury.",
        date: "Nov 15, 2025",
        author: "Tech Team",
        image: "/images/car5.jpg"
    }
];

export default function BlogPage() {
    return (
        <>
            <ProfessionalNavbar />
            <main className="min-h-screen pt-24 bg-background">
                {/* Hero */}
                <div className="relative h-[40vh] w-full mb-12">
                    <Image
                        src="/images/car2.jpg"
                        alt="Our Blog"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-[family-name:var(--font-outfit)]">
                            Latest Stories
                        </h1>
                        <p className="text-xl text-white/90 max-w-2xl">
                            Insights, news, and tips from the world of luxury travel.
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, index) => (
                            <Card
                                key={index}
                                className="bg-default-50/50 backdrop-blur-md border border-white/10"
                                shadow="sm"
                            >
                                <div className="aspect-video relative overflow-hidden">
                                    {/* Using Next Image for optimization within card */}
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <CardBody className="p-6">
                                    <div className="flex items-center gap-4 text-xs text-foreground/50 mb-3">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            <span>{post.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <User className="w-3 h-3" />
                                            <span>{post.author}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-3 font-[family-name:var(--font-outfit)] line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-foreground/70 text-sm line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </CardBody>
                                <CardFooter className="px-6 pb-6 pt-0">
                                    <Button
                                        variant="light"
                                        color="primary"
                                        className="p-0 h-auto bg-transparent data-[hover=true]:bg-transparent"
                                        endContent={<ArrowRight className="w-4 h-4 ml-1" />}
                                    >
                                        Read More
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
