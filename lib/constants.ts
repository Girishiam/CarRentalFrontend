// Application Constants

export const APP_NAME = "Cool Breeze Cars";
export const APP_DESCRIPTION = "Premium Car Rental Service";

// Contact Information
export const CONTACT = {
    email: "info@coolbreezecars.com",
    phone: "+1 (555) 123-4567",
    address: "123 Luxury Lane, City, State 12345",
} as const;

// Social Media Links
export const SOCIAL_LINKS = {
    facebook: "#",
    twitter: "#",
    instagram: "#",
    linkedin: "#",
} as const;

// Rental Locations
export const LOCATIONS = [
    "Downtown Office",
    "Airport Terminal",
    "North Station",
    "South Branch",
    "East Location",
] as const;

// Car Categories
export const CAR_CATEGORIES = [
    "Electric",
    "Luxury",
    "Sports",
    "SUV",
    "Sedan",
    "Compact",
] as const;

// Pricing
export const PRICING = {
    minPrice: 50,
    maxPrice: 500,
    currency: "USD",
    currencySymbol: "$",
} as const;

// Booking Configuration
export const BOOKING_CONFIG = {
    minRentalDays: 1,
    maxRentalDays: 30,
    advanceBookingDays: 90,
} as const;

// Animation Durations (in seconds)
export const ANIMATION = {
    fast: 0.2,
    normal: 0.3,
    slow: 0.5,
    verySlow: 0.8,
} as const;

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
} as const;
