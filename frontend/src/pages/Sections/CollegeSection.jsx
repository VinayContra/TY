import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, ChevronDown, ChevronUp } from "lucide-react";

const CollegeSection = ({ open, toggleSection, formData, errors, handleChange }) => {
    // Restrict text to letters and spaces only
    const handleTextChange = (e) => {
        const { name, value } = e.target;
        const filteredValue = value.replace(/[^a-zA-Z\s]/g, "");
        handleChange({ target: { name, value: filteredValue } });
    };

    // Restrict number fields to digits only
    const handleNumberChange = (e) => {
        const { name, value } = e.target;
        const filteredValue = value.replace(/\D/g, "");
        handleChange({ target: { name, value: filteredValue } });
    };

    return (
        <div className="mb-6">
            <button
                type="button"
                onClick={() => toggleSection("college")}
                className="w-full flex justify-between items-center text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow-md"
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
                        className="overflow-hidden mt-4 space-y-6 bg-white/70 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-100"
                    >
                        {/* College Name */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                Full College Name *
                            </label>
                            <input
                                type="text"
                                name="collegeName"
                                value={formData.collegeName}
                                onChange={handleTextChange}
                                placeholder="Enter college name"
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm ${errors.collegeName ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                    }`}
                            />
                            {errors.collegeName && (
                                <p className="text-red-600 text-sm mt-1">{errors.collegeName}</p>
                            )}
                        </div>

                        {/* GR Number & City */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    GR Number *
                                </label>
                                <input
                                    type="text"
                                    name="grNumber"
                                    value={formData.grNumber}
                                    onChange={handleNumberChange}
                                    placeholder="Enter GR number"
                                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm ${errors.grNumber ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                        }`}
                                />
                                {errors.grNumber && (
                                    <p className="text-red-600 text-sm mt-1">{errors.grNumber}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">City *</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleTextChange}
                                    placeholder="Enter city"
                                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm ${errors.city ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                        }`}
                                />
                                {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
                            </div>
                        </div>

                        {/* College Address */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                College Address *
                            </label>
                            <input
                                type="text"
                                name="collegeAddress"
                                value={formData.collegeAddress}
                                onChange={handleChange}
                                placeholder="Enter college address"
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm ${errors.collegeAddress ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                    }`}
                            />
                            {errors.collegeAddress && (
                                <p className="text-red-600 text-sm mt-1">{errors.collegeAddress}</p>
                            )}
                        </div>

                        {/* Semester & Branch */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Semester Dropdown */}
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Current Semester *
                                </label>
                                <select
                                    name="semester"
                                    value={formData.semester}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm ${errors.semester ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                        }`}
                                >
                                    <option value="">Select Semester</option>
                                    <option value="1">1st Semester</option>
                                    <option value="2">2nd Semester</option>
                                    <option value="3">3rd Semester</option>
                                    <option value="4">4th Semester</option>
                                    <option value="5">5th Semester</option>
                                </select>
                                {errors.semester && (
                                    <p className="text-red-600 text-sm mt-1">{errors.semester}</p>
                                )}
                            </div>

                            {/* Branch Dropdown */}
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">Branch *</label>
                                <select
                                    name="branch"
                                    value={formData.branch}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm ${errors.branch ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                        }`}
                                >
                                    <option value="">Select Branch</option>
                                    <option value="Computer Engineering">Computer Engineering</option>
                                    <option value="Information Technology">Information Technology</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="AI and ML">AI and ML</option>
                                    <option value="Data Science">Data Science</option>
                                    <option value="Cyber Security">Cyber Security</option>
                                    <option value="Electronics and Telecommunication">
                                        Electronics and Telecommunication
                                    </option>
                                    <option value="Software Engineering">Software Engineering</option>
                                </select>
                                {errors.branch && (
                                    <p className="text-red-600 text-sm mt-1">{errors.branch}</p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CollegeSection;
