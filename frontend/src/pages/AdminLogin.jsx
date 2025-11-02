import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            // First login as user
            const response = await axios.post(`${SERVER_URL}/api/login`, {
                email: email.trim(),
                password: password,
            }, {
                withCredentials: true,
            });

            if (response.status === 200) {
                // Check if user is admin by calling admin stats endpoint
                try {
                    const adminCheck = await axios.get(`${SERVER_URL}/api/admin/dashboard/stats`, {
                        withCredentials: true,
                    });

                    if (adminCheck.status === 200) {
                        // User is admin, redirect to admin dashboard
                        navigate("/admin/dashboard");
                    } else {
                        setError("Access denied. Admin privileges required.");
                    }
                } catch (adminErr) {
                    if (adminErr.response?.status === 403 || adminErr.response?.status === 401) {
                        setError("Access denied. Admin privileges required.");
                    } else {
                        setError("Failed to verify admin access. Please try again.");
                    }
                }
            }
        } catch (err) {
            if (err.response) {
                if (err.response.status === 403 && err.response.data.requiresVerification) {
                    setError("Please verify your email before logging in.");
                } else {
                    setError(err.response.data.message || "Invalid credentials. Please try again.");
                }
            } else {
                setError("Network error. Please check your connection and try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
                <div className="p-10">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
                            Admin Login
                        </h1>
                        <p className="text-gray-600 text-sm">
                            Sign in with your admin credentials
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-red-800 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@example.com"
                                required
                                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !email.trim() || !password}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </button>
                    </form>

                    {/* Note */}
                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-yellow-800 text-xs">
                            ⚠️ Admin access is restricted. Only users with admin privileges can access this page.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;

