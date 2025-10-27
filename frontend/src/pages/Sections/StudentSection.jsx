import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, ChevronDown, ChevronUp } from "lucide-react";

const StudentSection = ({ open, toggleSection, formData, errors, handleChange }) => {
    // Allow only letters & spaces
    const handleTextChange = (e) => {
        const { name, value } = e.target;
        const filteredValue = value.replace(/[^a-zA-Z\s]/g, "");
        handleChange({ target: { name, value: filteredValue } });
    };

    // Handle mobile number (always starts with +91 and allows 10 digits)
    const handleMobileChange = (e) => {
        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
        handleChange({ target: { name: "mobile", value: digitsOnly } });
    };


    return (
        <div className="mb-6">
            {/* Header Button */}
            <button
                type="button"
                onClick={() => toggleSection("student")}
                className="w-full flex justify-between items-center text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow-md"
            >
                <div className="flex items-center gap-2">
                    <User className="text-blue-600" />
                    Student Information
                </div>
                {open ? <ChevronUp className="text-blue-600" /> : <ChevronDown />}
            </button>

            {/* Expandable Content */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden mt-4 space-y-6 bg-white/70 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-100"
                    >
                        {/* First Name & Last Name */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">First Name *</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleTextChange}
                                    placeholder="Enter your first name"
                                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition ${errors.firstName ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                        }`}
                                />
                                {errors.firstName && (
                                    <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Last Name *</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleTextChange}
                                    placeholder="Enter your last name"
                                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition ${errors.lastName ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                        }`}
                                />
                                {errors.lastName && (
                                    <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>
                                )}
                            </div>
                        </div>

                        {/* Contact Email */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">Contact Email *</label>
                            <input
                                type="email"
                                name="contactedEmail"
                                value={formData.contactedEmail}
                                onChange={handleChange}
                                placeholder="Provide a Working Email Address"
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition ${errors.contactedEmail ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                    }`}
                            />
                            {errors.contactedEmail && (
                                <p className="text-red-600 text-sm mt-1">{errors.contactedEmail}</p>
                            )}
                        </div>

                        {/* Mobile & Address */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Mobile (Optional)
                                </label>
                                <div className="flex items-center border border-gray-300 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-blue-400 transition">
                                    <span className="px-2 text-gray-700 select-none flex items-center">
                                        +91
                                        <span className="h-5 border-l border-gray-300 mx-2"></span>
                                    </span>
                                    <input
                                        type="text"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleMobileChange}
                                        placeholder="10-digit mobile number"
                                        maxLength={10}
                                        className="w-full px-0 py-2 focus:outline-none"
                                    />
                                </div>
                                {formData.mobile && formData.mobile.length !== 10 && (
                                    <p className="text-red-600 text-sm mt-1">Mobile number must be 10 digits</p>
                                )}
                            </div>




                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Address (Optional)
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter address"
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition border-gray-300"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StudentSection;
