import { useState } from "react";
import {
    PencilSquareIcon,
    PlusIcon,
} from "@heroicons/react/24/solid"

export default function ProfileSection({ setActiveSection, setUserProfile, userProfile }) {
    const [isEditingProfile, setIsEditingProfile] = useState(false);

    const handleSaveProfile = (e) => {
        e.preventDefault();
        setIsEditingProfile(false);
    };
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-purple-700 mb-4">
                    👤 User Profile
                </h2>
                <button
                    onClick={() => setActiveSection("dashboard")}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                    &larr; Back to Dashboard
                </button>
            </div>
            <div className="flex items-center gap-6 bg-white p-8 rounded-xl shadow-lg">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile"
                    className="w-24 h-24 rounded-full"
                />
                <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                        {userProfile.personal.name}
                    </h3>
                    <p className="text-gray-600">{userProfile.personal.email}</p>
                </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Personal Information
                        </h3>
                        <button
                            type="button"
                            onClick={() => setIsEditingProfile(true)}
                            className="flex items-center gap-1 text-purple-600 font-medium hover:underline"
                        >
                            <PencilSquareIcon className="w-5 h-5" /> Edit
                        </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {Object.entries(userProfile.personal).map(([key, value]) => (
                            <div key={key}>
                                <label className="block text-gray-600 capitalize">
                                    {key.replace(/([A-Z])/g, ' $1')}
                                </label>
                                <input
                                    type="text"
                                    value={userProfile.personal[key]}
                                    onChange={(e) =>
                                        setUserProfile({
                                            ...userProfile,
                                            personal: { ...userProfile.personal, [key]: e.target.value },
                                        })
                                    }
                                    readOnly={!isEditingProfile}
                                    className={`w-full p-2 rounded-lg border ${isEditingProfile ? "bg-white" : "bg-gray-100"
                                        }`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Professional Information
                        </h3>
                        <button
                            type="button"
                            onClick={() => setIsEditingProfile(true)}
                            className="flex items-center gap-1 text-purple-600 font-medium hover:underline"
                        >
                            <PencilSquareIcon className="w-5 h-5" /> Edit
                        </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {Object.entries(userProfile.professional).map(([key, value]) => (
                            <div key={key}>
                                <label className="block text-gray-600 capitalize">
                                    {key.replace(/([A-Z])/g, ' $1')}
                                </label>
                                <input
                                    type="text"
                                    value={userProfile.professional[key]}
                                    onChange={(e) =>
                                        setUserProfile({
                                            ...userProfile,
                                            professional: { ...userProfile.professional, [key]: e.target.value },
                                        })
                                    }
                                    readOnly={!isEditingProfile}
                                    className={`w-full p-2 rounded-lg border ${isEditingProfile ? "bg-white" : "bg-gray-100"
                                        }`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                {isEditingProfile && (
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                    >
                        Save Changes
                    </button>
                )}
            </form>
        </div>
    );
}
