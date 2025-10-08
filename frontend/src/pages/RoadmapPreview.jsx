import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function RoadmapPreview() {

  const [phases, setPhases] = useState([]);
  const navigate = useNavigate();
  const student = useSelector((state) => state.student);
  const [semester, setSemester] = useState(student.studentInfo.semester);


  const roadmapData = {
    1: [
      { title: "Phase 1: MERN Stack", duration: "6 months learning + 1 month project" },
      { title: "Phase 2: DSA", duration: "7 months learning + 1 month practice" },
      { title: "Phase 3: Industry Demands", duration: "8 months" },
      { title: "Phase 4: Personal Requirements", duration: "6 months" },
      { title: "Phase 5: Internship", duration: "6 months" },
    ],
    2: [
      { title: "Phase 1: MERN Stack", duration: "6 months learning + 1 month project" },
      { title: "Phase 2: DSA", duration: "7 months learning + 1 month practice" },
      { title: "Phase 3: Industry Demands", duration: "8 months" },
      { title: "Phase 4: Personal Requirements", duration: "6 months" },
      { title: "Phase 5: Internship", duration: "6 months" },
    ],
    3: [
      { title: "Phase 1: MERN Stack", duration: "6 months learning + 1 month project" },
      { title: "Phase 2: DSA", duration: "7 months learning + 1 month practice" },
      { title: "Phase 3: Industry Demands", duration: "7 months" },
      { title: "Phase 4: Personal Requirements", duration: "2 months" },
      { title: "Phase 5: Internship", duration: "6 months" },
    ],
    4: [
      { title: "Phase 1: DSA", duration: "7 months learning + 1 month practice" },
      { title: "Phase 2: Industry Demands", duration: "7 months" },
      { title: "Phase 3: Personal Requirements", duration: "3 months" },
      { title: "Phase 4: Internship", duration: "6 months" },
    ],
    5: [
      { title: "Phase 1: DSA", duration: "6 months learning + 1 month practice" },
      { title: "Phase 2: Industry Demands", duration: "5 months" },
      { title: "Phase 3: Internship", duration: "6 months" },
    ],
  };

  useEffect(() => {
    setPhases(roadmapData[semester] || roadmapData[1]);
  }, [semester]);

  const handleAgree = () => {
    alert("Roadmap accepted! Redirecting to Dashboard...");
    navigate("/dashboard");
  };

  const handleCancel = () => {
    alert("❌ You canceled roadmap selection.");
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-purple-100 via-pink-50 to-white flex flex-col items-center py-12 px-6">
      {/* Background glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>

      {/* Title */}
      <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow">
        Your Personalized Roadmap
      </h1>
      <p className="text-lg text-gray-700 mb-12 max-w-2xl text-center leading-relaxed">
        Based on your semester information, here’s the curated learning path to make you
        placement ready. Please review the phases and confirm to get started.
      </p>

      {/* Phases */}
      <div className="w-full max-w-4xl space-y-6">
        {phases.map((phase, index) => (
          <div
            key={index}
            className="relative p-6 rounded-2xl shadow-lg bg-white/70 backdrop-blur-md hover:shadow-2xl transition border border-purple-200 group"
          >
            {/* Step circle */}
            <div className="absolute -left-6 top-6 w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold shadow-lg">
              {index + 1}
            </div>

            <h2 className="text-xl font-bold text-purple-700 group-hover:text-pink-600 transition">
              {phase.title}
            </h2>
            <p className="text-gray-700 mt-2">{phase.duration}</p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-8 mt-16">
        <button
          onClick={handleAgree}
          className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-lg hover:scale-110 transform transition text-lg font-semibold flex items-center gap-2"

        >
          ✅ Agree & Get Started
        </button>
        <button
          onClick={handleCancel}
          className="px-10 py-4 border-2 border-gray-400 text-gray-700 rounded-xl hover:bg-gray-100 hover:shadow-md transition text-lg font-semibold flex items-center gap-2"
        >
          ❌ Cancel
        </button>
      </div>
    </div>
  );
}
