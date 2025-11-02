import React, { useState } from "react";
import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const StudentRegister = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    const handleGoogleSignup = () => {
        const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";
        window.location.href = `${backendUrl}/auth/google`;
    };

    const handleUpcomingFeature = (platform) => {
        alert(`${platform} sign up is an upcoming feature!`);
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        // Validation
        if (!email || !password || !confirmPassword) {
            setError("Please fill in all fields");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters long");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (!acceptedTerms) {
            setError("Please accept the Terms & Conditions");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(`${SERVER_URL}/api/register`, {
                email: email.trim(),
                password: password,
            });

            if (response.status === 201) {
                setSuccess(response.data.message || "Registration successful! Please check your email to verify your account.");
                
                // Redirect to login or verify email page after 3 seconds
                setTimeout(() => {
                    navigate("/verify-email", { 
                        state: { 
                            email: email.trim(),
                            message: "Please check your email for the verification link."
                        } 
                    });
                }, 3000);
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message || "Registration failed. Please try again.");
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
                {/* Left Side - Registration Form */}
                <div className="md:w-1/2 flex justify-center items-center p-10 order-1 md:order-1">
                    <div className="w-full max-w-sm">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                            Create Your Account
                        </h2>

                        {/* Social Buttons */}
                        <button
                            onClick={() => handleUpcomingFeature("Facebook")}
                            className="w-full border border-gray-300 py-3 rounded-md mb-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                        >
                            <FaFacebook className="text-blue-600 w-5 h-5" />
                            Sign up with Facebook
                        </button>

                        <button
                            onClick={handleGoogleSignup}
                            className="w-full border border-gray-300 py-3 rounded-md mb-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                        >
                            <FcGoogle className="w-5 h-5" />
                            Sign up with Google
                        </button>

                        <button
                            onClick={() => handleUpcomingFeature("Apple")}
                            className="w-full border border-gray-300 py-3 rounded-md mb-5 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                        >
                            <FaApple className="w-5 h-5" />
                            Sign up with Apple
                        </button>

                        {/* Divider */}
                        <div className="flex items-center my-4">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="mx-2 text-gray-500">or</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        {/* Success Message */}
                        {success && (
                            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-green-800 text-sm">{success}</p>
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-red-800 text-sm">{error}</p>
                            </div>
                        )}

                        {/* Registration Form */}
                        <form onSubmit={handleRegister}>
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
                                placeholder="Password (min 6 characters)"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError("");
                                }}
                                required
                                minLength={6}
                                className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />

                            {/* Confirm Password Input */}
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    setError("");
                                }}
                                required
                                minLength={6}
                                className="w-full border border-gray-300 rounded-md p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                disabled={loading}
                            />

                            {/* Terms Checkbox */}
                            <div className="flex items-start mb-5">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    checked={acceptedTerms}
                                    onChange={(e) => {
                                        setAcceptedTerms(e.target.checked);
                                        setError("");
                                    }}
                                    className="mr-2 mt-1 accent-purple-600"
                                    disabled={loading}
                                />
                                <label htmlFor="terms" className="text-gray-600 text-sm">
                                    I agree to the{" "}
                                    <a href="#" className="text-purple-600 font-semibold hover:underline">
                                        Terms & Conditions
                                    </a>
                                </label>
                            </div>

                            {/* Register Button */}
                            <button
                                type="submit"
                                disabled={loading || !email || !password || !confirmPassword || !acceptedTerms}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                            </button>
                        </form>

                        {/* Sign In Link */}
                        <p className="text-center text-gray-600 text-sm mt-5">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="text-purple-600 font-bold hover:underline text-base"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Right Side - Welcome Message */}
                <div className="md:w-1/2 bg-gradient-to-br from-purple-700 to-pink-600 text-white p-10 flex flex-col justify-center order-2 md:order-2">
                    <h1 className="text-4xl font-extrabold mb-4 leading-tight">
                        Join the <br /> Placement Roadmap
                    </h1>
                    <div className="h-1 w-20 bg-white mb-6"></div>
                    <p className="text-gray-100 text-lg leading-relaxed">
                        Create your free account to access top resources and kickstart your career journey.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StudentRegister;
