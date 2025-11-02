import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const CompanyVerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [status, setStatus] = useState("verifying"); // verifying, success, error, expired
    const [email, setEmail] = useState("");
    const [resendLoading, setResendLoading] = useState(false);
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    // Verify email on component mount if token exists
    useEffect(() => {
        console.log("🔍 CompanyVerifyEmail mounted, token:", token ? token.substring(0, 20) + "..." : "none");
        if (token) {
            console.log("✅ Token found, calling handleVerifyToken");
            handleVerifyToken(token);
        } else {
            console.error("❌ No token found in URL");
            setStatus("error");
            setError("No verification token provided. Please check your email for the verification link.");
        }
    }, [token]);

    const handleVerifyToken = async (verifyToken) => {
        setLoading(true);
        setError("");
        setMessage("");

        console.log("🔍 Verifying token:", verifyToken?.substring(0, 20) + "...");

        try {
            const response = await axios.get(`${SERVER_URL}/api/company/auth/verify-email`, {
                params: { token: verifyToken },
                withCredentials: true,
            });

            console.log("✅ Verification response:", response.data);

            if (response.status === 200) {
                if (response.data.alreadyVerified) {
                    setStatus("success");
                    setMessage("Email is already verified! You can now login.");
                } else {
                    setStatus("success");
                    setMessage("Email verified successfully! You can now login to your company dashboard.");
                }
                // Redirect to login after 3 seconds
                setTimeout(() => {
                    navigate("/company/login");
                }, 3000);
            }
        } catch (err) {
            console.error("❌ Verification error:", err);
            if (err.response) {
                console.error("Response status:", err.response.status);
                console.error("Response data:", err.response.data);
                
                if (err.response.status === 400) {
                    if (err.response.data.message?.includes("expired")) {
                        setStatus("expired");
                        setError(err.response.data.message || "Verification token has expired.");
                    } else {
                        setStatus("error");
                        setError(err.response.data.message || "Invalid verification token. Please try again.");
                    }
                } else if (err.response.status === 404) {
                    setStatus("error");
                    setError(err.response.data.message || "Company not found. Please check your email.");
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
        if (!email) return;

        setResendLoading(true);
        setError("");
        setMessage("");

        try {
            const response = await axios.post(`${SERVER_URL}/api/company/auth/resend-verification`, {
                email: email.trim(),
            });

            if (response.status === 200) {
                setMessage("Verification email sent successfully! Please check your inbox.");
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message || "Failed to resend verification email. Please try again.");
            } else {
                setError("Network error. Please check your connection and try again.");
            }
        } finally {
            setResendLoading(false);
        }
    };

    if (status === "verifying" && loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                    <div className="text-center">
                        <div className="w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">
                            Verifying Email...
                        </h1>
                        <p className="text-gray-600">
                            Please wait while we verify your email address.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (status === "success") {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                    <div className="text-center">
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
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">
                            Email Verified! ✅
                        </h1>
                        <p className="text-gray-600 mb-6">
                            {message || "Your email has been verified successfully. Redirecting to login..."}
                        </p>
                        <Link
                            to="/company/login"
                            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition"
                        >
                            Go to Login
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        {status === "expired" ? "Verification Expired" : "Email Verification"}
                    </h1>
                    <p className="text-gray-600 text-sm">
                        {status === "expired"
                            ? "Your verification link has expired. Please request a new one."
                            : "We need to verify your email address to complete your registration."}
                    </p>
                </div>

                {message && (
                    <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        {error}
                    </div>
                )}

                {(status === "error" || status === "expired") && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Enter Your Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="company@example.com"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                disabled={resendLoading}
                            />
                        </div>

                        <button
                            onClick={handleResendVerification}
                            disabled={resendLoading || !email.trim()}
                            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {resendLoading ? "Sending..." : "Resend Verification Email"}
                        </button>
                    </div>
                )}

                <div className="mt-6 text-center">
                    <Link
                        to="/company/login"
                        className="text-purple-600 font-semibold hover:underline text-sm"
                    >
                        ← Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CompanyVerifyEmail;

