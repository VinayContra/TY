import React from "react";

export default function MyAccount() {
    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                    <img src="/profile.jpg" alt="Profile" className="w-16 h-16 rounded-full" />
                    <div>
                        <h1 className="text-2xl font-bold">John Doe</h1>
                        <p className="text-gray-600">Premium Plan</p>
                    </div>
                </div>
                <div>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">Progress 70%</span>
                </div>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Learning Progress */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="font-semibold text-lg mb-2">Learning Progress</h2>
                    <div className="w-full bg-gray-200 h-4 rounded-full mb-2">
                        <div className="bg-green-500 h-4 rounded-full w-3/4"></div>
                    </div>
                    <p>Courses Completed: 7/10</p>
                </div>

                {/* Learning Plan */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="font-semibold text-lg mb-2">Learning Plan</h2>
                    <p>Plan: Premium</p>
                    <p>Start: Jan 2025</p>
                    <p>End: Dec 2025</p>
                </div>

                {/* Personal Details */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="font-semibold text-lg mb-2">Personal Details</h2>
                    <p>Name: John Doe</p>
                    <p>Email: john@example.com</p>
                    <p>Phone: +91 1234567890</p>
                </div>

                {/* College Details */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="font-semibold text-lg mb-2">College Details</h2>
                    <p>College: ABC University</p>
                    <p>Branch: Computer Science</p>
                    <p>Year: 3rd Year</p>
                </div>

                {/* Internship */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="font-semibold text-lg mb-2">Internship</h2>
                    <p>Company: XYZ Pvt Ltd</p>
                    <p>Role: Frontend Developer</p>
                    <p>Status: Ongoing</p>
                </div>

                {/* Placement */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <h2 className="font-semibold text-lg mb-2">Placement</h2>
                    <p>Company: ABC Corp</p>
                    <p>Status: Interviewed</p>
                </div>
            </div>
        </div>
    );
}
