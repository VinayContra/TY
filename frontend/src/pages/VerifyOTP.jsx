import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const VerifyOTP = () => {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [resendLoading, setResendLoading] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);
    const navigate = useNavigate();
    const location = useLocation();
    const inputRefs = useRef([]);

    const email = location.state?.email || "";

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    useEffect(() => {
        if (!email) {
            navigate("/forgot-password");
        }
        // Focus first input
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, [email, navigate]);

    // Resend cooldown timer
    useEffect(() => {
        if (resendCooldown > 0) {
            const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendCooldown]);

    const handleOtpChange = (index, value) => {
        // Only allow numbers
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError("");

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit when all fields are filled
        if (newOtp.every((digit) => digit !== "") && index === 5) {
            handleVerify(newOtp.join(""));
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        // Handle paste
        if (e.key === "v" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            navigator.clipboard.readText().then((text) => {
                const pastedOtp = text.replace(/\D/g, "").slice(0, 6).split("");
                const newOtp = [...otp];
                pastedOtp.forEach((digit, i) => {
                    if (index + i < 6) {
                        newOtp[index + i] = digit;
                    }
                });
                setOtp(newOtp);
                if (pastedOtp.length === 6) {
                    handleVerify(newOtp.join(""));
                }
            });
        }
    };

    const handleVerify = async (otpValue) => {
        setLoading(true);
        setError("");

        try {
            const response = await axios.post(`${SERVER_URL}/api/verify-otp`, {
                email: email,
                otp: otpValue,
            });

            if (response.status === 200 && response.data.resetToken) {
                // Navigate to reset password page with token
                navigate("/reset-password", {
                    state: { resetToken: response.data.resetToken, email: email },
                });
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message || "Invalid OTP. Please try again.");
                // Clear OTP on error
                setOtp(["", "", "", "", "", ""]);
                inputRefs.current[0]?.focus();
            } else {
                setError("Network error. Please check your connection and try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (resendCooldown > 0) return;

        setResendLoading(true);
        setError("");

        try {
            const response = await axios.post(`${SERVER_URL}/api/forgot-password`, {
                email: email,
            });

            if (response.status === 200) {
                setResendCooldown(60); // 60 second cooldown
                setOtp(["", "", "", "", "", ""]);
                inputRefs.current[0]?.focus();
            }
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message || "Failed to resend OTP. Please try again.");
            } else {
                setError("Network error. Please check your connection and try again.");
            }
        } finally {
            setResendLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl overflow-hidden">
                <div className="p-10">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
                            Verify OTP
                        </h1>
                        <p className="text-gray-600 text-sm">
                            We've sent a 6-digit code to{" "}
                            <span className="font-semibold">{email}</span>
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-red-800 text-sm">{error}</p>
                        </div>
                    )}

                    {/* OTP Input Fields */}
                    <div className="mb-6">
                        <div className="flex justify-center gap-3">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    disabled={loading}
                                    className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition disabled:opacity-50"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Resend OTP */}
                    <div className="mb-6 text-center">
                        <p className="text-gray-600 text-sm mb-2">
                            Didn't receive the code?
                        </p>
                        <button
                            onClick={handleResendOTP}
                            disabled={resendLoading || resendCooldown > 0}
                            className="text-purple-600 font-semibold hover:underline text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {resendLoading
                                ? "Sending..."
                                : resendCooldown > 0
                                ? `Resend OTP in ${resendCooldown}s`
                                : "Resend OTP"}
                        </button>
                    </div>

                    {/* Manual Verify Button */}
                    {otp.every((digit) => digit !== "") && (
                        <button
                            onClick={() => handleVerify(otp.join(""))}
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {loading ? "Verifying..." : "Verify OTP"}
                        </button>
                    )}

                    {/* Back to Forgot Password */}
                    <div className="mt-6 text-center">
                        <Link
                            to="/forgot-password"
                            className="text-purple-600 font-semibold hover:underline text-sm"
                        >
                            ← Change Email
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;

