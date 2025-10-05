<<<<<<< HEAD
import React from 'react';
import { FcGoogle } from 'react-icons/fc'; // Google icon

const StudentLogin = () => {
    const handleGoogleLogin = () => {
        // Redirect to your backend or OAuth endpoint
        window.location.href = 'http://localhost:3000/auth/google';
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-purple-500">
            <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-sm text-center">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Student Login</h2>
                <p className="mb-8 text-gray-600">Login with your Google account</p>

                <button
                    onClick={handleGoogleLogin}
                    className="flex items-center justify-center w-full bg-white border border-gray-300 rounded-lg py-3 px-4 hover:shadow-md transition-shadow duration-300"
                >
                    <FcGoogle size={24} className="mr-3" />
                    <span className="text-gray-700 font-medium">Login with Google</span>
                </button>

                <p className="mt-6 text-gray-500 text-sm">
                    By signing in, you agree to our <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
                </p>
            </div>
        </div>
    );
};

export default StudentLogin;
=======
import React from 'react'

const StudentLogin = () => {
    return (
        <div className=''>login</div>
    )
}

export default StudentLogin
>>>>>>> 4eefae8bc87d77e700e6dce208bcf89731626402
