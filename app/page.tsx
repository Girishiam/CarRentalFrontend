"use client";

import { useState, useEffect } from "react";
import ProfessionalNavbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Accordion, AccordionItem, Select, SelectItem, Input, DatePicker, TimeInput } from "@nextui-org/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Search,
  ShieldCheck,
  Zap,
  Clock,
  Star,
  ChevronRight,
  Key,
  MapPin,
  Car,

  User,
  Phone,
  Mail
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cars } from "@/lib/cars";
import CarCard from "@/components/CarCard";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const marqueeVariants = {
  animate: {
    x: [0, -1035],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop" as const,
        duration: 25,
        ease: "linear" as const,
      },
    },
  },
};

const reviews = [
  { name: "James L.", role: "Business Executive", text: "The service was impeccable. The Rolls Royce Cullinan was in pristine condition. Highly recommended for corporate events." },
  { name: "Sarah M.", role: "Travel Blogger", text: "Driving the Porsche 911 GT3 on the coast was a dream come true. Booking was seamless and the team was super helpful." },
  { name: "Michael R.", role: "Car Enthusiast", text: "I've rented from many luxury services, but Cool Breeze stands out. The Model S Plaid is a beast! Will be back soon." },
  { name: "Emily W.", role: "Wedding Planner", text: "We needed a fleet of matching black SUVs for a VIP wedding. They delivered perfectly on time and cars were spotless." },
  { name: "David K.", role: "Tech Entrepreneur", text: "Love the crypto payment option and the paperless process. The Audi RS e-tron GT was the perfect choice for my trip." },
];

