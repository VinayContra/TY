import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { findAndUpdateStudent } from "../../redux/studentThunks";

export default function ProfileSection({ setActiveSection }) {
    const dispatch = useDispatch();
    const student = useSelector((state) => state.student);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const studentInfo = student.studentInfo || {};
    const [localProfile, setLocalProfile] = useState(studentInfo);
    const [isSaving, setIsSaving] = useState(false);
    const [errors, setErrors] = useState({});

    const handleSaveProfile = async (e) => {
        e.preventDefault();

        // ✅ Validation before saving
        const validationErrors = {};
        if (!/^[A-Za-z\s]+$/.test(localProfile.name || "")) {
            validationErrors.name = "Name must contain only letters.";
        }
        if (!/^\d+$/.test(localProfile.grNumber || "")) {
            validationErrors.grNumber = "GR Number must contain only digits.";
        }
        if (!/^\d{10}$/.test(localProfile.mobile || "")) {
            validationErrors.mobile = "Mobile number must be 10 digits.";
        }
        if (
            localProfile.contactedEmail &&
            !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(localProfile.contactedEmail)
        ) {
            validationErrors.contactedEmail = "Invalid email format.";
        }
        if (!/^[A-Za-z\s]+$/.test(localProfile.city || "")) {
            validationErrors.city = "City must contain only letters.";
        }
        if (!/^[A-Za-z\s]+$/.test(localProfile.branch || "")) {
            validationErrors.branch = "Branch must contain only letters.";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            alert("Please correct the highlighted fields.");
            return;
        }

        setIsSaving(true);
        setErrors({});

        try {
            const result = await dispatch(findAndUpdateStudent(localProfile)).unwrap();
            console.log("✅ Student updated successfully:", result);
            setIsEditingProfile(false);
        } catch (error) {
            console.error("❌ Update failed:", error);
            alert(error || "Failed to update profile");
        } finally {
            setIsSaving(false);
        }
    };

    if (!studentInfo || Object.keys(studentInfo).length === 0) {
        return <p className="text-gray-500">Loading profile...</p>;
    }

    const { googleInfo, usernameInfo } = student;

    const personalFields = {
        name: localProfile.name,
        grNumber: localProfile.grNumber,
        mobile: localProfile.mobile,
        contactedEmail: localProfile.contactedEmail,
        address: localProfile.address,
        city: localProfile.city,
    };

    const collegeFields = {
        collegeName: localProfile.collegeName,
        collegeAddress: localProfile.collegeAddress,
        branch: localProfile.branch,
        semester: localProfile.semester,
    };

    const handleInputChange = (key, value) => {
        // Live input filtering
        if (key === "mobile" || key === "grNumber") {
            value = value.replace(/\D/g, ""); // allow only digits
        }
        if (key === "name" || key === "city" || key === "branch") {
            value = value.replace(/[^A-Za-z\s]/g, ""); // only letters and spaces
        }
        setLocalProfile({ ...localProfile, [key]: value });
    };

    return (
        <div className="space-y-8">
            {/* Header */}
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

            {/* Top Card */}
            <div className="flex items-center gap-6 bg-white p-8 rounded-xl shadow-lg">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile"
                    className="w-24 h-24 rounded-full"
                />
                <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                        {localProfile.name}
                    </h3>
                    <p className="text-gray-600">{googleInfo?.email}</p>
                    <p className="text-gray-500 text-sm">
                        Username: {usernameInfo?.username}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
                {/* PERSONAL INFO */}
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            🧍‍♂️ Personal Information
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
                        {Object.entries(personalFields).map(([key, value]) => (
                            <div key={key}>
                                <label className="block text-gray-600 capitalize">
                                    {key.replace(/([A-Z])/g, " $1")}
                                </label>
                                <input
                                    type="text"
                                    value={value || ""}
                                    onChange={(e) => handleInputChange(key, e.target.value)}
                                    readOnly={!isEditingProfile}
                                    className={`w-full p-2 rounded-lg border ${isEditingProfile
                                        ? "bg-white border-purple-300"
                                        : "bg-gray-100 border-gray-200"
                                        }`}
                                />
                                {errors[key] && (
                                    <p className="text-red-500 text-sm">{errors[key]}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* COLLEGE INFO */}
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            🎓 College Information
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
                        {Object.entries(collegeFields).map(([key, value]) => (
                            <div key={key}>
                                <label className="block text-gray-600 capitalize">
                                    {key.replace(/([A-Z])/g, " $1")}
                                </label>
                                <input
                                    type="text"
                                    value={value || ""}
                                    onChange={(e) => handleInputChange(key, e.target.value)}
                                    readOnly={!isEditingProfile}
                                    className={`w-full p-2 rounded-lg border ${isEditingProfile
                                        ? "bg-white border-purple-300"
                                        : "bg-gray-100 border-gray-200"
                                        }`}
                                />
                                {errors[key] && (
                                    <p className="text-red-500 text-sm">{errors[key]}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* SAVE BUTTON */}
                {isEditingProfile && (
                    <button
                        type="submit"
                        disabled={isSaving}
                        className={`w-full py-3 rounded-lg shadow-lg font-semibold text-white transition ${isSaving
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105"
                            }`}
                    >
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                )}
            </form>
        </div>
    );
}
