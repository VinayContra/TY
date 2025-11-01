import { useState } from "react";

export default function ResumeBuilder({ setActiveSection, userProfile, resumeSkills }) {
    // const [resumeSkills, setResumeSkills] = useState([]);
    const [customSkills, setCustomSkills] = useState([]);
    const [newCustomSkill, setNewCustomSkill] = useState("");
    const [uploadedResume, setUploadedResume] = useState(null);
    console.log(resumeSkills);
    const handleAddCustomSkill = () => {
        if (newCustomSkill.trim()) {
            setCustomSkills([...customSkills, newCustomSkill.trim()]);
            setNewCustomSkill("");
        }
    };
    const handleResumeUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedResume(file.name);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-purple-700 mb-4">
                    📄 Resume Builder
                </h2>
                <button
                    onClick={() => setActiveSection("dashboard")}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                    &larr; Back to Dashboard
                </button>
            </div>
            {userProfile.completedCourses.length === 0 ? (
                <div className="text-center mt-20">
                    <p className="text-gray-600 text-lg">
                        Complete your first phase to unlock the Resume Builder and auto-generate skills.
                    </p>
                </div>
            ) : (
                <>
                    <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                            Completed Courses & Projects
                        </h3>
                        {userProfile.completedCourses.map((course, index) => (
                            <div key={index} className="border-b pb-3 mb-3">
                                <p className="font-semibold text-purple-600">{course.title}</p>
                                <p className="text-sm text-gray-500">Duration: {course.duration}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Generated Skills (from completed phases)
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {resumeSkills.map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Add Your Own Skills
                        </h3>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newCustomSkill}
                                onChange={(e) => setNewCustomSkill(e.target.value)}
                                placeholder="e.g., Python, C++"
                                className="flex-1 p-2 border rounded-lg"
                            />
                            <button
                                onClick={handleAddCustomSkill}
                                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
                            >
                                Add
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {customSkills.map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-pink-200 text-pink-800 rounded-full text-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                            Upload Your Own Resume
                        </h3>
                        <div className="flex items-center gap-4">
                            <input
                                type="file"
                                onChange={handleResumeUpload}
                                className="block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-full file:border-0
                        file:text-sm file:font-semibold
                        file:bg-purple-50 file:text-purple-700
                        hover:file:bg-purple-100"
                            />
                            {uploadedResume && (
                                <span className="text-sm text-green-600 font-medium">
                                    File uploaded: {uploadedResume}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <button className="px-6 py-3 bg-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition">
                            Export as PDF (Generate Resume)
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
