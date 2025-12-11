"use client";

import { motion } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input, Button, Select, SelectItem, DatePicker, TimeInput } from "@nextui-org/react";
import { parseDate, parseTime } from "@internationalized/date";
import { Calendar, MapPin, Clock, Car } from "lucide-react";
import { useRouter } from "next/navigation";
import { cars } from "@/lib/cars";

const bookingSchema = z.object({
    pickupLocation: z.string().min(1, "Pickup location is required"),
    dropoffLocation: z.string().min(1, "Dropoff location is required"),
    pickupDate: z.string().min(1, "Pickup date is required"),
    dropoffDate: z.string().min(1, "Dropoff date is required"),
    pickupTime: z.string().min(1, "Pickup time is required"),
    dropoffTime: z.string().min(1, "Dropoff time is required"),
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    category: z.string().optional(),
    vehicle: z.string().min(1, "Please select a vehicle"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const locations = [
    "Downtown Office",
    "Airport Terminal",
    "North Station",
    "South Branch",
    "East Location",
];

const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const totalMinutes = i * 30;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const date = new Date();
    date.setHours(hours, minutes);
    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
});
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

export default function BookingForm() {
    const router = useRouter();
    const {
        register,
        control,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<BookingFormData>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            category: "All",
        }
    });

    const selectedCategory = watch("category");
    const filteredCars = (!selectedCategory || selectedCategory === "All")
        ? cars
        : cars.filter(car => car.category === selectedCategory);

    const categories = ["All", "Luxury", "Sports", "SUV", "Electric"];

    const onSubmit = async (data: BookingFormData) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Booking data:", data);
        router.push("/payment");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-8 max-w-4xl mx-auto"
        >
            <h2 className="text-3xl font-bold mb-8 font-[family-name:var(--font-outfit)] gradient-text">
                Book Your Ride
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Vehicle Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Select
                            label="Vehicle Category"
                            placeholder="Select Category"
                            selectedKeys={selectedCategory ? [selectedCategory] : ["All"]}
                            onChange={(e) => setValue("category", e.target.value)}
                            startContent={<Car className="w-4 h-4" />}
                            classNames={{
                                trigger: "glass hover:glass-strong",
                                popoverContent: "bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl",
                            }}
                        >
                            {categories.map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                    {cat}
                                </SelectItem>
                            ))}
                        </Select>
                    </div>

                    <div>
                        <Select
                            label="Specific Vehicle"
                            placeholder="Choose your car"
                            {...register("vehicle")}
                            errorMessage={errors.vehicle?.message}
                            isInvalid={!!errors.vehicle}
                            isDisabled={!filteredCars.length}
                            startContent={<Car className="w-4 h-4" />}
                            classNames={{
                                trigger: "glass hover:glass-strong",
                                popoverContent: "bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl",
                            }}
                        >
                            {filteredCars.map((car) => (
                                <SelectItem key={car.id} value={car.id} textValue={car.name}>
                                    <div className="flex items-center gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-small">{car.name}</span>
                                            <span className="text-tiny text-default-400">${car.price}/day</span>
                                        </div>
                                    </div>
                                </SelectItem>
                            ))}
                        </Select>
                    </div>
                </div>
                {/* Location Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Select
                            label="Pickup Location"
                            placeholder="Select pickup location"
                            {...register("pickupLocation")}
                            errorMessage={errors.pickupLocation?.message}
                            isInvalid={!!errors.pickupLocation}
                            startContent={<MapPin className="w-4 h-4" />}
                            classNames={{
                                trigger: "glass hover:glass-strong",
                                popoverContent: "bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl",
                            }}
                        >
                            {locations.map((location) => (
                                <SelectItem key={location} value={location}>
                                    {location}
                                </SelectItem>
                            ))}
                        </Select>
                    </div>

                    <div>
                        <Select
                            label="Dropoff Location"
                            placeholder="Select dropoff location"
                            {...register("dropoffLocation")}
                            errorMessage={errors.dropoffLocation?.message}
                            isInvalid={!!errors.dropoffLocation}
                            startContent={<MapPin className="w-4 h-4" />}
                            classNames={{
                                trigger: "glass hover:glass-strong",
                                popoverContent: "bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl",
                            }}
                        >
                            {locations.map((location) => (
                                <SelectItem key={location} value={location}>
                                    {location}
                                </SelectItem>
                            ))}
                        </Select>
                    </div>
                </div>

                {/* Date & Time Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <Controller
                            name="pickupDate"
                            control={control}
                            render={({ field }) => (
                                <DatePicker
                                    label="Pickup Date"
                                    onChange={(date: any) => field.onChange(date ? date.toString() : "")}
                                    value={field.value ? (parseDate(field.value) as any) : undefined}
                                    errorMessage={errors.pickupDate?.message}
                                    isInvalid={!!errors.pickupDate}
                                    classNames={{
                                        base: "bg-transparent",
                                        inputWrapper: "glass hover:glass-strong",
                                    }}
                                />
                            )}
                        />
                        <Controller
                            name="pickupTime"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    label="Pickup Time"
                                    placeholder="Select time"
                                    selectedKeys={field.value ? [field.value] : []}
                                    onChange={(e) => field.onChange(e.target.value)}
                                    errorMessage={errors.pickupTime?.message}
                                    isInvalid={!!errors.pickupTime}
                                    startContent={<Clock className="w-4 h-4" />}
                                    classNames={{
                                        trigger: "glass hover:glass-strong",
                                        popoverContent: "bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl",
                                    }}
                                >
                                    {timeSlots.map((time) => (
                                        <SelectItem key={time} value={time}>
                                            {time}
                                        </SelectItem>
                                    ))}
                                </Select>
                            )}
                        />
                    </div>

                    <div className="space-y-4">
                        <Controller
                            name="dropoffDate"
                            control={control}
                            render={({ field }) => (
                                <DatePicker
                                    label="Dropoff Date"
                                    onChange={(date: any) => field.onChange(date ? date.toString() : "")}
                                    value={field.value ? (parseDate(field.value) as any) : undefined}
                                    errorMessage={errors.dropoffDate?.message}
                                    isInvalid={!!errors.dropoffDate}
                                    classNames={{
                                        base: "bg-transparent",
                                        inputWrapper: "glass hover:glass-strong",
                                    }}
                                />
                            )}
                        />
                        <Controller
                            name="dropoffTime"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    label="Dropoff Time"
                                    placeholder="Select time"
                                    selectedKeys={field.value ? [field.value] : []}
                                    onChange={(e) => field.onChange(e.target.value)}
                                    errorMessage={errors.dropoffTime?.message}
                                    isInvalid={!!errors.dropoffTime}
                                    startContent={<Clock className="w-4 h-4" />}
                                    classNames={{
                                        trigger: "glass hover:glass-strong",
                                        popoverContent: "bg-background/80 backdrop-blur-xl border border-white/10 shadow-2xl",
                                    }}
                                >
                                    {timeSlots.map((time) => (
                                        <SelectItem key={time} value={time}>
                                            {time}
                                        </SelectItem>
                                    ))}
                                </Select>
                            )}
                        />
                    </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="First Name"
                        placeholder="John"
                        {...register("firstName")}
                        errorMessage={errors.firstName?.message}
                        isInvalid={!!errors.firstName}
                        classNames={{
                            inputWrapper: "glass hover:glass-strong",
                        }}
                    />
                    <Input
                        label="Last Name"
                        placeholder="Doe"
                        {...register("lastName")}
                        errorMessage={errors.lastName?.message}
                        isInvalid={!!errors.lastName}
                        classNames={{
                            inputWrapper: "glass hover:glass-strong",
                        }}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        type="email"
                        label="Email"
                        placeholder="john.doe@example.com"
                        {...register("email")}
                        errorMessage={errors.email?.message}
                        isInvalid={!!errors.email}
                        classNames={{
                            inputWrapper: "glass hover:glass-strong",
                        }}
                    />
                    <Input
                        type="tel"
                        label="Phone Number"
                        placeholder="+1 (555) 123-4567"
                        {...register("phone")}
                        errorMessage={errors.phone?.message}
                        isInvalid={!!errors.phone}
                        classNames={{
                            inputWrapper: "glass hover:glass-strong",
                        }}
                    />
                </div>

                {/* Submit Button */}
                <Button
                    type="submit"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold text-lg py-6 glow-primary hover:scale-105 transition-smooth"
                >
                    {isSubmitting ? "Processing..." : "Complete Booking"}
                </Button>
            </form>
        </motion.div >
    );
}
