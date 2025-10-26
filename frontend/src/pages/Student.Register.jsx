import React from "react";
import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";

const StudentRegister = () => {
    const handleGoogleSignup = () => {
        window.location.href = "http://localhost:3000/auth/google";
    };

    const handleUpcomingFeature = (platform) => {
        alert(`${platform} sign up is an upcoming feature!`);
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

                        {/* Email Input */}
                        <input
                            type="email"
                            placeholder="Email address"
                            className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                        />

                        {/* Password Input */}
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full border border-gray-300 rounded-md p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                        />

                        {/* Terms Checkbox */}
                        <div className="flex items-start mb-5">
                            <input type="checkbox" id="terms" className="mr-2 mt-1 accent-purple-600" />
                            <label htmlFor="terms" className="text-gray-600 text-sm">
                                I agree to the{" "}
                                <a href="#" className="text-purple-600 font-semibold hover:underline">
                                    Terms & Conditions
                                </a>
                            </label>
                        </div>

                        {/* Register Button */}
                        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-md text-lg font-semibold hover:scale-105 transition shadow-lg">
                            Create Account
                        </button>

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
