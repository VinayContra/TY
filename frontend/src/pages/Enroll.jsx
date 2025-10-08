import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PhaseDetails() {
  const nav = useNavigate();

  // For now, hardcoded semester = 1 (later: fetch from user data)
  const [semester, setSemester] = useState(1);
  const [phaseOne, setPhaseOne] = useState(null);

  // ✅ Roadmap data per semester
  const roadmapData = {
    1: {
      title: "Phase 1: MERN Stack Development",
      duration: "6 months learning + 1 month project",
      objective:
        "Build a strong foundation in full-stack web development using the MERN (MongoDB, Express.js, React, Node.js) stack. You will finish this phase by creating a production-ready web application.",
      image:
        "https://img.freepik.com/premium-vector/programming-code-icon-abstract-robot-holding-programming-code-symbol-hand-coding-background_127544-1269.jpg",
      outcomes: [
        "Master HTML, CSS, JavaScript fundamentals",
        "Learn React for dynamic frontends",
        "Use Node.js & Express for scalable backends",
        "Manage data with MongoDB",
        "Complete a real-world project",
      ],
    },
    2: {
      title: "Phase 1: MERN Stack Development",
      duration: "6 months learning + 1 month project",
      objective:
        "Start with full-stack MERN development to quickly gain skills in both frontend and backend. Build your own capstone project as proof of skills.",
      image:
        "https://img.freepik.com/premium-vector/programming-code-icon-abstract-robot-holding-programming-code-symbol-hand-coding-background_127544-1269.jpg",
      outcomes: [
        "Frontend development with React",
        "Backend APIs using Node.js & Express",
        "Work with NoSQL databases",
        "Hands-on project for real-world exposure",
      ],
    },
    3: {
      title: "Phase 1: MERN Stack Development",
      duration: "6 months learning + 1 month project",
      objective:
        "Learn modern full-stack development skills to boost your profile with frontend + backend expertise. Wrap up with a project showcase.",
      image: "https://img.freepik.com/premium-vector/programming-code-icon-abstract-robot-holding-programming-code-symbol-hand-coding-background_127544-1269.jpg",
      outcomes: [
        "React and modern JS mastery",
        "API building and database integration",
        "Deploy full-stack apps",
      ],
    },
    4: {
      title: "Phase 1: Data Structures & Algorithms",
      duration: "7 months learning + 1 month practice",
      objective:
        "Focus on problem-solving skills through Data Structures and Algorithms. This phase will prepare you for coding interviews and competitive programming.",
      image: "https://img.freepik.com/premium-vector/programming-code-icon-abstract-robot-holding-programming-code-symbol-hand-coding-background_127544-1269.jpg",
      outcomes: [
        "Understand arrays, linked lists, trees, graphs",
        "Practice recursion & dynamic programming",
        "Improve coding problem-solving speed",
        "Mock interview preparation",
      ],
    },
    5: {
      title: "Phase 1: Data Structures & Algorithms",
      duration: "6 months learning + 1 month practice",
      objective:
        "Sharpen your algorithmic thinking and problem-solving. This is essential for top company placement exams.",
      image: "https://img.freepik.com/premium-vector/programming-code-icon-abstract-robot-holding-programming-code-symbol-hand-coding-background_127544-1269.jpg",
      outcomes: [
        "Master DSA concepts",
        "Coding challenges & competitive programming",
        "Interview-focused problem sets",
      ],
    },
  };

  useEffect(() => {
    setPhaseOne(roadmapData[semester] || roadmapData[1]); // fallback semester 1
  }, [semester]);

  const handleEnroll = () => {
    alert(`🎉 You are enrolled in ${phaseOne.title}! Redirecting to Dashboard...`);
    nav("/dashboard");
  };

  if (!phaseOne) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white text-gray-900 flex flex-col items-center py-12 px-6">
      {/* Title */}
      <h1 className="text-5xl font-extrabold mb-10 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow text-center">
        {phaseOne.title}
      </h1>

      {/* Card */}
      <div className="max-w-5xl w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row hover:shadow-pink-200 transition">
        {/* Image */}
        <div className="md:w-1/2 flex justify-center items-center bg-gradient-to-br from-purple-100 to-pink-100 p-6">
          <img
            src={phaseOne.image}
            alt={phaseOne.title}
            className="w-80 rounded-xl shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">Duration</h2>
          <p className="text-gray-700 mb-6">{phaseOne.duration}</p>

          <h2 className="text-2xl font-bold text-purple-700 mb-4">
            Course Objective
          </h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            {phaseOne.objective}
          </p>

          <h2 className="text-2xl font-bold text-purple-700 mb-4">
            Learning Outcomes
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
            {phaseOne.outcomes.map((outcome, index) => (
              <li key={index}>{outcome}</li>
            ))}
          </ul>

          <button
            onClick={handleEnroll}
            className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:scale-105 transition"
          >
            🚀 Enroll & Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
