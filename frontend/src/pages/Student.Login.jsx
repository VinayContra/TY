import React, { useState } from "react";
import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const StudentLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [keepSignedIn, setKeepSignedIn] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    const handleGoogleLogin = () => {
        window.location.href = `${SERVER_URL}/auth/google`;
    };

    const handleUpcomingFeature = (platform) => {
        alert(`${platform} login is an upcoming feature!`);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!email || !password) {
            setError("Please enter both email and password");
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post(
                `${SERVER_URL}/api/login`,
                {
                    email: email.trim(),
                    password: password,
                },
                {
                    withCredentials: true,
                }
            );

            if (response.status === 200) {
                // Redirect to dashboard
                navigate("/dashboard");
            }
        } catch (err) {
            if (err.response) {
                if (err.response.status === 403 && err.response.data.requiresVerification) {
                    setError("Please verify your email before logging in. Check your inbox for the verification link.");
                    // Optionally redirect to verify email page
                    setTimeout(() => {
                        navigate("/verify-email", {
                            state: { email: email.trim() }
                        });
                    }, 2000);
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
            <div className="w-full max-w-5xl bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
                {/* Left Side */}
                <div className="md:w-1/2 bg-gradient-to-br from-purple-700 to-pink-600 text-white p-10 flex flex-col justify-center">
                    <h1 className="text-4xl font-extrabold mb-4 leading-tight">
                        Welcome Back <br /> to Placement Roadmap
                    </h1>
                    <div className="h-1 w-20 bg-white mb-6"></div>
                    <p className="text-gray-100 text-lg leading-relaxed">
                        Sign in to continue your journey towards mastering skills and achieving your goals.
                    </p>
                </div>

                {/* Right Side */}
                <div className="md:w-1/2 flex justify-center items-center p-10">
                    <div className="w-full max-w-sm">
                        {/* Title */}
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                            Sign In to Your Account
                        </h2>

                        {/* Social Buttons */}
                        <button
                            onClick={() => handleUpcomingFeature("Facebook")}
                            className="w-full border border-gray-300 py-3 rounded-md mb-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                        >
                            <FaFacebook className="text-blue-600 w-5 h-5" />
                            Continue with Facebook
                        </button>

                        <button
                            onClick={handleGoogleLogin}
                            className="w-full border border-gray-300 py-3 rounded-md mb-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                        >
                            <FcGoogle className="w-5 h-5" />
                            Continue with Google
                        </button>

                        <button
                            onClick={() => handleUpcomingFeature("Apple")}
                            className="w-full border border-gray-300 py-3 rounded-md mb-5 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                        >
                            <FaApple className="w-5 h-5" />
                            Continue with Apple
                        </button>

                        {/* Divider */}
                        <div className="flex items-center my-4">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="mx-2 text-gray-500">or</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-red-800 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleLogin}>
                            {/* Email Input */}
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError("");
                                }}
                                required
                                className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />

                            {/* Password Input */}
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError("");
                                }}
                                required
                                className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />

                            {/* Checkbox */}
                            <div className="flex items-center mb-5">
                                <input
                                    type="checkbox"
                                    id="keepSignedIn"
                                    checked={keepSignedIn}
                                    onChange={(e) => setKeepSignedIn(e.target.checked)}
                                    className="mr-2 accent-purple-600"
                                    disabled={loading}
                                />
                                <label htmlFor="keepSignedIn" className="text-gray-600 text-sm">
                                    Keep me signed in until I sign out
                                </label>
                            </div>

                            {/* Sign In Button */}
                            <button
                                type="submit"
                                disabled={loading || !email || !password}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {loading ? "Signing In..." : "Sign In"}
                            </button>
                        </form>

                        {/* Forgot Password Link */}
                        <div className="mt-4 text-center">
                            <Link
                                to="/forgot-password"
                                className="text-purple-600 font-semibold hover:underline text-sm"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Sign Up Link */}
                        <p className="text-center text-gray-600 text-sm mt-5">
                            Not a member yet?{" "}
                            <Link
                                to="/register"
                                className="text-purple-600 font-bold hover:underline text-base"
                            >
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentLogin;
