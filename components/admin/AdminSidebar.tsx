"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    Car,
    CalendarDays,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    ShieldCheck,
    Bell
} from "lucide-react";
import { useState, useEffect } from "react";
import { Button, Avatar, Badge, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@nextui-org/react";

export default function AdminSidebar({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    // Check generic auth state (mock)
    useEffect(() => {
        // In a real app, check session here
        if (window.innerWidth < 1024) {
            setIsSidebarOpen(false);
            setIsMobile(true);
        }
    }, []);

    // Exclude sidebar for auth pages
    if (pathname === '/admin/login' || pathname === '/admin') {
        return <>{children}</>;
    }

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
        { name: "Fleet Management", icon: Car, path: "/admin/cars" },
        { name: "Bookings", icon: CalendarDays, path: "/admin/bookings" },
        { name: "Users", icon: Users, path: "/admin/users" },
        { name: "Settings", icon: Settings, path: "/admin/settings" },
    ];

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="min-h-screen bg-background text-foreground flex">
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isMobile && isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                animate={{
                    width: isSidebarOpen ? 280 : 80,
                    transition: { type: "spring", stiffness: 300, damping: 30 }
                }}
                className={`fixed lg:sticky top-0 h-screen z-50 glass border-r border-white/10 flex flex-col justify-between overflow-hidden ${!isSidebarOpen && isMobile ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'
                    }`}
            >
                <div>
                    {/* Logo Area */}
                    <div className={`h-20 flex items-center ${isSidebarOpen ? 'px-8 justify-between' : 'justify-center'} border-b border-white/5`}>
                        {isSidebarOpen ? (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center shadow-lg relative overflow-hidden group p-1.5">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <Image
                                        src="/logo/logo.png"
                                        alt="Logo"
                                        width={32}
                                        height={32}
                                        className="relative z-10 object-contain"
                                    />
                                </div>
                                <span className="text-xl font-bold font-[family-name:var(--font-outfit)] tracking-tight">Admin<span className="text-primary-500">Panel</span></span>
                            </div>
                        ) : (
                            <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center relative overflow-hidden group p-1.5">
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <Image
                                    src="/logo/logo.png"
                                    alt="Logo"
                                    width={32}
                                    height={32}
                                    className="relative z-10 object-contain"
                                />
                            </div>
                        )}
                    </div>

                    {/* Navigation */}
                    <nav className="p-4 space-y-2 mt-4">
                        {menuItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link key={item.path} href={item.path} className="block">
                                    <div
                                        className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${isActive
                                            ? 'bg-primary-500/10 text-primary-500'
                                            : 'text-foreground/60 hover:text-foreground hover:bg-white/5'
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                                            />
                                        )}
                                        <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-primary-500' : 'text-foreground/50 group-hover:text-foreground'}`} />
                                        {isSidebarOpen && (
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="font-medium whitespace-nowrap"
                                            >
                                                {item.name}
                                            </motion.span>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* User Profile */}
                <div className="p-4 border-t border-white/5">
                    <div className={`flex items-center gap-4 ${isSidebarOpen ? 'p-3 rounded-xl bg-white/5 border border-white/5' : 'justify-center'}`}>
                        <Avatar
                            src="https://i.pravatar.cc/150?u=admin"
                            size="sm"
                            isBordered
                            color="primary"
                        />
                        {isSidebarOpen && (
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-semibold truncate">Alexander Doe</p>
                                <p className="text-xs text-foreground/50 truncate">Super Admin</p>
                            </div>
                        )}
                        {isSidebarOpen && (
                            <Button isIconOnly size="sm" variant="light" className="text-danger">
                                <LogOut className="w-4 h-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="h-20 sticky top-0 z-30 glass border-b border-white/10 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button isIconOnly variant="light" onClick={toggleSidebar}>
                            {isSidebarOpen ? <Menu className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>
                        {/* Breadcrumbs could go here */}
                        <h2 className="text-lg font-semibold text-foreground/80 md:block hidden">
                            {menuItems.find(i => i.path === pathname)?.name || "Dashboard"}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Dropdown placement="bottom-end">
                            <DropdownTrigger>
                                <Button isIconOnly variant="light" className="relative">
                                    <Badge content="3" color="danger" shape="circle" size="sm">
                                        <Bell className="w-5 h-5 text-foreground/70" />
                                    </Badge>
                                </Button>
                            </DropdownTrigger>
                            <DropdownMenu aria-label="Notifications" className="w-80">
                                <DropdownItem key="1" description="2 minutes ago">New Booking Request</DropdownItem>
                                <DropdownItem key="2" description="1 hour ago">Car #4 Maintenance Due</DropdownItem>
                                <DropdownItem key="3" description="5 hours ago">New User Registered</DropdownItem>
                            </DropdownMenu>
                        </Dropdown>

                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs font-mono font-medium text-foreground/60">SYSTEM ONLINE</span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-8 flex-1 overflow-y-auto overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
