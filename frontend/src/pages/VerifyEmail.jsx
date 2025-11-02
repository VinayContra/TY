import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [status, setStatus] = useState("verifying"); // verifying, success, error, expired
    const [email, setEmail] = useState("");
    const [resendLoading, setResendLoading] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    // Verify email on component mount if token exists
    useEffect(() => {
        if (token) {
            handleVerifyToken(token);
        } else {
            setStatus("error");
            setError("No verification token provided. Please check your email for the verification link.");
        }
    }, [token]);

    // Resend cooldown timer
    useEffect(() => {
        if (resendCooldown > 0) {
            const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendCooldown]);

    const handleVerifyToken = async (verifyToken) => {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            const response = await axios.get(`${SERVER_URL}/api/verify-email`, {
                params: { token: verifyToken },
            });

            if (response.status === 200) {
                if (response.data.alreadyVerified) {
                    setStatus("success");
                    setMessage("Email is already verified. You can now login.");
                } else if (response.data.verified) {
                    setStatus("success");
                    setMessage("Email verified successfully! You can now login.");
                    // Redirect to login after 3 seconds
                    setTimeout(() => {
                        navigate("/login");
                    }, 3000);
                }
            }
        } catch (err) {
            if (err.response) {
                if (err.response.data.expired) {
                    setStatus("expired");
                    setError(err.response.data.message || "Verification token has expired.");
                    // Extract email from token (decode if possible, or ask user)
                } else {
                    setStatus("error");
                    setError(err.response.data.message || "Failed to verify email. Please try again.");
                }
            } else {
                setStatus("error");
                setError("Network error. Please check your connection and try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResendVerification = async () => {
        if (!email || resendCooldown > 0) return;

        setResendLoading(true);
        setError("");
        setMessage("");

        try {
            const response = await axios.post(`${SERVER_URL}/api/resend-verification`, {
                email: email.trim(),
            });

            if (response.status === 200) {
                if (response.data.alreadyVerified) {
                    setMessage("Email is already verified. You can login.");
                    setStatus("success");
                } else {
                    setMessage("If the email exists and is not verified, a verification email has been sent.");
                    setResendCooldown(300); // 5 minutes cooldown
                }
            }
        } catch (err) {
            if (err.response) {
                if (err.response.status === 429) {
                    setError(err.response.data.message || "Please wait before requesting another verification email.");
                } else {
                    setError(err.response.data.message || "Failed to resend verification email. Please try again.");
                }
            } else {
                setError("Network error. Please check your connection and try again.");
            }
        } finally {
            setResendLoading(false);
        }
    };

    if (status === "verifying" && loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center px-4">
                <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
                    <div className="p-10 text-center">
                        <div className="mb-6">
                            <div className="w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <h1 className="text-2xl font-extrabold text-gray-800 mb-2">
                                Verifying Email...
                            </h1>
                            <p className="text-gray-600">
                                Please wait while we verify your email address.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (status === "success") {
        return (
            <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center px-4">
                <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
                    <div className="p-10 text-center">
                        <div className="mb-6">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-12 h-12 text-green-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
                                Email Verified! ✅
                            </h1>
                            <p className="text-gray-600 mb-6">
                                {message || "Your email has been verified successfully. Redirecting to login..."}
                            </p>
                        </div>
                        <Link
                            to="/login"
                            className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition shadow-lg"
                        >
                            Go to Login
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
                <div className="p-10">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
                            {status === "expired" ? "Verification Expired" : "Email Verification"}
                        </h1>
                        <p className="text-gray-600 text-sm">
                            {status === "expired"
                                ? "Your verification link has expired. Please request a new one."
                                : "We need to verify your email address to complete your registration."}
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

                    {/* Resend Verification Section */}
                    {(status === "error" || status === "expired") && (
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Enter Your Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                                    disabled={resendLoading || resendCooldown > 0}
                                />
                            </div>

                            <button
                                onClick={handleResendVerification}
                                disabled={resendLoading || !email.trim() || resendCooldown > 0}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {resendLoading
                                    ? "Sending..."
                                    : resendCooldown > 0
                                    ? `Resend in ${Math.floor(resendCooldown / 60)}:${String(resendCooldown % 60).padStart(2, '0')}`
                                    : "Resend Verification Email"}
                            </button>
                        </div>
                    )}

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

export default VerifyEmail;

