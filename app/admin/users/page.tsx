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
    Avatar,
    Tabs,
    Tab
} from "@nextui-org/react";
import {
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Shield,
    UserPlus,
    Users as UsersIcon
} from "lucide-react";

interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    joinDate: string;
    totalBookings: number;
    totalSpent: number;
    status: "active" | "inactive" | "suspended";
    role: "customer" | "admin";
    avatar: string;
    lastBooking?: string;
}

interface Admin {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: "super_admin" | "admin" | "manager";
    permissions: string[];
    joinDate: string;
    status: "active" | "inactive";
    avatar: string;
    lastLogin?: string;
}

const dummyUsers: User[] = [
    {
        id: "USR-001",
        name: "John Doe",
        email: "john.doe@email.com",
        phone: "+1 (555) 123-4567",
        address: "123 Main St, New York, NY 10001",
        joinDate: "2024-01-15",
        totalBookings: 12,
        totalSpent: 4850,
        status: "active",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=john",
        lastBooking: "2024-12-10"
    },
    {
        id: "USR-002",
        name: "Sarah Smith",
        email: "sarah.smith@email.com",
        phone: "+1 (555) 234-5678",
        address: "456 Oak Ave, Los Angeles, CA 90001",
        joinDate: "2024-02-20",
        totalBookings: 8,
        totalSpent: 3200,
        status: "active",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=sarah",
        lastBooking: "2024-12-09"
    },
    {
        id: "USR-003",
        name: "Mike Johnson",
        email: "mike.j@email.com",
        phone: "+1 (555) 345-6789",
        address: "789 Pine Rd, Chicago, IL 60601",
        joinDate: "2024-03-10",
        totalBookings: 15,
        totalSpent: 6750,
        status: "active",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=mike",
        lastBooking: "2024-12-08"
    },
    {
        id: "USR-004",
        name: "Emma Wilson",
        email: "emma.wilson@email.com",
        phone: "+1 (555) 456-7890",
        address: "321 Elm St, Miami, FL 33101",
        joinDate: "2024-04-05",
        totalBookings: 5,
        totalSpent: 2100,
        status: "active",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=emma",
        lastBooking: "2024-12-10"
    },
    {
        id: "USR-005",
        name: "David Brown",
        email: "david.b@email.com",
        phone: "+1 (555) 567-8901",
        address: "654 Maple Dr, Seattle, WA 98101",
        joinDate: "2024-05-12",
        totalBookings: 3,
        totalSpent: 980,
        status: "inactive",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=david",
        lastBooking: "2024-10-15"
    },
    {
        id: "USR-006",
        name: "Lisa Anderson",
        email: "lisa.a@email.com",
        phone: "+1 (555) 678-9012",
        address: "987 Cedar Ln, Boston, MA 02101",
        joinDate: "2024-06-18",
        totalBookings: 20,
        totalSpent: 12400,
        status: "active",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=lisa",
        lastBooking: "2024-12-11"
    },
    {
        id: "USR-007",
        name: "Robert Taylor",
        email: "robert.t@email.com",
        phone: "+1 (555) 789-0123",
        address: "147 Birch St, Austin, TX 78701",
        joinDate: "2024-07-22",
        totalBookings: 7,
        totalSpent: 3850,
        status: "active",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=robert",
        lastBooking: "2024-12-09"
    },
    {
        id: "USR-008",
        name: "Jennifer Martinez",
        email: "jennifer.m@email.com",
        phone: "+1 (555) 890-1234",
        address: "258 Spruce Ave, Denver, CO 80201",
        joinDate: "2024-08-30",
        totalBookings: 4,
        totalSpent: 1620,
        status: "suspended",
        role: "customer",
        avatar: "https://i.pravatar.cc/150?u=jennifer",
        lastBooking: "2024-11-20"
    }
];

