import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setError("");

        try {
            const response = await axios.post(`${SERVER_URL}/api/forgot-password`, {
                email: email.trim(),
            });

            if (response.status === 200) {
                setMessage(response.data.message);
                // Navigate to verify OTP page after 2 seconds
                setTimeout(() => {
                    navigate("/verify-otp", { state: { email: email.trim() } });
                }, 2000);
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message || "Something went wrong. Please try again.");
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
                            Forgot Password?
                        </h1>
                        <p className="text-gray-600">
                            Enter your email address and we'll send you an OTP to reset your password.
                        </p>
                    </div>

                    {/* Success Message */}
                    {message && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-green-800 text-sm">{message}</p>
                        </div>
                    )}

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
                                placeholder="Enter your email"
                                required
                                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !email.trim()}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {loading ? "Sending OTP..." : "Send OTP"}
                        </button>
                    </form>

                    {/* Back to Login */}
                    <div className="mt-6 text-center">
                        <Link
                            to="/login"
                            className="text-purple-600 font-semibold hover:underline text-sm"
                        >
                            ← Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;

