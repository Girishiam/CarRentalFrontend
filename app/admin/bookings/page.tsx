"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Button,
    Input,
    Chip,
    Pagination,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure,
    Select,
    SelectItem,
    Textarea
} from "@nextui-org/react";
import {
    Search,
    Eye,
    CheckCircle2,
    XCircle,
    Clock,
    AlertCircle,
    Calendar,
    MapPin,
    User,
    Car,
    DollarSign,
    Phone,
    Mail
} from "lucide-react";

interface Booking {
    id: string;
    bookingDate: string;
    customer: {
        name: string;
        email: string;
        phone: string;
    };
    vehicle: {
        name: string;
        category: string;
        image: string;
    };
    pickup: {
        location: string;
        date: string;
        time: string;
    };
    dropoff: {
        location: string;
        date: string;
        time: string;
    };
    status: "pending" | "confirmed" | "active" | "completed" | "cancelled";
    amount: number;
    paymentStatus: "paid" | "pending" | "refunded";
    duration: string;
}

const dummyBookings: Booking[] = [
    {
        id: "BK-2024-001",
        bookingDate: "2024-12-10",
        customer: {
            name: "John Doe",
            email: "john.doe@email.com",
            phone: "+1 (555) 123-4567"
        },
        vehicle: {
            name: "Tesla Model S Plaid",
            category: "Electric",
            image: "/images/car1.jpg"
        },
        pickup: {
            location: "Downtown Office",
            date: "2024-12-15",
            time: "10:00 AM"
        },
        dropoff: {
            location: "Airport Terminal 2",
            date: "2024-12-18",
            time: "6:00 PM"
        },
        status: "confirmed",
        amount: 750,
        paymentStatus: "paid",
        duration: "3 days"
    },
    {
        id: "BK-2024-002",
        bookingDate: "2024-12-09",
        customer: {
            name: "Sarah Smith",
            email: "sarah.smith@email.com",
            phone: "+1 (555) 234-5678"
        },
        vehicle: {
            name: "Porsche 911 GT3",
            category: "Sports",
            image: "/images/car2.jpg"
        },
        pickup: {
            location: "Airport Terminal 1",
            date: "2024-12-12",
            time: "2:00 PM"
        },
        dropoff: {
            location: "Downtown Office",
            date: "2024-12-14",
            time: "11:00 AM"
        },
        status: "active",
        amount: 1050,
        paymentStatus: "paid",
        duration: "2 days"
    },
    {
        id: "BK-2024-003",
        bookingDate: "2024-12-08",
        customer: {
            name: "Mike Johnson",
            email: "mike.j@email.com",
            phone: "+1 (555) 345-6789"
        },
        vehicle: {
            name: "BMW M4 Competition",
            category: "Sports",
            image: "/images/car7.jpg"
        },
        pickup: {
            location: "City Center",
            date: "2024-12-05",
            time: "9:00 AM"
        },
        dropoff: {
            location: "City Center",
            date: "2024-12-07",
            time: "5:00 PM"
        },
        status: "completed",
        amount: 540,
        paymentStatus: "paid",
        duration: "2 days"
    },
    {
        id: "BK-2024-004",
        bookingDate: "2024-12-10",
        customer: {
            name: "Emma Wilson",
            email: "emma.wilson@email.com",
            phone: "+1 (555) 456-7890"
        },
        vehicle: {
            name: "Mercedes-AMG G63",
            category: "SUV",
            image: "/images/car3.jpg"
        },
        pickup: {
            location: "Hotel Grand Plaza",
            date: "2024-12-20",
            time: "12:00 PM"
        },
        dropoff: {
            location: "Hotel Grand Plaza",
            date: "2024-12-25",
            time: "10:00 AM"
        },
        status: "pending",
        amount: 1500,
        paymentStatus: "pending",
        duration: "5 days"
    },
    {
        id: "BK-2024-005",
        bookingDate: "2024-12-07",
        customer: {
            name: "David Brown",
            email: "david.b@email.com",
            phone: "+1 (555) 567-8901"
        },
        vehicle: {
            name: "Audi RS e-tron GT",
            category: "Electric",
            image: "/images/car4.jpg"
        },
        pickup: {
            location: "Downtown Office",
            date: "2024-12-11",
            time: "8:00 AM"
        },
        dropoff: {
            location: "Airport Terminal 3",
            date: "2024-12-11",
            time: "8:00 PM"
        },
        status: "cancelled",
        amount: 220,
        paymentStatus: "refunded",
        duration: "1 day"
    },
    {
        id: "BK-2024-006",
        bookingDate: "2024-12-10",
        customer: {
            name: "Lisa Anderson",
            email: "lisa.a@email.com",
            phone: "+1 (555) 678-9012"
        },
        vehicle: {
            name: "Lamborghini Huracán",
            category: "Sports",
            image: "/images/car5.jpg"
        },
        pickup: {
            location: "Luxury Hotel",
            date: "2024-12-16",
            time: "3:00 PM"
        },
        dropoff: {
            location: "Luxury Hotel",
            date: "2024-12-17",
            time: "3:00 PM"
        },
        status: "confirmed",
        amount: 600,
        paymentStatus: "paid",
        duration: "1 day"
    },
    {
        id: "BK-2024-007",
        bookingDate: "2024-12-09",
        customer: {
            name: "Robert Taylor",
            email: "robert.t@email.com",
            phone: "+1 (555) 789-0123"
        },
        vehicle: {
            name: "Rolls-Royce Cullinan",
            category: "Luxury",
            image: "/images/car6.jpg"
        },
        pickup: {
            location: "Private Residence",
            date: "2024-12-22",
            time: "10:00 AM"
        },
        dropoff: {
            location: "Private Residence",
            date: "2024-12-29",
            time: "10:00 AM"
        },
        status: "confirmed",
        amount: 5600,
        paymentStatus: "paid",
        duration: "7 days"
    },
    {
        id: "BK-2024-008",
        bookingDate: "2024-12-10",
        customer: {
            name: "Jennifer Martinez",
            email: "jennifer.m@email.com",
            phone: "+1 (555) 890-1234"
        },
        vehicle: {
            name: "Range Rover Autobiography",
            category: "SUV",
            image: "/images/car8.jpg"
        },
        pickup: {
            location: "City Center",
            date: "2024-12-13",
            time: "1:00 PM"
        },
        dropoff: {
            location: "Airport Terminal 1",
            date: "2024-12-16",
            time: "4:00 PM"
        },
        status: "active",
        amount: 840,
        paymentStatus: "paid",
        duration: "3 days"
    }
];