const faqs = [
  { question: "Do you offer delivery and pickup?", answer: "Yes, we offer premium door-to-door delivery and pickup services within the city limits for all our luxury rentals." },
  { question: "What are the insurance requirements?", answer: "Full comprehensive insurance is included in the premium package. You can also use your own insurance if it covers luxury rentals." },
  { question: "Is there a minimum age to rent?", answer: "Drivers must be at least 21 years old. For our supercar category, the minimum age is 25 with a clean driving record." },
  { question: "Can I book for someone else?", answer: "Yes, you can book on behalf of someone else, provided they meet all age and license requirements at the time of pickup." },
];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "/images/car1.jpg",
    "/images/car2.jpg",
    "/images/car3.jpg",
    "/images/car5.jpg",
    "/images/car6.jpg",
    "/images/car8.jpg"
  ];

  // Auto-rotate Hero Images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);



  const categories = ["All", "Luxury", "Sports", "SUV", "Electric"];

  const glassPopoverProps: any = {
    offset: 10,
    classNames: {
      content: "bg-default-50/10 backdrop-blur-2xl border border-white/10 shadow-2xl",
    },
    motionProps: {
      variants: {
        enter: {
          y: 0,
          opacity: 1,
          scale: 1,
          transition: {
            duration: 0.3,
            ease: "easeOut" as const,
          },
        },
        exit: {
          y: 10,
          opacity: 0,
          scale: 0.95,
          transition: {
            duration: 0.2,
            ease: "easeIn" as const,
          },
        },
      },
    },
  };


  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const totalMinutes = i * 30;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const date = new Date();
    date.setHours(hours, minutes);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  });

  const filteredCars = category === "All"
    ? cars
    : cars.filter(c => c.category === category);



  return (
    <>
      <ProfessionalNavbar />
      <main className="overflow-x-hidden bg-background">
        {/* 1. Hero Section */}
        <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-visible z-10 pb-32">
          <div className="absolute inset-0 z-0 h-full overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={heroImages[currentImageIndex]}
                  alt="Luxury Hero"
                  fill
                  className="object-cover brightness-50"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
          </div>

          {/* Centered Hero Content */}
          <div className="container mx-auto px-6 relative z-10 text-center mt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/80 text-sm mb-6 font-medium tracking-wide">
                PREMIUM CAR RENTAL
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 font-[family-name:var(--font-outfit)] leading-tight">
                Drive the <span className="gradient-text bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-400">Extraordinary</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                Experience mobility reimagined. Choose from our exclusive fleet of world-class vehicles.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  as={Link}
                  href="/browse"
                  size="lg"
                  className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white font-semibold py-7 px-8 text-lg shadow-xl shadow-primary/25"
                >
                  View Fleet
                </Button>
                <Button
                  as={Link}
                  href="/about"
                  size="lg"
                  variant="bordered"
                  className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 font-semibold py-7 px-8 text-lg backdrop-blur-md"
                >
                  Our Story
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Overlapping Booking Bar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -bottom-24 left-4 right-4 z-30"
          >
            <div className="container mx-auto max-w-6xl">
              <div className="glass-strong rounded-[2.5rem] p-6 md:p-8 border border-white/20 dark:border-white/10 shadow-2xl relative bg-white/80 dark:bg-black/60 backdrop-blur-xl">
                <div className="absolute -top-10 left-8 bg-white/90 dark:bg-black/80 backdrop-blur-md px-6 py-2 rounded-t-2xl border-t border-x border-white/20 dark:border-white/10 shadow-lg">
                  <h3 className="text-foreground font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                    <Calendar className="w-4 h-4 text-primary-500" /> Start Booking
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                  {/* Row 1: Vehicle & Locations */}
                  <div className="">
                    <Select
                      label="Vehicle Class"
                      placeholder="Select Class"
                      selectedKeys={category ? [category] : []}
                      onChange={(e) => setCategory(e.target.value)}
                      startContent={<Key className="w-4 h-4 text-primary-500" />}
                      popoverProps={glassPopoverProps}
                      classNames={{
                        trigger: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    >
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </Select>
                  </div>

                  <div className="">
                    <Select
                      label="Specific Vehicle"
                      placeholder="Any Vehicle"
                      isDisabled={!filteredCars.length}
                      startContent={<Car className="w-4 h-4 text-primary-500" />}
                      popoverProps={glassPopoverProps}
                      classNames={{
                        trigger: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    >
                      {filteredCars.map((car) => (
                        <SelectItem key={car.id} value={car.id}>{car.name}</SelectItem>
                      ))}
                    </Select>
                  </div>

                  <div className="">
                    <Input
                      label="Pick-Up Location"
                      placeholder="City or Airport"
                      startContent={<MapPin className="w-4 h-4 text-primary-500" />}
                      classNames={{
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    />
                  </div>

                  <div className="">
                    <Input
                      label="Drop-Off Location"
                      placeholder="City or Airport"
                      startContent={<MapPin className="w-4 h-4 text-primary-500" />}
                      classNames={{
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    />
                  </div>

                  {/* Row 2: Dates & Times */}
                  <div className="lg:col-span-2 flex gap-4">
                    <DatePicker
                      label="Pick-Up Date"
                      className="flex-1"
                      classNames={{
                        base: "bg-transparent",
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                      popoverProps={glassPopoverProps}
                    />
                    <Select
                      label="Time"
                      className="w-32"
                      classNames={{
                        trigger: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                      popoverProps={glassPopoverProps}
                    >
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>

                  <div className="lg:col-span-2 flex gap-4">
                    <DatePicker
                      label="Drop-Off Date"
                      className="flex-1"
                      classNames={{
                        base: "bg-transparent",
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                      popoverProps={glassPopoverProps}
                    />
                    <Select
                      label="Time"
                      className="w-32"
                      classNames={{
                        trigger: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                      popoverProps={glassPopoverProps}
                    >
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>

                  {/* Row 3: Contact Info & Checkout */}
                  <div className="">
                    <Input
                      type="text"
                      label="Full Name"
                      placeholder="John Doe"
                      startContent={<User className="w-4 h-4 text-primary-500" />}
                      classNames={{
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    />
                  </div>

                  <div className="">
                    <Input
                      type="tel"
                      label="Phone"
                      placeholder="+1 234 567 890"
                      startContent={<Phone className="w-4 h-4 text-primary-500" />}
                      classNames={{
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    />
                  </div>

                  <div className="">
                    <Input
                      type="email"
                      label="Email Address"
                      placeholder="john@example.com"
                      startContent={<Mail className="w-4 h-4 text-primary-500" />}
                      classNames={{
                        inputWrapper: "bg-default-100 dark:bg-white/5 border border-default-200 dark:border-white/10 h-[3.5rem]",
                      }}
                    />
                  </div>

                  <div className="">
                    <Button
                      className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold h-[3.5rem] rounded-medium text-lg shadow-lg hover:scale-[1.01] active:scale-95 transition-all"
                      endContent={<ChevronRight />}
                      as={Link}
                      href="/payment"
                    >
                      Checkout
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Space for the overlapping bar */}
        <div className="h-32 bg-background hidden md:block" />

        {/* 2. How It Works */}
        {/* 2. How It Works (Timeline) */}
        <section className="py-32 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-20"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-[family-name:var(--font-outfit)]">
                Seamless <span className="text-primary-500">Booking</span> Process
              </h2>
              <p className="text-foreground/60 max-w-xl mx-auto text-lg">
                From selection to the open road in three simple steps.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connected Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-default-300 to-transparent -translate-y-1/2 z-0 opacity-30" />

              {[
                { icon: Search, title: "Choose Your Ride", desc: "Browse our curated collection of premium vehicles.", step: "01" },
                { icon: Calendar, title: "Book Dates", desc: "Select your preferred dates and protection package.", step: "02" },
                { icon: Key, title: "Hit the Road", desc: "We deliver the car to you, fully fueled and ready.", step: "03" }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative z-10"
                >
                  <div className="group relative bg-white/50 dark:bg-black/40 backdrop-blur-md border border-white/20 dark:border-white/10 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-xl dark:shadow-none">

                    {/* Watermark Number */}
                    <span className="absolute top-2 right-6 text-8xl font-black text-foreground/5 pointer-events-none font-[family-name:var(--font-outfit)]">
                      {step.step}
                    </span>

                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-3 font-[family-name:var(--font-outfit)]">{step.title}</h3>
                    <p className="text-foreground/60 leading-relaxed font-light">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>



        {/* 3. Our Fleet */}
        <section className="py-24 bg-default-50/50 relative">
          {/* Decorative Blobs for Grid */}
          <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2 font-[family-name:var(--font-outfit)]">
                  Our Exclusive Fleet
                </h2>
                <p className="text-foreground/60 text-lg">Select from top-tier models for every occasion.</p>
              </motion.div>
              <Link href="/browse">
                <Button
                  endContent={<ChevronRight className="w-4 h-4" />}
                  variant="light"
                  className="text-primary font-semibold text-lg"
                >
                  See All Cars
                </Button>
              </Link>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12"
            >
              {filteredCars.slice(0, 6).map((car) => (
                <motion.div key={car.id} variants={fadeInUp}>
                  <CarCard {...car} />
                </motion.div>
              ))}
            </motion.div>


          </div>
        </section>

        {/* 4. Streamline Your Life (Parallaxish) */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute right-0 top-0 w-2/3 h-full bg-gradient-to-l from-primary-900/10 to-transparent skew-x-12" />
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 font-[family-name:var(--font-outfit)] leading-tight">
                  Here to help <br />
                  <span className="text-primary-500">Streamline</span> your life.
                </h2>
                <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  We know your time is valuable. That's why we've digitized the entire rental experience. No paperwork, no queues, just you and the car.
                </p>

                <ul className="space-y-4 mb-8">
                  {[
                    "Instant keyless access via mobile app",
                    "Real-time concierge support 24/7",
                    "Flexible extension options with one tap",
                    "Complimentary detailing before every trip"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                        <ShieldCheck className="w-3 h-3" />
                      </div>
                      <span className="text-foreground/80 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  className="bg-foreground text-background font-bold px-8"
                  as={Link}
                  href="/services"
                >
                  Explore Services
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[600px] rounded-[3rem] overflow-hidden"
              >
                <Image
                  src="/images/car6.jpg"
                  alt="Lifestyle"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm mb-1">Current Trip</p>
                      <h4 className="text-white font-bold text-xl">Rolls-Royce Cullinan</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm mb-1">Status</p>
                      <span className="inline-flex items-center gap-1 text-green-400 font-semibold bg-green-400/10 px-2 py-1 rounded-lg">
                        <Zap className="w-3 h-3" /> Active
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Why Choose Us (Creative Bento Grid) */}
        <section className="py-24 bg-default-50/50 relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/3 pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-6 font-[family-name:var(--font-outfit)]"
              >
                Why <span className="text-primary-500">Cool Breeze?</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-foreground/60 text-lg max-w-2xl mx-auto"
              >
                We don't just rent cars; we curate experiences. Discover the difference of true luxury.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-2 gap-6 h-auto md:h-[600px]">
              {/* Card 1: 5-Star Experience (Large) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 0.98 }}
                className="md:col-span-4 md:row-span-1 glass-strong rounded-[2.5rem] p-8 border border-white/10 relative overflow-hidden group flex flex-col justify-center"
              >
                <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-yellow-500/20 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:scale-150 transition-transform duration-700 opacity-50" />
                <Star className="absolute right-8 top-8 w-32 h-32 text-yellow-500/5 rotate-12 group-hover:rotate-45 transition-transform duration-700" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-bold flex items-center gap-2">
                      <Star className="w-4 h-4 fill-yellow-500" /> #1 RATED
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">The 5-Star Standard</h3>
                  <p className="text-foreground/70 text-lg max-w-md">
                    Voted the top luxury rental service for 3 years running. We obsess over every detail so you don't have to.
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Electric (Tall) */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="md:col-span-2 md:row-span-2 glass-strong rounded-[2.5rem] p-8 border border-white/10 relative overflow-hidden group flex flex-col justify-between bg-gradient-to-b from-green-500/5 to-transparent dark:from-green-950/30"
              >
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
                <Zap className="absolute -right-4 -top-4 w-48 h-48 text-green-500/10 rotate-12 group-hover:scale-110 transition-transform duration-500" />

                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 mb-6 group-hover:rotate-12 transition-transform">
                  <Zap className="w-8 h-8 fill-current" />
                </div>

                {/* Added Text / Stat */}
                <div className="flex-grow flex items-center justify-center py-6">
                  <div className="text-center">
                    <span className="text-5xl font-black text-foreground/10 group-hover:text-green-500/20 transition-colors">300+</span>
                    <p className="text-sm font-bold text-foreground/40 uppercase tracking-widest mt-2">Mile Range</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Future Ready</h3>
                  <p className="text-foreground/60 mb-6">Home to the city's largest fleet of high-performance EVs.</p>
                  <div className="h-1 w-full bg-default-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  </div>
                  <div className="mt-2 text-xs text-green-500 font-mono font-bold">100% Carbon Neutral Options</div>
                </div>
              </motion.div>

              {/* Card 3: 24/7 Support (Medium) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 0.98 }}
                className="md:col-span-2 md:row-span-1 glass-strong rounded-[2.5rem] p-8 border border-white/10 relative overflow-hidden group flex flex-col justify-between bg-gradient-to-tr from-blue-500/5 to-transparent dark:from-blue-950/30"
              >
                <div className="flex justify-between items-start">
                  <Clock className="w-24 h-24 text-blue-500/10 absolute right-4 top-4 group-hover:rotate-180 transition-transform duration-1000" />
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Always On</h3>
                    <p className="text-foreground/60 text-sm max-w-[200px]">24/7 Concierge & Roadside Assistance.</p>
                  </div>

                  <div className="text-right relative z-10">
                    <span className="text-3xl font-black text-foreground/10 group-hover:text-blue-500/20 transition-colors">15m</span>
                    <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Avg. Resp.</p>
                  </div>
                </div>
              </motion.div>

              {/* Card 4: Meticulous (Image) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="md:col-span-2 md:row-span-1 rounded-[2.5rem] relative overflow-hidden group border border-white/10"
              >
                <Image
                  src="/images/car7.jpg"
                  alt="Maintenance"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                      <ShieldCheck className="w-4 h-4 text-primary-500" />
                      <span>Certified Safe</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">Pure Perfection</h3>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 6. User Reviews (Marquee) */}
        <section className="py-24 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />

          <div className="container mx-auto px-6 mb-12 relative z-20 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-[family-name:var(--font-outfit)]">
              Client Stories
            </h2>
          </div>

          <div className="flex relative">
            <motion.div
              className="flex gap-6 pl-6"
              variants={marqueeVariants}
              animate="animate"
            >
              {[...reviews, ...reviews, ...reviews].map((review, i) => (
                <div
                  key={i}
                  className="w-[350px] shrink-0 glass p-8 rounded-3xl border border-white/10"
                >
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-6 italic leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{review.name}</h4>
                      <p className="text-foreground/50 text-xs">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>



        {/* 7. FAQ */}
        <section className="py-24 bg-default-50/50">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-[family-name:var(--font-outfit)]">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion
              variant="splitted"
              itemClasses={{
                base: "group-[.is-splitted]:bg-background/80 group-[.is-splitted]:shadow-lg group-[.is-splitted]:border group-[.is-splitted]:border-default-200 py-2",
                title: "font-semibold text-foreground text-lg",
                trigger: "px-2 py-4",
                content: "text-foreground/70 pb-6 px-4 text-base",
              }}
            >
              {faqs.map((item, index) => (
                <AccordionItem key={index} aria-label={item.question} title={item.question}>
                  {item.answer}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 8. Final CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/car5.jpg"
              alt="Map"
              fill
              className="object-cover brightness-[0.2]"
            />
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 font-[family-name:var(--font-outfit)]">
              Ready to Upgrade Your Journey?
            </h2>
            <Button
              as={Link}
              href="/booking"
              size="lg"
              className="bg-primary-500 hover:bg-primary-600 text-white font-bold text-xl py-8 px-12 rounded-2xl shadow-2xl shadow-primary/40"
            >
              Book Now
            </Button>
          </div>
        </section>
      </main >
      <Footer />
    </>
  );
}
