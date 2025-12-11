// Car Types
export interface Car {
    id: string;
    name: string;
    category: CarCategory;
    image: string;
    price: number;
    rating: number;
    passengers: number;
    transmission: TransmissionType;
    fuelType: FuelType;
    featured?: boolean;
    description?: string;
    features?: string[];
}

export type CarCategory = "Electric" | "Luxury" | "Sports" | "SUV" | "Sedan" | "Compact";
export type TransmissionType = "Auto" | "Manual";
export type FuelType = "Electric" | "Petrol" | "Diesel" | "Hybrid";

// Booking Types
export interface BookingFormData {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    dropoffDate: string;
    pickupTime: string;
    dropoffTime: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

export interface Booking extends BookingFormData {
    id: string;
    carId: string;
    userId: string;
    status: BookingStatus;
    totalPrice: number;
    createdAt: Date;
    updatedAt: Date;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

// User Types
export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
}

// Navigation Types
export interface NavLink {
    href: string;
    label: string;
}

export interface SocialLink {
    icon: React.ComponentType<{ className?: string }>;
    href: string;
    label: string;
}
