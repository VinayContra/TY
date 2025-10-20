import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStudentInfo } from "../redux/studentSlice";
import StudentSection from "../Components/StudentSection";
import CollegeSection from "../Components/CollegeSection";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { findAndUpdateStudent } from "../redux/studentThunks";

const StudentInfo = () => {
    const dispatch = useDispatch();
    const student = useSelector((state) => state.student);
    const navigate = useNavigate();

    const [openSections, setOpenSections] = useState({
        student: true,
        college: true,
    });

    const [formData, setFormData] = useState({
        username: "",
        firstName: "",
        lastName: "",
        contactedEmail: "",
        mobile: "",
        address: "",
        collegeName: "",
        grNumber: "",
        collegeAddress: "",
        city: "",
        semester: "",
        branch: "",
    });

    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const toggleSection = (section) => {
        setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // ✅ Username change handler with real-time availability check
    const handleUsernameChange = (e) => {
        const value = e.target.value.trim();

        // Update username field immediately
        setFormData((prev) => ({ ...prev, username: value }));
        setStatus(null);

        // Don't check empty values
        if (value.length === 0) {
            setStatus(null);
            return;
        }

        setLoading(true);

        const backendURL = import.meta.env.VITE_BACKEND_URL;

        axios
            .post(
                `${backendURL}/student/uniqUserName`,
                { username: value },
                { withCredentials: true }
            )
            .then((res) => {
                // expect backend to send { available: true/false } or similar
                if (res.data?.available === false) {
                    setStatus("taken");
                } else {
                    setStatus("available");
                }
            })
            .catch((error) => {
                console.error("Username check failed:", error);
                setStatus("taken"); // fallback: assume taken on error
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const validate = () => {
        const newErrors = {};
        const requiredFields = [
            "username",
            "firstName",
            "lastName",
            "contactedEmail",
            "collegeName",
            "grNumber",
            "collegeAddress",
            "city",
            "semester",
            "branch",
        ];

        requiredFields.forEach((field) => {
            if (!formData[field].trim()) {
                newErrors[field] = "This field is required";
            }
        });

        if (
            formData.contactedEmail &&
            !/\S+@\S+\.\S+/.test(formData.contactedEmail)
        ) {
            newErrors.contactedEmail = "Enter a valid email";
        }

        if (status !== "available") {
            newErrors.username = "Please choose an available username";
        }

        setErrors(newErrors);

        // auto open error sections
        setOpenSections({
            student: ["name", "contactedEmail"].some((f) => newErrors[f]),
            college: [
                "collegeName",
                "grNumber",
                "collegeAddress",
                "city",
                "semester",
                "branch",
            ].some((f) => newErrors[f]),
        });

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        // save data to redux
        dispatch(setStudentInfo(formData));
        dispatch(findAndUpdateStudent(formData))
        alert("✅ Information saved successfully!");
        // console.log(formData);
        // navigate("/roadmap");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-white flex items-center justify-center px-4 py-10">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-gray-200"
            >
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                        Student Information
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Fill out your details carefully to create your personalized
                        roadmap.
                    </p>
                </div>

                {/* 🔸 Username Section */}
                <div className="bg-gradient-to-r from-indigo-50 via-white to-pink-50 p-5 rounded-xl shadow-inner border mb-10 flex justify-center">
                    <div className="w-full max-w-xs">
                        <label
                            htmlFor="username"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                            Enter a Unique Username
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                id="username"
                                value={formData.username}
                                onChange={handleUsernameChange}
                                placeholder="e.g. coolstudent123"
                                className={`w-full px-3 py-2 text-sm rounded-lg border outline-none transition duration-300 ${status === "taken"
                                    ? "border-red-500 focus:ring-2 focus:ring-red-400"
                                    : status === "available"
                                        ? "border-green-500 focus:ring-2 focus:ring-green-400"
                                        : "border-gray-300 focus:ring-2 focus:ring-indigo-300"
                                    }`}
                            />
                        </div>

                        {loading && (
                            <p className="text-xs text-gray-600 mt-2 animate-pulse">
                                ⏳ Checking...
                            </p>
                        )}
                        {status === "taken" && (
                            <p className="text-xs text-red-600 mt-2">
                                ❌ Username is already taken.
                            </p>
                        )}
                        {status === "available" && (
                            <p className="text-xs text-green-600 mt-2">
                                ✅ Username is available!
                            </p>
                        )}
                        {errors.username && (
                            <p className="text-xs text-red-600 mt-2">{errors.username}</p>
                        )}
                    </div>
                </div>

                {/* Student Section */}
                <div className="mb-8">
                    <StudentSection
                        open={openSections.student}
                        toggleSection={toggleSection}
                        formData={formData}
                        errors={errors}
                        handleChange={handleChange}
                    />
                </div>

                {/* College Section */}
                <div>
                    <CollegeSection
                        open={openSections.college}
                        toggleSection={toggleSection}
                        formData={formData}
                        errors={errors}
                        handleChange={handleChange}
                    />
                </div>

                {/* Submit Button */}
                <div className="text-center mt-10">
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-10 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg text-lg font-semibold shadow-lg hover:scale-105 transition disabled:opacity-50"
                    >
                        Save Information
                    </button>
                </div>
            </form>
        </div>
    );
};

export default StudentInfo;