const dummyAdmins: Admin[] = [
    {
        id: "ADM-001",
        name: "Alexander Doe",
        email: "admin@coolbreeze.com",
        phone: "+1 (555) 100-0001",
        role: "super_admin",
        permissions: ["all"],
        joinDate: "2023-01-01",
        status: "active",
        avatar: "https://i.pravatar.cc/150?u=admin",
        lastLogin: "2024-12-11 09:30 AM"
    },
    {
        id: "ADM-002",
        name: "Maria Garcia",
        email: "maria.garcia@coolbreeze.com",
        phone: "+1 (555) 100-0002",
        role: "admin",
        permissions: ["manage_bookings", "manage_fleet", "view_analytics"],
        joinDate: "2023-06-15",
        status: "active",
        avatar: "https://i.pravatar.cc/150?u=maria",
        lastLogin: "2024-12-11 08:15 AM"
    },
    {
        id: "ADM-003",
        name: "James Wilson",
        email: "james.wilson@coolbreeze.com",
        phone: "+1 (555) 100-0003",
        role: "manager",
        permissions: ["manage_bookings", "view_analytics"],
        joinDate: "2024-02-10",
        status: "active",
        avatar: "https://i.pravatar.cc/150?u=james",
        lastLogin: "2024-12-10 05:45 PM"
    },
    {
        id: "ADM-004",
        name: "Sophie Chen",
        email: "sophie.chen@coolbreeze.com",
        phone: "+1 (555) 100-0004",
        role: "manager",
        permissions: ["manage_fleet", "view_analytics"],
        joinDate: "2024-04-20",
        status: "active",
        avatar: "https://i.pravatar.cc/150?u=sophie",
        lastLogin: "2024-12-11 07:20 AM"
    }
];

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>(dummyUsers);
    const [admins, setAdmins] = useState<Admin[]>(dummyAdmins);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);
    const [activeTab, setActiveTab] = useState("customers");

    const { isOpen, onOpen, onClose } = useDisclosure();
    const { isOpen: isAdminOpen, onOpen: onAdminOpen, onClose: onAdminClose } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure();

    const itemsPerPage = 10;

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "success";
            case "inactive": return "warning";
            case "suspended": return "danger";
            default: return "default";
        }
    };

    const getRoleColor = (role: string) => {
        switch (role) {
            case "super_admin": return "danger";
            case "admin": return "primary";
            case "manager": return "secondary";
            default: return "default";
        }
    };

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || user.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const filteredAdmins = admins.filter((admin) => {
        const matchesSearch =
            admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            admin.email.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
    });

    const totalPages = Math.ceil(
        (activeTab === "customers" ? filteredUsers.length : filteredAdmins.length) / itemsPerPage
    );

    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const paginatedAdmins = filteredAdmins.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleViewUser = (user: User) => {
        setSelectedUser(user);
        onOpen();
    };

    const handleViewAdmin = (admin: Admin) => {
        setSelectedAdmin(admin);
        onAdminOpen();
    };

    const handleAddAdmin = () => {
        setSelectedAdmin(null);
        onAdminOpen();
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-[family-name:var(--font-outfit)] mb-2">
                        User <span className="text-primary-500">Management</span>
                    </h1>
                    <p className="text-foreground/60">Manage customers and admin users</p>
                </div>
                {activeTab === "admins" && (
                    <Button
                        color="primary"
                        size="lg"
                        startContent={<UserPlus className="w-5 h-5" />}
                        className="bg-gradient-to-r from-primary-500 to-indigo-600 font-semibold"
                        onPress={handleAddAdmin}
                    >
                        Add New Admin
                    </Button>
                )}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-strong rounded-xl p-4 border border-white/10"
                >
                    <p className="text-sm text-foreground/60 mb-1">Total Customers</p>
                    <p className="text-3xl font-bold">{users.length}</p>
                    <p className="text-xs text-green-500 mt-1">+12 this month</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-strong rounded-xl p-4 border border-white/10"
                >
                    <p className="text-sm text-foreground/60 mb-1">Active Users</p>
                    <p className="text-3xl font-bold">{users.filter(u => u.status === "active").length}</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-strong rounded-xl p-4 border border-white/10"
                >
                    <p className="text-sm text-foreground/60 mb-1">Total Admins</p>
                    <p className="text-3xl font-bold">{admins.length}</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-strong rounded-xl p-4 border border-white/10"
                >
                    <p className="text-sm text-foreground/60 mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold">${users.reduce((sum, u) => sum + u.totalSpent, 0).toLocaleString()}</p>
                </motion.div>
            </div>

            {/* Tabs */}
            <Tabs
                selectedKey={activeTab}
                onSelectionChange={(key) => {
                    setActiveTab(key as string);
                    setCurrentPage(1);
                }}
                color="primary"
                variant="underlined"
                classNames={{
                    tabList: "glass-strong rounded-xl p-2 border border-white/10",
                    cursor: "bg-primary-500",
                    tab: "px-6 py-3",
                }}
            >
                <Tab
                    key="customers"
                    title={
                        <div className="flex items-center gap-2">
                            <UsersIcon className="w-4 h-4" />
                            <span>Customers</span>
                        </div>
                    }
                />
                <Tab
                    key="admins"
                    title={
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            <span>Admins</span>
                        </div>
                    }
                />
            </Tabs>

            {/* Filters */}
            <div className="glass-strong rounded-2xl p-6 border border-white/10">
                <div className="flex flex-col md:flex-row gap-4">
                    <Input
                        placeholder={`Search ${activeTab}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        startContent={<Search className="w-4 h-4 text-foreground/50" />}
                        classNames={{
                            inputWrapper: "bg-white/5 border-white/10",
                        }}
                        className="md:w-96"
                        isClearable
                    />

                    {activeTab === "customers" && (
                        <div className="flex gap-2 flex-wrap">
                            {["all", "active", "inactive", "suspended"].map((status) => (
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
                    )}
                </div>
            </div>

            {/* Users/Admins Table */}
            <div className="glass-strong rounded-2xl border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5">
                            <tr className="border-b border-white/5">
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">
                                    {activeTab === "customers" ? "Customer" : "Admin"}
                                </th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Contact</th>
                                {activeTab === "customers" ? (
                                    <>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Bookings</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Total Spent</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Join Date</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Status</th>
                                    </>
                                ) : (
                                    <>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Role</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Last Login</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground/70">Status</th>
                                    </>
                                )}
                                <th className="text-right py-4 px-6 text-sm font-semibold text-foreground/70">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activeTab === "customers" ? (
                                paginatedUsers.map((user, index) => (
                                    <motion.tr
                                        key={user.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                    >
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <Avatar src={user.avatar} size="sm" />
                                                <div>
                                                    <p className="text-sm font-medium">{user.name}</p>
                                                    <p className="text-xs text-foreground/50">{user.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="text-sm">
                                                <p className="flex items-center gap-2 mb-1">
                                                    <Mail className="w-3 h-3" />
                                                    {user.email}
                                                </p>
                                                <p className="flex items-center gap-2 text-foreground/60">
                                                    <Phone className="w-3 h-3" />
                                                    {user.phone}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-sm font-semibold">{user.totalBookings}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-sm font-semibold text-green-500">${user.totalSpent}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-sm">{user.joinDate}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <Chip
                                                color={getStatusColor(user.status)}
                                                variant="flat"
                                                size="sm"
                                            >
                                                {user.status}
                                            </Chip>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <Button
                                                size="sm"
                                                variant="flat"
                                                color="primary"
                                                startContent={<Eye className="w-3 h-3" />}
                                                onPress={() => handleViewUser(user)}
                                            >
                                                View
                                            </Button>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                paginatedAdmins.map((admin, index) => (
                                    <motion.tr
                                        key={admin.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                    >
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <Avatar src={admin.avatar} size="sm" />
                                                <div>
                                                    <p className="text-sm font-medium">{admin.name}</p>
                                                    <p className="text-xs text-foreground/50">{admin.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="text-sm">
                                                <p className="flex items-center gap-2 mb-1">
                                                    <Mail className="w-3 h-3" />
                                                    {admin.email}
                                                </p>
                                                <p className="flex items-center gap-2 text-foreground/60">
                                                    <Phone className="w-3 h-3" />
                                                    {admin.phone}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <Chip
                                                color={getRoleColor(admin.role)}
                                                variant="flat"
                                                size="sm"
                                            >
                                                {admin.role.replace("_", " ")}
                                            </Chip>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-sm">{admin.lastLogin || "Never"}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <Chip
                                                color={getStatusColor(admin.status)}
                                                variant="flat"
                                                size="sm"
                                            >
                                                {admin.status}
                                            </Chip>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <Button
                                                size="sm"
                                                variant="flat"
                                                color="primary"
                                                startContent={<Eye className="w-3 h-3" />}
                                                onPress={() => handleViewAdmin(admin)}
                                            >
                                                View
                                            </Button>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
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

            {/* User Details Modal */}
            <Modal
                isOpen={isOpen}
                onClose={onClose}
                size="2xl"
                classNames={{
                    base: "glass-strong border border-white/10",
                    backdrop: "bg-black/50 backdrop-blur-sm"
                }}
            >
                <ModalContent>
                    {selectedUser && (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-3">
                                    <Avatar src={selectedUser.avatar} size="lg" />
                                    <div>
                                        <h2 className="text-2xl font-bold">{selectedUser.name}</h2>
                                        <p className="text-sm text-foreground/60 font-normal">{selectedUser.id}</p>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody className="gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Email</p>
                                        <p className="font-medium">{selectedUser.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Phone</p>
                                        <p className="font-medium">{selectedUser.phone}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm text-foreground/60 mb-1">Address</p>
                                        <p className="font-medium">{selectedUser.address}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Total Bookings</p>
                                        <p className="font-bold text-2xl">{selectedUser.totalBookings}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Total Spent</p>
                                        <p className="font-bold text-2xl text-green-500">${selectedUser.totalSpent}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Join Date</p>
                                        <p className="font-medium">{selectedUser.joinDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Status</p>
                                        <Chip color={getStatusColor(selectedUser.status)} variant="flat">
                                            {selectedUser.status}
                                        </Chip>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onClose}>
                                    Close
                                </Button>
                                <Button color="primary">Edit User</Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Admin Details Modal */}
            <Modal
                isOpen={isAdminOpen}
                onClose={onAdminClose}
                size="2xl"
                classNames={{
                    base: "glass-strong border border-white/10",
                    backdrop: "bg-black/50 backdrop-blur-sm"
                }}
            >
                <ModalContent>
                    {selectedAdmin ? (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-3">
                                    <Avatar src={selectedAdmin.avatar} size="lg" />
                                    <div>
                                        <h2 className="text-2xl font-bold">{selectedAdmin.name}</h2>
                                        <Chip color={getRoleColor(selectedAdmin.role)} variant="flat" size="sm">
                                            {selectedAdmin.role.replace("_", " ")}
                                        </Chip>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody className="gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Email</p>
                                        <p className="font-medium">{selectedAdmin.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Phone</p>
                                        <p className="font-medium">{selectedAdmin.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Join Date</p>
                                        <p className="font-medium">{selectedAdmin.joinDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground/60 mb-1">Last Login</p>
                                        <p className="font-medium">{selectedAdmin.lastLogin || "Never"}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm text-foreground/60 mb-2">Permissions</p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedAdmin.permissions.map((perm) => (
                                                <Chip key={perm} size="sm" variant="flat">
                                                    {perm.replace("_", " ")}
                                                </Chip>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onAdminClose}>
                                    Close
                                </Button>
                                <Button color="primary">Edit Admin</Button>
                            </ModalFooter>
                        </>
                    ) : (
                        <>
                            <ModalHeader>Add New Admin</ModalHeader>
                            <ModalBody className="gap-4">
                                <Input label="Full Name" placeholder="Enter admin name" required />
                                <Input label="Email" type="email" placeholder="admin@coolbreeze.com" required />
                                <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" required />
                                <Select label="Role" placeholder="Select role" required>
                                    <SelectItem key="admin" value="admin">Admin</SelectItem>
                                    <SelectItem key="manager" value="manager">Manager</SelectItem>
                                </Select>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onAdminClose}>
                                    Cancel
                                </Button>
                                <Button color="primary" className="bg-gradient-to-r from-primary-500 to-indigo-600">
                                    Add Admin
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
