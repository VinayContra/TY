import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, ChevronDown, ChevronUp } from "lucide-react";

const CollegeSection = ({ open, toggleSection, formData, errors, handleChange }) => {
    return (
        <div className="mb-6 border-b border-gray-200 pb-4">
            <button
                type="button"
                onClick={() => toggleSection("college")}
                className="w-full flex justify-between items-center text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors"
            >
                <div className="flex items-center gap-2">
                    <GraduationCap className="text-blue-600" />
                    College Information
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
                        {/* College Name */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Full College Name *</label>
                            <input
                                type="text"
                                name="collegeName"
                                value={formData.collegeName}
                                onChange={handleChange}
                                placeholder="Enter college name"
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.collegeName ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                    }`}
                            />
                            {errors.collegeName && <p className="text-red-600 text-sm mt-1">{errors.collegeName}</p>}
                        </div>

                        {/* GR Number & City */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium mb-1">GR Number *</label>
                                <input
                                    type="text"
                                    name="grNumber"
                                    value={formData.grNumber}
                                    onChange={handleChange}
                                    placeholder="Enter GR number"
                                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.grNumber ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                        }`}
                                />
                                {errors.grNumber && <p className="text-red-600 text-sm mt-1">{errors.grNumber}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">City *</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Enter city"
                                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.city ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                        }`}
                                />
                                {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
                            </div>
                        </div>

                        {/* College Address */}
                        <div>
                            <label className="block text-sm font-medium mb-1">College Address *</label>
                            <input
                                type="text"
                                name="collegeAddress"
                                value={formData.collegeAddress}
                                onChange={handleChange}
                                placeholder="Enter college address"
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.collegeAddress ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                    }`}
                            />
                            {errors.collegeAddress && <p className="text-red-600 text-sm mt-1">{errors.collegeAddress}</p>}
                        </div>

                        {/* Semester & Branch */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium mb-1">Current Semester *</label>
                                <input
                                    type="text"
                                    name="semester"
                                    value={formData.semester}
                                    onChange={handleChange}
                                    placeholder="e.g. 5th"
                                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.semester ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                        }`}
                                />
                                {errors.semester && <p className="text-red-600 text-sm mt-1">{errors.semester}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Branch *</label>
                                <input
                                    type="text"
                                    name="branch"
                                    value={formData.branch}
                                    onChange={handleChange}
                                    placeholder="Enter branch"
                                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errors.branch ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
                                        }`}
                                />
                                {errors.branch && <p className="text-red-600 text-sm mt-1">{errors.branch}</p>}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CollegeSection;