export default function BookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>(dummyBookings);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

    const { isOpen, onOpen, onClose } = useDisclosure();

    const itemsPerPage = 10;

    const getStatusColor = (status: string) => {
        switch (status) {
            case "confirmed": return "primary";
            case "active": return "success";
            case "completed": return "default";
            case "pending": return "warning";
            case "cancelled": return "danger";
            default: return "default";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "confirmed": return <CheckCircle2 className="w-3 h-3" />;
            case "active": return <Clock className="w-3 h-3" />;
            case "completed": return <CheckCircle2 className="w-3 h-3" />;
            case "pending": return <AlertCircle className="w-3 h-3" />;
            case "cancelled": return <XCircle className="w-3 h-3" />;
            default: return null;
        }
    };

    const filteredBookings = bookings.filter((booking) => {
        const matchesSearch =
            booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.vehicle.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || booking.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
    const paginatedBookings = filteredBookings.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleViewDetails = (booking: Booking) => {
        setSelectedBooking(booking);
        onOpen();
    };

    const handleUpdateStatus = (newStatus: string) => {
        if (selectedBooking) {
            setBookings(bookings.map(b =>
                b.id === selectedBooking.id
                    ? { ...b, status: newStatus as Booking["status"] }
                    : b
            ));
            setSelectedBooking({ ...selectedBooking, status: newStatus as Booking["status"] });
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold font-[family-name:var(--font-outfit)] mb-2">
                    Booking <span className="text-primary-500">Management</span>
                </h1>
                <p className="text-foreground/60">Track and manage all customer bookings</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                    { label: "Total", count: bookings.length, color: "from-blue-500 to-indigo-600" },
                    { label: "Pending", count: bookings.filter(b => b.status === "pending").length, color: "from-yellow-500 to-orange-600" },
                    { label: "Confirmed", count: bookings.filter(b => b.status === "confirmed").length, color: "from-purple-500 to-pink-600" },
                    { label: "Active", count: bookings.filter(b => b.status === "active").length, color: "from-green-500 to-emerald-600" },
                    { label: "Completed", count: bookings.filter(b => b.status === "completed").length, color: "from-gray-500 to-slate-600" },
                ].map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-strong rounded-xl p-4 border border-white/10"
                    >
                        <p className="text-sm text-foreground/60 mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold">{stat.count}</p>
                    </motion.div>
                ))}
            </div>

            {/* Filters */}
            <div className="glass-strong rounded-2xl p-6 border border-white/10">
                <div className="flex flex-col md:flex-row gap-4">
                    <Input
                        placeholder="Search by ID, customer, or vehicle..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        startContent={<Search className="w-4 h-4 text-foreground/50" />}
                        classNames={{
                            inputWrapper: "bg-white/5 border-white/10",
                        }}
                        className="md:w-96"
                        isClearable
                    />

                    <div className="flex gap-2 flex-wrap">
                        {["all", "pending", "confirmed", "active", "completed", "cancelled"].map((status) => (
                            <Button
                                key={status}
                                size="sm"
                                variant={statusFilter === status ? "solid" : "flat"}
                                color={statusFilter === status ? "primary" : "default"}
                                onPress={() => setStatusFilter(status)}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bookings Table */}
            <div className="glass-strong rounded-2xl border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5">
                            <tr className="border-b border-white/5">
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Booking ID</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Customer</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Vehicle</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Pickup</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Duration</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Amount</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Status</th>
                                <th className="text-right py-4 px-6 text-sm font-semibold text-foreground/70">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedBookings.map((booking, index) => (
                                <motion.tr
                                    key={booking.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.03 }}
                                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                >
                                    <td className="py-4 px-6">
                                        <span className="text-sm font-mono font-medium">{booking.id}</span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div>
                                            <p className="text-sm font-medium">{booking.customer.name}</p>
                                            <p className="text-xs text-foreground/50">{booking.customer.email}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={booking.vehicle.image}
                                                alt={booking.vehicle.name}
                                                className="w-12 h-12 rounded-lg object-cover"
                                            />
                                            <div>
                                                <p className="text-sm font-medium">{booking.vehicle.name}</p>
                                                <p className="text-xs text-foreground/50">{booking.vehicle.category}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <p className="text-sm">{booking.pickup.date}</p>
                                        <p className="text-xs text-foreground/50">{booking.pickup.time}</p>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="text-sm">{booking.duration}</span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="text-sm font-semibold">${booking.amount}</span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <Chip
                                            color={getStatusColor(booking.status)}
                                            variant="flat"
                                            size="sm"
                                            startContent={getStatusIcon(booking.status)}
                                        >
                                            {booking.status}
                                        </Chip>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <Button
                                            size="sm"
                                            variant="flat"
                                            color="primary"
                                            startContent={<Eye className="w-3 h-3" />}
                                            onPress={() => handleViewDetails(booking)}
                                        >
                                            View
                                        </Button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center">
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

            {/* Booking Details Modal */}
            <Modal
                isOpen={isOpen}
                onClose={onClose}
                size="3xl"
                scrollBehavior="inside"
                classNames={{
                    base: "glass-strong border border-white/10",
                    backdrop: "bg-black/50 backdrop-blur-sm"
                }}
            >
                <ModalContent>
                    {selectedBooking && (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h2 className="text-2xl font-bold">Booking Details</h2>
                                <p className="text-sm text-foreground/60 font-normal">{selectedBooking.id}</p>
                            </ModalHeader>
                            <ModalBody className="gap-6">
                                {/* Customer Info */}
                                <div className="glass rounded-xl p-4 border border-white/10">
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        Customer Information
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <p className="text-foreground/60">Name</p>
                                            <p className="font-medium">{selectedBooking.customer.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/60">Email</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <Mail className="w-3 h-3" />
                                                {selectedBooking.customer.email}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/60">Phone</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <Phone className="w-3 h-3" />
                                                {selectedBooking.customer.phone}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Vehicle Info */}
                                <div className="glass rounded-xl p-4 border border-white/10">
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <Car className="w-4 h-4" />
                                        Vehicle Details
                                    </h3>
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={selectedBooking.vehicle.image}
                                            alt={selectedBooking.vehicle.name}
                                            className="w-24 h-24 rounded-lg object-cover"
                                        />
                                        <div>
                                            <p className="font-semibold text-lg">{selectedBooking.vehicle.name}</p>
                                            <Chip size="sm" variant="flat" color="primary">
                                                {selectedBooking.vehicle.category}
                                            </Chip>
                                        </div>
                                    </div>
                                </div>

                                {/* Booking Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="glass rounded-xl p-4 border border-white/10">
                                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-green-500" />
                                            Pickup
                                        </h3>
                                        <div className="space-y-2 text-sm">
                                            <div>
                                                <p className="text-foreground/60">Location</p>
                                                <p className="font-medium">{selectedBooking.pickup.location}</p>
                                            </div>
                                            <div>
                                                <p className="text-foreground/60">Date & Time</p>
                                                <p className="font-medium">{selectedBooking.pickup.date} at {selectedBooking.pickup.time}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="glass rounded-xl p-4 border border-white/10">
                                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-red-500" />
                                            Drop-off
                                        </h3>
                                        <div className="space-y-2 text-sm">
                                            <div>
                                                <p className="text-foreground/60">Location</p>
                                                <p className="font-medium">{selectedBooking.dropoff.location}</p>
                                            </div>
                                            <div>
                                                <p className="text-foreground/60">Date & Time</p>
                                                <p className="font-medium">{selectedBooking.dropoff.date} at {selectedBooking.dropoff.time}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Info */}
                                <div className="glass rounded-xl p-4 border border-white/10">
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <DollarSign className="w-4 h-4" />
                                        Payment Information
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                                        <div>
                                            <p className="text-foreground/60">Total Amount</p>
                                            <p className="font-bold text-2xl text-primary-500">${selectedBooking.amount}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/60">Duration</p>
                                            <p className="font-medium">{selectedBooking.duration}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/60">Payment Status</p>
                                            <Chip
                                                size="sm"
                                                color={selectedBooking.paymentStatus === "paid" ? "success" : selectedBooking.paymentStatus === "pending" ? "warning" : "default"}
                                                variant="flat"
                                            >
                                                {selectedBooking.paymentStatus}
                                            </Chip>
                                        </div>
                                    </div>
                                </div>

                                {/* Status Update */}
                                <div className="glass rounded-xl p-4 border border-white/10">
                                    <h3 className="font-semibold mb-3">Update Status</h3>
                                    <Select
                                        label="Booking Status"
                                        selectedKeys={[selectedBooking.status]}
                                        onChange={(e) => handleUpdateStatus(e.target.value)}
                                    >
                                        <SelectItem key="pending" value="pending">Pending</SelectItem>
                                        <SelectItem key="confirmed" value="confirmed">Confirmed</SelectItem>
                                        <SelectItem key="active" value="active">Active</SelectItem>
                                        <SelectItem key="completed" value="completed">Completed</SelectItem>
                                        <SelectItem key="cancelled" value="cancelled">Cancelled</SelectItem>
                                    </Select>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onClose}>
                                    Close
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
