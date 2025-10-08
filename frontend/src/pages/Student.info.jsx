import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setStudentInfo } from "../redux/studentSlice";
import StudentSection from "../Components/StudentSection";
import CollegeSection from "../Components/CollegeSection";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const StudentInfo = () => {
    const dispatch = useDispatch();
    const student = useSelector((state) => state.student);
    const navigate = useNavigate();

    const [openSections, setOpenSections] = useState({ student: true, college: true });
    const [formData, setFormData] = useState({
        name: "",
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

    const toggleSection = (section) => {
        setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const newErrors = {};
        const requiredFields = [
            "name",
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

        if (formData.contactedEmail && !/\S+@\S+\.\S+/.test(formData.contactedEmail)) {
            newErrors.contactedEmail = "Enter a valid email";
        }

        setErrors(newErrors);

        // Open sections with errors automatically
        setOpenSections({
            student: ["name", "contactedEmail"].some((f) => newErrors[f]),
            college: ["collegeName", "grNumber", "collegeAddress", "city", "semester", "branch"].some((f) => newErrors[f])
        });

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        // Save data in Redux
        dispatch(setStudentInfo(formData));
        console.log(student);
        alert("✅ Student & College information saved successfully!");
        navigate("/roadmap")
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center py-10">
            <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Student Information</h1>

                <StudentSection
                    open={openSections.student}
                    toggleSection={toggleSection}
                    formData={formData}
                    errors={errors}
                    handleChange={handleChange}
                />

                <CollegeSection
                    open={openSections.college}
                    toggleSection={toggleSection}
                    formData={formData}
                    errors={errors}
                    handleChange={handleChange}
                />

                <div className="text-center mt-8">
                    <button type="submit" className="bg-blue-600 text-white px-8 py-2.5 rounded-lg hover:bg-blue-700 transition font-medium shadow-md" >
                        Save Information
                    </button>
                </div>
            </form>
        </div>
    );
};

export default StudentInfo;
