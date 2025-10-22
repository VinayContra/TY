import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-50 via-pink-50 to-white px-4">
            {/* 404 Number */}
            <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                404
            </h1>

            {/* Message */}
            <h2 className="mt-4 text-2xl md:text-3xl font-bold text-gray-800">
                Oops! Page Not Found
            </h2>
            <p className="mt-2 text-gray-600 text-center max-w-md">
                The page you're looking for doesn't exist or has been moved.
                You can go back to the homepage and continue exploring.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex gap-4">
                <Link
                    to="/"
                    className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
                >
                    Go Home
                </Link>

                <button
                    onClick={() => window.history.back()}
                    className="px-6 py-2 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
                >
                    Go Back
                </button>
            </div>

            {/* Decoration */}
            <div className="absolute bottom-8 text-gray-400 text-sm">
                © {new Date().getFullYear()} Placement Roadmap. All rights reserved.
            </div>
        </div>
    );
};

export default NotFound;
