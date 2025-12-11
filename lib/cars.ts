export interface Car {
    id: string;
    name: string;
    description: string;
    category: string;
    image: string;
    price: number;
    rating: number;
    passengers: number;
    transmission: string;
    fuelType: string;
    featured?: boolean;
    features?: string[];
    topSpeed?: string;
    acceleration?: string; // 0-60
}

export const cars: Car[] = [
    {
        id: "1",
        name: "Tesla Model S Plaid",
        description: "The quickest accelerating car in production today. With 1,020 hp, it redefines the electric vehicle experience, combining hypercar performance with luxury sedan comfort.",
        category: "Electric",
        image: "/images/car1.jpg",
        price: 250,
        rating: 5.0,
        passengers: 5,
        transmission: "Auto",
        fuelType: "Electric",
        featured: true,
        features: ["Autopilot", "Yoke Steering", "17-inch Cinematics Display", "Tri-Motor AWD"],
        topSpeed: "200 mph",
        acceleration: "1.99s"
    },
    {
        id: "2",
        name: "Porsche 911 GT3",
        description: "A track-focused sports car that offers an unfiltered driving experience. Its high-revving naturally aspirated engine produces a soundtrack that is pure adrenaline.",
        category: "Sports",
        image: "/images/car2.jpg",
        price: 350,
        rating: 4.9,
        passengers: 2,
        transmission: "PDK",
        fuelType: "Petrol",
        featured: true,
        features: ["Carbon Fiber Seats", "Launch Control", "Track Precision App", "Rear Wheel Steering"],
        topSpeed: "198 mph",
        acceleration: "3.2s"
    },
    {
        id: "3",
        name: "Mercedes-AMG G63",
        description: "The ultimate luxury SUV with distinctive styling and powerful V8 performance. It dominates the road with its iconic boxy shape and unmatched off-road capability.",
        category: "SUV",
        image: "/images/car3.jpg",
        price: 300,
        rating: 4.8,
        passengers: 5,
        transmission: "Auto",
        fuelType: "Petrol",
        features: ["Burmester Surround Sound", "Massage Seats", "Off-road Modes", "Ambient Lighting"],
        topSpeed: "137 mph",
        acceleration: "4.5s"
    },
    {
        id: "4",
        name: "Audi RS e-tron GT",
        description: "Electric performance meets Audi design in this stunning grand tourer. It offers blistering acceleration without compromising on ride quality or daily usability.",
        category: "Electric",
        image: "/images/car4.jpg",
        price: 220,
        rating: 4.7,
        passengers: 4,
        transmission: "Auto",
        fuelType: "Electric",
        features: ["e-quattro", "Head-up Display", "Matrix LED Headlights", "Carbon Roof"],
        topSpeed: "155 mph",
        acceleration: "3.1s"
    },
    {
        id: "5",
        name: "Lamborghini Huracán",
        description: "Pure Italian supercar emotion with a naturally aspirated V10 engine. Every drive is an event, with sharp handling and a design that turns heads everywhere.",
        category: "Sports",
        image: "/images/car5.jpg",
        price: 600,
        rating: 5.0,
        passengers: 2,
        transmission: "Auto",
        fuelType: "Petrol",
        featured: true,
        features: ["V10 Engine", "Lamborghini Dinamica Veicolo Integrata", "Sport Exhaust", "Carbon Ceramic Brakes"],
        topSpeed: "202 mph",
        acceleration: "2.9s"
    },
    {
        id: "6",
        name: "Rolls-Royce Cullinan",
        description: "Effortless everywhere. The world's most luxurious SUV, providing a magic carpet ride regardless of the terrain. The pinnacle of automotive craftsmanship.",
        category: "Luxury",
        image: "/images/car6.jpg",
        price: 800,
        rating: 5.0,
        passengers: 5,
        transmission: "Auto",
        fuelType: "Petrol",
        features: ["Starlight Headliner", "Champagne Fridge", "Viewing Suite", "Bespoke Audio"],
        topSpeed: "155 mph",
        acceleration: "5.0s"
    },
    {
        id: "7",
        name: "BMW M4 Competition",
        description: "Precise handling and explosive power in a coupe package. The controversially bold design is matched by undeniable performance metrics on both road and track.",
        category: "Sports",
        image: "/images/car7.jpg",
        price: 180,
        rating: 4.6,
        passengers: 4,
        transmission: "Auto",
        fuelType: "Petrol",
        features: ["M Drift Analyzer", "Carbon Bucket Seats", "Laser Lights", "Harman Kardon Audio"],
        topSpeed: "180 mph",
        acceleration: "3.4s"
    },
    {
        id: "8",
        name: "Range Rover Autobiography",
        description: "Refined capability and modern luxury in an iconic silhouette. It glides over imperfections and offers a sanctuary of calm for its passengers.",
        category: "SUV",
        image: "/images/car8.jpg",
        price: 280,
        rating: 4.8,
        passengers: 5,
        transmission: "Auto",
        fuelType: "Diesel",
        features: ["Executive Class Seating", "Active Noise Cancellation", "All-Wheel Steering", "Meridian Signature Sound"],
        topSpeed: "155 mph",
        acceleration: "5.8s"
    },
];
