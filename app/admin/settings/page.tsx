"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Button,
    Input,
    Switch,
    Select,
    SelectItem,
    Textarea,
    Card,
    CardBody,
    Tabs,
    Tab,
    Divider
} from "@nextui-org/react";
import {
    Settings as SettingsIcon,
    Bell,
    Lock,
    Globe,
    DollarSign,
    Mail,
    Smartphone,
    Shield,
    Database,
    Palette,
    Save
} from "lucide-react";

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        // General Settings
        siteName: "Cool Breeze Car Rental",
        siteEmail: "contact@coolbreeze.com",
        sitePhone: "+1 (555) 000-0000",
        siteAddress: "123 Luxury Drive, Beverly Hills, CA 90210",
        timezone: "America/Los_Angeles",
        currency: "USD",
        language: "en",

        // Notification Settings
        emailNotifications: true,
        smsNotifications: true,
        bookingAlerts: true,
        paymentAlerts: true,
        maintenanceAlerts: true,
        marketingEmails: false,

        // Booking Settings
        minBookingDuration: "1",
        maxBookingDuration: "30",
        advanceBookingDays: "90",
        cancellationHours: "24",
        securityDeposit: "500",
        lateFeePerHour: "50",

        // Payment Settings
        stripeEnabled: true,
        paypalEnabled: true,
        cashEnabled: true,
        taxRate: "8.5",
        processingFee: "2.5",

        // Security Settings
        twoFactorAuth: true,
        sessionTimeout: "30",
        passwordExpiry: "90",
        loginAttempts: "5",

        // Appearance
        theme: "dark",
        primaryColor: "#3b82f6",
        accentColor: "#8b5cf6"
    });

    const handleSave = (section: string) => {
        // Simulate save
        console.log(`Saving ${section} settings:`, settings);
        alert(`${section} settings saved successfully!`);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold font-[family-name:var(--font-outfit)] mb-2">
                    System <span className="text-primary-500">Settings</span>
                </h1>
                <p className="text-foreground/60">Configure your application preferences</p>
            </div>

            <Tabs
                color="primary"
                variant="underlined"
                classNames={{
                    tabList: "glass-strong rounded-xl p-2 border border-white/10",
                    cursor: "bg-primary-500",
                    tab: "px-6 py-3",
                }}
            >
                {/* General Settings */}
                <Tab
                    key="general"
                    title={
                        <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            <span>General</span>
                        </div>
                    }
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6"
                    >
                        <Card className="glass-strong border border-white/10">
                            <CardBody className="p-6 space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Site Name"
                                            value={settings.siteName}
                                            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                                        />
                                        <Input
                                            label="Contact Email"
                                            type="email"
                                            value={settings.siteEmail}
                                            onChange={(e) => setSettings({ ...settings, siteEmail: e.target.value })}
                                            startContent={<Mail className="w-4 h-4" />}
                                        />
                                        <Input
                                            label="Contact Phone"
                                            value={settings.sitePhone}
                                            onChange={(e) => setSettings({ ...settings, sitePhone: e.target.value })}
                                            startContent={<Smartphone className="w-4 h-4" />}
                                        />
                                        <Input
                                            label="Business Address"
                                            value={settings.siteAddress}
                                            onChange={(e) => setSettings({ ...settings, siteAddress: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <Divider />

                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Regional Settings</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <Select
                                            label="Timezone"
                                            selectedKeys={[settings.timezone]}
                                            onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                                        >
                                            <SelectItem key="America/Los_Angeles" value="America/Los_Angeles">
                                                Pacific Time (PT)
                                            </SelectItem>
                                            <SelectItem key="America/New_York" value="America/New_York">
                                                Eastern Time (ET)
                                            </SelectItem>
                                            <SelectItem key="America/Chicago" value="America/Chicago">
                                                Central Time (CT)
                                            </SelectItem>
                                            <SelectItem key="Europe/London" value="Europe/London">
                                                London (GMT)
                                            </SelectItem>
                                        </Select>

                                        <Select
                                            label="Currency"
                                            selectedKeys={[settings.currency]}
                                            onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                                        >
                                            <SelectItem key="USD" value="USD">USD ($)</SelectItem>
                                            <SelectItem key="EUR" value="EUR">EUR (€)</SelectItem>
                                            <SelectItem key="GBP" value="GBP">GBP (£)</SelectItem>
                                        </Select>

                                        <Select
                                            label="Language"
                                            selectedKeys={[settings.language]}
                                            onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                                        >
                                            <SelectItem key="en" value="en">English</SelectItem>
                                            <SelectItem key="es" value="es">Spanish</SelectItem>
                                            <SelectItem key="fr" value="fr">French</SelectItem>
                                        </Select>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button
                                        color="primary"
                                        className="bg-gradient-to-r from-primary-500 to-indigo-600"
                                        startContent={<Save className="w-4 h-4" />}
                                        onPress={() => handleSave("General")}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                </Tab>

                {/* Notifications */}
                <Tab
                    key="notifications"
                    title={
                        <div className="flex items-center gap-2">
                            <Bell className="w-4 h-4" />
                            <span>Notifications</span>
                        </div>
                    }
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6"
                    >
                        <Card className="glass-strong border border-white/10">
                            <CardBody className="p-6 space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Notification Channels</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Email Notifications</p>
                                                <p className="text-sm text-foreground/60">Receive notifications via email</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.emailNotifications}
                                                onValueChange={(val) => setSettings({ ...settings, emailNotifications: val })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">SMS Notifications</p>
                                                <p className="text-sm text-foreground/60">Receive notifications via SMS</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.smsNotifications}
                                                onValueChange={(val) => setSettings({ ...settings, smsNotifications: val })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Divider />

                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Alert Types</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Booking Alerts</p>
                                                <p className="text-sm text-foreground/60">New bookings and modifications</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.bookingAlerts}
                                                onValueChange={(val) => setSettings({ ...settings, bookingAlerts: val })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Payment Alerts</p>
                                                <p className="text-sm text-foreground/60">Payment confirmations and failures</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.paymentAlerts}
                                                onValueChange={(val) => setSettings({ ...settings, paymentAlerts: val })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Maintenance Alerts</p>
                                                <p className="text-sm text-foreground/60">Vehicle maintenance reminders</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.maintenanceAlerts}
                                                onValueChange={(val) => setSettings({ ...settings, maintenanceAlerts: val })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Marketing Emails</p>
                                                <p className="text-sm text-foreground/60">Promotional content and updates</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.marketingEmails}
                                                onValueChange={(val) => setSettings({ ...settings, marketingEmails: val })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button
                                        color="primary"
                                        className="bg-gradient-to-r from-primary-500 to-indigo-600"
                                        startContent={<Save className="w-4 h-4" />}
                                        onPress={() => handleSave("Notifications")}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                </Tab>

                {/* Booking Settings */}
                <Tab
                    key="booking"
                    title={
                        <div className="flex items-center gap-2">
                            <SettingsIcon className="w-4 h-4" />
                            <span>Booking</span>
                        </div>
                    }
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6"
                    >
                        <Card className="glass-strong border border-white/10">
                            <CardBody className="p-6 space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Booking Rules</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Minimum Booking Duration (days)"
                                            type="number"
                                            value={settings.minBookingDuration}
                                            onChange={(e) => setSettings({ ...settings, minBookingDuration: e.target.value })}
                                        />
                                        <Input
                                            label="Maximum Booking Duration (days)"
                                            type="number"
                                            value={settings.maxBookingDuration}
                                            onChange={(e) => setSettings({ ...settings, maxBookingDuration: e.target.value })}
                                        />
                                        <Input
                                            label="Advance Booking Period (days)"
                                            type="number"
                                            value={settings.advanceBookingDays}
                                            onChange={(e) => setSettings({ ...settings, advanceBookingDays: e.target.value })}
                                        />
                                        <Input
                                            label="Cancellation Notice (hours)"
                                            type="number"
                                            value={settings.cancellationHours}
                                            onChange={(e) => setSettings({ ...settings, cancellationHours: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <Divider />

                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Pricing</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Security Deposit ($)"
                                            type="number"
                                            value={settings.securityDeposit}
                                            onChange={(e) => setSettings({ ...settings, securityDeposit: e.target.value })}
                                            startContent={<DollarSign className="w-4 h-4" />}
                                        />
                                        <Input
                                            label="Late Fee per Hour ($)"
                                            type="number"
                                            value={settings.lateFeePerHour}
                                            onChange={(e) => setSettings({ ...settings, lateFeePerHour: e.target.value })}
                                            startContent={<DollarSign className="w-4 h-4" />}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button
                                        color="primary"
                                        className="bg-gradient-to-r from-primary-500 to-indigo-600"
                                        startContent={<Save className="w-4 h-4" />}
                                        onPress={() => handleSave("Booking")}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                </Tab>

                {/* Payment Settings */}
                <Tab
                    key="payment"
                    title={
                        <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            <span>Payment</span>
                        </div>
                    }
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6"
                    >
                        <Card className="glass-strong border border-white/10">
                            <CardBody className="p-6 space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Stripe</p>
                                                <p className="text-sm text-foreground/60">Accept credit/debit cards</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.stripeEnabled}
                                                onValueChange={(val) => setSettings({ ...settings, stripeEnabled: val })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">PayPal</p>
                                                <p className="text-sm text-foreground/60">Accept PayPal payments</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.paypalEnabled}
                                                onValueChange={(val) => setSettings({ ...settings, paypalEnabled: val })}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Cash</p>
                                                <p className="text-sm text-foreground/60">Accept cash on delivery</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.cashEnabled}
                                                onValueChange={(val) => setSettings({ ...settings, cashEnabled: val })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Divider />

                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Fees & Taxes</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Tax Rate (%)"
                                            type="number"
                                            value={settings.taxRate}
                                            onChange={(e) => setSettings({ ...settings, taxRate: e.target.value })}
                                        />
                                        <Input
                                            label="Processing Fee (%)"
                                            type="number"
                                            value={settings.processingFee}
                                            onChange={(e) => setSettings({ ...settings, processingFee: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button
                                        color="primary"
                                        className="bg-gradient-to-r from-primary-500 to-indigo-600"
                                        startContent={<Save className="w-4 h-4" />}
                                        onPress={() => handleSave("Payment")}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                </Tab>

                {/* Security */}
                <Tab
                    key="security"
                    title={
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            <span>Security</span>
                        </div>
                    }
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6"
                    >
                        <Card className="glass-strong border border-white/10">
                            <CardBody className="p-6 space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Authentication</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div>
                                                <p className="font-medium">Two-Factor Authentication</p>
                                                <p className="text-sm text-foreground/60">Require 2FA for admin accounts</p>
                                            </div>
                                            <Switch
                                                isSelected={settings.twoFactorAuth}
                                                onValueChange={(val) => setSettings({ ...settings, twoFactorAuth: val })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Divider />

                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Session & Password</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <Input
                                            label="Session Timeout (minutes)"
                                            type="number"
                                            value={settings.sessionTimeout}
                                            onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
                                        />
                                        <Input
                                            label="Password Expiry (days)"
                                            type="number"
                                            value={settings.passwordExpiry}
                                            onChange={(e) => setSettings({ ...settings, passwordExpiry: e.target.value })}
                                        />
                                        <Input
                                            label="Max Login Attempts"
                                            type="number"
                                            value={settings.loginAttempts}
                                            onChange={(e) => setSettings({ ...settings, loginAttempts: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Button
                                        color="primary"
                                        className="bg-gradient-to-r from-primary-500 to-indigo-600"
                                        startContent={<Save className="w-4 h-4" />}
                                        onPress={() => handleSave("Security")}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                </Tab>
            </Tabs>
        </div>
    );
}
