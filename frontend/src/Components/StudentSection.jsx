import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, ChevronDown, ChevronUp } from "lucide-react";

const StudentSection = ({ open, toggleSection, formData, errors, handleChange }) => {
    return (
        <div className="mb-6 border-b border-gray-200 pb-4">
            <button
                type="button"
                onClick={() => toggleSection("student")}
                className="w-full flex justify-between items-center text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors"
            >
                <div className="flex items-center gap-2">
                    <User className="text-blue-600" />
                    Student Information
                </div>
                {open ? <ChevronUp className="text-blue-600" /> : <ChevronDown />}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden mt-4 space-y-5"
                    >
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                    }`}
                            />
                            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                        </div>

                        {/* Contacted Email */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Contact Email *</label>
                            <input
                                type="email"
                                name="contactedEmail"
                                value={formData.contactedEmail}
                                onChange={handleChange}
                                placeholder="Enter email"
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.contactedEmail ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                    }`}
                            />
                            {errors.contactedEmail && <p className="text-red-600 text-sm mt-1">{errors.contactedEmail}</p>}
                        </div>

                        {/* Mobile & Address */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium mb-1">Mobile (Optional)</label>
                                <input
                                    type="text"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    placeholder="Enter mobile number"
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Address (Optional)</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter address"
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
