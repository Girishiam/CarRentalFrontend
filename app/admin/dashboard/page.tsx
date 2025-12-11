"use client";

import { motion } from "framer-motion";
import {
    TrendingUp,
    Car,
    Users,
    DollarSign,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    CheckCircle2,
    XCircle,
    AlertCircle
} from "lucide-react";
import { Card, CardBody, Progress, Chip } from "@nextui-org/react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from "recharts";

const revenueData = [
    { month: "Jan", revenue: 45000, bookings: 120 },
    { month: "Feb", revenue: 52000, bookings: 145 },
    { month: "Mar", revenue: 48000, bookings: 132 },
    { month: "Apr", revenue: 61000, bookings: 168 },
    { month: "May", revenue: 55000, bookings: 152 },
    { month: "Jun", revenue: 67000, bookings: 189 },
];

const fleetStatus = [
    { name: "Available", value: 45, color: "#10b981" },
    { name: "Rented", value: 32, color: "#3b82f6" },
    { name: "Maintenance", value: 8, color: "#f59e0b" },
    { name: "Reserved", value: 15, color: "#8b5cf6" },
];

const recentBookings = [
    { id: "BK-2024-001", customer: "John Doe", car: "Tesla Model S", status: "active", amount: "$450" },
    { id: "BK-2024-002", customer: "Sarah Smith", car: "Porsche 911", status: "pending", amount: "$680" },
    { id: "BK-2024-003", customer: "Mike Johnson", car: "BMW M4", status: "completed", amount: "$320" },
    { id: "BK-2024-004", customer: "Emma Wilson", car: "Mercedes G63", status: "active", amount: "$550" },
    { id: "BK-2024-005", customer: "David Brown", car: "Audi RS e-tron", status: "cancelled", amount: "$420" },
];

export default function AdminDashboard() {
    const stats = [
        {
            title: "Total Revenue",
            value: "$328,500",
            change: "+12.5%",
            trend: "up",
            icon: DollarSign,
            color: "from-green-500 to-emerald-600"
        },
        {
            title: "Total Bookings",
            value: "906",
            change: "+8.2%",
            trend: "up",
            icon: Calendar,
            color: "from-blue-500 to-indigo-600"
        },
        {
            title: "Active Users",
            value: "1,284",
            change: "+15.3%",
            trend: "up",
            icon: Users,
            color: "from-purple-500 to-pink-600"
        },
        {
            title: "Fleet Size",
            value: "100",
            change: "+5",
            trend: "up",
            icon: Car,
            color: "from-orange-500 to-red-600"
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "success";
            case "pending": return "warning";
            case "completed": return "primary";
            case "cancelled": return "danger";
            default: return "default";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "active": return <Clock className="w-3 h-3" />;
            case "pending": return <AlertCircle className="w-3 h-3" />;
            case "completed": return <CheckCircle2 className="w-3 h-3" />;
            case "cancelled": return <XCircle className="w-3 h-3" />;
            default: return null;
        }
    };

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold font-[family-name:var(--font-outfit)] mb-2">
                    Dashboard <span className="text-primary-500">Overview</span>
                </h1>
                <p className="text-foreground/60">Welcome back! Here's what's happening with your business today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="glass-strong border border-white/10">
                            <CardBody className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                                        <stat.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className={`flex items-center gap-1 text-sm font-semibold ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                                        }`}>
                                        {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                        {stat.change}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                                <p className="text-sm text-foreground/60">{stat.title}</p>
                            </CardBody>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2"
                >
                    <Card className="glass-strong border border-white/10">
                        <CardBody className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-lg font-bold mb-1">Revenue Overview</h3>
                                    <p className="text-sm text-foreground/60">Monthly revenue and bookings</p>
                                </div>
                                <Chip color="success" variant="flat" size="sm">
                                    +12.5% vs last period
                                </Chip>
                            </div>
                            <ResponsiveContainer width="100%" height={300}>
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                    <XAxis dataKey="month" stroke="#888" />
                                    <YAxis stroke="#888" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(0,0,0,0.8)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '12px'
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#3b82f6"
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardBody>
                    </Card>
                </motion.div>

                {/* Fleet Status */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="glass-strong border border-white/10">
                        <CardBody className="p-6">
                            <h3 className="text-lg font-bold mb-6">Fleet Status</h3>
                            <ResponsiveContainer width="100%" height={200}>
                                <PieChart>
                                    <Pie
                                        data={fleetStatus}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {fleetStatus.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="space-y-3 mt-4">
                                {fleetStatus.map((item) => (
                                    <div key={item.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span className="text-sm text-foreground/70">{item.name}</span>
                                        </div>
                                        <span className="text-sm font-semibold">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>

            {/* Recent Bookings */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <Card className="glass-strong border border-white/10">
                    <CardBody className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold">Recent Bookings</h3>
                            <button className="text-sm text-primary-500 hover:text-primary-400 font-medium">
                                View All
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-white/5">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Booking ID</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Customer</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Vehicle</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-foreground/70">Status</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-foreground/70">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentBookings.map((booking, index) => (
                                        <motion.tr
                                            key={booking.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.7 + index * 0.05 }}
                                            className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                        >
                                            <td className="py-4 px-4">
                                                <span className="text-sm font-mono font-medium">{booking.id}</span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className="text-sm">{booking.customer}</span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className="text-sm text-foreground/70">{booking.car}</span>
                                            </td>
                                            <td className="py-4 px-4">
                                                <Chip
                                                    color={getStatusColor(booking.status)}
                                                    variant="flat"
                                                    size="sm"
                                                    startContent={getStatusIcon(booking.status)}
                                                >
                                                    {booking.status}
                                                </Chip>
                                            </td>
                                            <td className="py-4 px-4 text-right">
                                                <span className="text-sm font-semibold">{booking.amount}</span>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardBody>
                </Card>
            </motion.div>
        </div>
    );
}
