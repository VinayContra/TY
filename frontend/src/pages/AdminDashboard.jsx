import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, users, enrollments, analytics
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("all");
    const navigate = useNavigate();

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    useEffect(() => {
        fetchDashboardStats();
        if (activeTab === "users") {
            fetchUsers();
        }
    }, [activeTab, currentPage, searchTerm, filter]);

    const fetchDashboardStats = async () => {
        try {
            const response = await axios.get(`${SERVER_URL}/api/admin/dashboard/stats`, {
                withCredentials: true,
            });
            if (response.status === 200) {
                setStats(response.data);
            }
        } catch (err) {
            if (err.response?.status === 401 || err.response?.status === 403) {
                navigate("/admin/login");
            } else {
                setError("Failed to load dashboard statistics.");
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await axios.get(`${SERVER_URL}/api/admin/users`, {
                params: {
                    page: currentPage,
                    limit: 10,
                    search: searchTerm,
                    filter: filter,
                },
                withCredentials: true,
            });
            if (response.status === 200) {
                setUsers(response.data.users || []);
            }
        } catch (err) {
            if (err.response?.status === 401 || err.response?.status === 403) {
                navigate("/admin/login");
            } else {
                setError("Failed to load users.");
            }
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post(`${SERVER_URL}/api/logout`, {}, { withCredentials: true });
            navigate("/login");
        } catch (err) {
            console.error("Logout error:", err);
            navigate("/login");
        }
    };

    if (loading && !stats) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white">
            {/* Header */}
            <header className="bg-white/70 backdrop-blur-xl shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-extrabold text-gray-800">Admin Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Navigation Tabs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex space-x-4 border-b border-gray-200">
                    {[
                        { id: "dashboard", label: "Dashboard" },
                        { id: "users", label: "Users" },
                        { id: "enrollments", label: "Enrollments" },
                        { id: "analytics", label: "Analytics" },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 font-semibold border-b-2 transition ${
                                activeTab === tab.id
                                    ? "border-purple-600 text-purple-600"
                                    : "border-transparent text-gray-600 hover:text-gray-800"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800">{error}</p>
                    </div>
                )}

                {/* Dashboard Tab */}
                {activeTab === "dashboard" && stats && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Users</h3>
                            <p className="text-3xl font-extrabold text-purple-600">{stats.totalUsers}</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">Verified Users</h3>
                            <p className="text-3xl font-extrabold text-green-600">{stats.verifiedUsers}</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">Unverified Users</h3>
                            <p className="text-3xl font-extrabold text-orange-600">{stats.unverifiedUsers}</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">Users with Info</h3>
                            <p className="text-3xl font-extrabold text-blue-600">{stats.usersWithInfo}</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">Enrolled Users</h3>
                            <p className="text-3xl font-extrabold text-pink-600">{stats.enrolledUsers}</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">Recent Users (30 days)</h3>
                            <p className="text-3xl font-extrabold text-indigo-600">{stats.recentUsers}</p>
                        </div>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === "users" && (
                    <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg">
                        <div className="mb-6 flex gap-4">
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="flex-1 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                            />
                            <select
                                value={filter}
                                onChange={(e) => {
                                    setFilter(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                            >
                                <option value="all">All Users</option>
                                <option value="verified">Verified</option>
                                <option value="unverified">Unverified</option>
                                <option value="enrolled">Enrolled</option>
                            </select>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-3 font-semibold text-gray-700">Email</th>
                                        <th className="p-3 font-semibold text-gray-700">Name</th>
                                        <th className="p-3 font-semibold text-gray-700">Verified</th>
                                        <th className="p-3 font-semibold text-gray-700">Enrolled</th>
                                        <th className="p-3 font-semibold text-gray-700">Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user._id} className="border-b border-gray-200 hover:bg-gray-50">
                                            <td className="p-3">
                                                {user.manualLogin?.email || user.googleInfo?.email || "N/A"}
                                            </td>
                                            <td className="p-3">
                                                {user.studentInfo?.name || "N/A"}
                                            </td>
                                            <td className="p-3">
                                                <span
                                                    className={`px-2 py-1 rounded text-xs font-semibold ${
                                                        user.emailVerification?.isVerified
                                                            ? "bg-green-100 text-green-800"
                                                            : "bg-red-100 text-red-800"
                                                    }`}
                                                >
                                                    {user.emailVerification?.isVerified ? "Yes" : "No"}
                                                </span>
                                            </td>
                                            <td className="p-3">
                                                <span
                                                    className={`px-2 py-1 rounded text-xs font-semibold ${
                                                        user.isEnrolled
                                                            ? "bg-blue-100 text-blue-800"
                                                            : "bg-gray-100 text-gray-800"
                                                    }`}
                                                >
                                                    {user.isEnrolled ? `Yes (${user.enrolledPhases})` : "No"}
                                                </span>
                                            </td>
                                            <td className="p-3 text-sm text-gray-600">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 flex justify-between items-center">
                            <button
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            <span className="text-gray-600">Page {currentPage}</span>
                            <button
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={users.length < 10}
                                className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}

                {/* Placeholder for other tabs */}
                {(activeTab === "enrollments" || activeTab === "analytics") && (
                    <div className="bg-white/70 backdrop-blur-xl p-6 rounded-lg shadow-lg text-center">
                        <p className="text-gray-600">This section will be implemented soon.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;

