"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Button,
    Input,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Select,
    SelectItem,
    Textarea,
    Chip,
    Pagination,
    useDisclosure
} from "@nextui-org/react";
import {
    Plus,
    Search,
    Edit,
    Trash2,
    Eye,
    DollarSign,
    Users as UsersIcon,
    Zap,
    Car as CarIcon
} from "lucide-react";
import { cars as initialCars } from "@/lib/cars";
import type { Car } from "@/lib/cars";

export default function FleetManagementPage() {
    const [cars, setCars] = useState<Car[]>(initialCars);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCar, setSelectedCar] = useState<Car | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    const { isOpen, onOpen, onClose } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure();

    const itemsPerPage = 8;
    const categories = ["All", "Luxury", "Sports", "SUV", "Electric"];

    // Filter cars
    const filteredCars = cars.filter((car) => {
        const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || car.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const totalPages = Math.ceil(filteredCars.length / itemsPerPage);
    const paginatedCars = filteredCars.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleAddCar = () => {
        setSelectedCar(null);
        setIsEditing(false);
        onOpen();
    };

    const handleEditCar = (car: Car) => {
        setSelectedCar(car);
        setIsEditing(true);
        onOpen();
    };

    const handleDeleteCar = (car: Car) => {
        setSelectedCar(car);
        onDeleteOpen();
    };

    const confirmDelete = () => {
        if (selectedCar) {
            setCars(cars.filter(c => c.id !== selectedCar.id));
            onDeleteClose();
        }
    };

    const handleSaveCar = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const carData: Car = {
            id: isEditing && selectedCar ? selectedCar.id : String(Date.now()),
            name: formData.get("name") as string,
            description: formData.get("description") as string,
            category: formData.get("category") as string,
            image: formData.get("image") as string || "/images/car1.jpg",
            price: Number(formData.get("price")),
            rating: Number(formData.get("rating")) || 5.0,
            passengers: Number(formData.get("passengers")),
            transmission: formData.get("transmission") as string,
            fuelType: formData.get("fuelType") as string,
            featured: formData.get("featured") === "on",
        };

        if (isEditing && selectedCar) {
            setCars(cars.map(c => c.id === selectedCar.id ? carData : c));
        } else {
            setCars([...cars, carData]);
        }

        onClose();
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold font-[family-name:var(--font-outfit)] mb-2">
                        Fleet <span className="text-primary-500">Management</span>
                    </h1>
                    <p className="text-foreground/60">Manage your vehicle inventory</p>
                </div>
                <Button
                    color="primary"
                    size="lg"
                    startContent={<Plus className="w-5 h-5" />}
                    className="bg-gradient-to-r from-primary-500 to-indigo-600 font-semibold"
                    onPress={handleAddCar}
                >
                    Add New Vehicle
                </Button>
            </div>

            {/* Filters */}
            <div className="glass-strong rounded-2xl p-6 border border-white/10">
                <div className="flex flex-col md:flex-row gap-4">
                    <Input
                        placeholder="Search vehicles..."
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
                        {categories.map((cat) => (
                            <Button
                                key={cat}
                                size="sm"
                                variant={selectedCategory === cat ? "solid" : "flat"}
                                color={selectedCategory === cat ? "primary" : "default"}
                                onPress={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                    {paginatedCars.map((car, index) => (
                        <motion.div
                            key={car.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-strong rounded-2xl overflow-hidden border border-white/10 group hover:border-primary-500/50 transition-all duration-300"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={car.image}
                                    alt={car.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                {car.featured && (
                                    <Chip
                                        color="warning"
                                        variant="flat"
                                        size="sm"
                                        className="absolute top-3 right-3"
                                    >
                                        Featured
                                    </Chip>
                                )}
                            </div>

                            <div className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">{car.name}</h3>
                                        <Chip size="sm" variant="flat" color="primary">
                                            {car.category}
                                        </Chip>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-primary-500">${car.price}</p>
                                        <p className="text-xs text-foreground/50">/day</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-2 my-4 text-xs">
                                    <div className="flex items-center gap-1 text-foreground/60">
                                        <UsersIcon className="w-3 h-3" />
                                        <span>{car.passengers}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-foreground/60">
                                        <Zap className="w-3 h-3" />
                                        <span>{car.transmission}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-foreground/60">
                                        <CarIcon className="w-3 h-3" />
                                        <span>{car.fuelType}</span>
                                    </div>
                                </div>

                                <div className="flex gap-2 mt-4">
                                    <Button
                                        size="sm"
                                        variant="flat"
                                        color="primary"
                                        className="flex-1"
                                        startContent={<Edit className="w-3 h-3" />}
                                        onPress={() => handleEditCar(car)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="flat"
                                        color="danger"
                                        isIconOnly
                                        onPress={() => handleDeleteCar(car)}
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-8">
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

            {/* Add/Edit Modal */}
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
                    <form onSubmit={handleSaveCar}>
                        <ModalHeader className="flex flex-col gap-1">
                            <h2 className="text-2xl font-bold">
                                {isEditing ? "Edit Vehicle" : "Add New Vehicle"}
                            </h2>
                        </ModalHeader>
                        <ModalBody className="gap-4">
                            <Input
                                label="Vehicle Name"
                                name="name"
                                placeholder="e.g., Tesla Model S Plaid"
                                defaultValue={selectedCar?.name}
                                required
                            />
                            <Textarea
                                label="Description"
                                name="description"
                                placeholder="Detailed description of the vehicle..."
                                defaultValue={selectedCar?.description}
                                required
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <Select
                                    label="Category"
                                    name="category"
                                    placeholder="Select category"
                                    defaultSelectedKeys={selectedCar ? [selectedCar.category] : []}
                                    required
                                >
                                    {categories.filter(c => c !== "All").map((cat) => (
                                        <SelectItem key={cat} value={cat}>
                                            {cat}
                                        </SelectItem>
                                    ))}
                                </Select>
                                <Input
                                    label="Price per Day"
                                    name="price"
                                    type="number"
                                    placeholder="250"
                                    defaultValue={selectedCar?.price.toString()}
                                    startContent={<DollarSign className="w-4 h-4" />}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <Input
                                    label="Passengers"
                                    name="passengers"
                                    type="number"
                                    placeholder="5"
                                    defaultValue={selectedCar?.passengers.toString()}
                                    required
                                />
                                <Select
                                    label="Transmission"
                                    name="transmission"
                                    placeholder="Select"
                                    defaultSelectedKeys={selectedCar ? [selectedCar.transmission] : []}
                                    required
                                >
                                    <SelectItem key="Auto" value="Auto">Auto</SelectItem>
                                    <SelectItem key="Manual" value="Manual">Manual</SelectItem>
                                    <SelectItem key="PDK" value="PDK">PDK</SelectItem>
                                </Select>
                                <Select
                                    label="Fuel Type"
                                    name="fuelType"
                                    placeholder="Select"
                                    defaultSelectedKeys={selectedCar ? [selectedCar.fuelType] : []}
                                    required
                                >
                                    <SelectItem key="Electric" value="Electric">Electric</SelectItem>
                                    <SelectItem key="Petrol" value="Petrol">Petrol</SelectItem>
                                    <SelectItem key="Diesel" value="Diesel">Diesel</SelectItem>
                                    <SelectItem key="Hybrid" value="Hybrid">Hybrid</SelectItem>
                                </Select>
                            </div>
                            <Input
                                label="Image URL"
                                name="image"
                                placeholder="/images/car1.jpg"
                                defaultValue={selectedCar?.image}
                            />
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="featured"
                                    defaultChecked={selectedCar?.featured}
                                    className="w-4 h-4 rounded border-white/20 bg-white/5"
                                />
                                <span className="text-sm">Mark as Featured</span>
                            </label>
                        </ModalBody>
                        <ModalFooter>
                            <Button variant="flat" onPress={onClose}>
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                color="primary"
                                className="bg-gradient-to-r from-primary-500 to-indigo-600"
                            >
                                {isEditing ? "Update Vehicle" : "Add Vehicle"}
                            </Button>
                        </ModalFooter>
                    </form>
                </ModalContent>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteOpen}
                onClose={onDeleteClose}
                size="sm"
                classNames={{
                    base: "glass-strong border border-white/10",
                    backdrop: "bg-black/50 backdrop-blur-sm"
                }}
            >
                <ModalContent>
                    <ModalHeader>Confirm Deletion</ModalHeader>
                    <ModalBody>
                        <p>Are you sure you want to delete <strong>{selectedCar?.name}</strong>?</p>
                        <p className="text-sm text-foreground/60">This action cannot be undone.</p>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="flat" onPress={onDeleteClose}>
                            Cancel
                        </Button>
                        <Button color="danger" onPress={confirmDelete}>
                            Delete
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </div>
    );
}
