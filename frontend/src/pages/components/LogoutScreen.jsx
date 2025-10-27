import { Link } from "react-router-dom";

export default function LogoutScreen() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f5e8ff] via-[#fde2f5] to-[#e0f2fe] text-center">
            <div>
                <h1 className="text-4xl font-bold text-purple-700 mb-4">
                    Welcome to Placement Roadmap
                </h1>
                <p className="text-lg text-gray-600 mb-6">
                    You have successfully logged out.
                </p>
                <Link
                    to="/login"
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow-lg hover:scale-105 transition"
                >
                    Login
                </Link>
            </div>
        </div>
    );
}
