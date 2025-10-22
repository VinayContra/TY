import React, { useState, useEffect } from "react";
import {
  BellIcon,
  LockClosedIcon,
  LockOpenIcon,
} from "@heroicons/react/24/solid";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useSelector } from "react-redux";


export default function Dashboard() {
  const [phases, setPhases] = useState([]);
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const student = useSelector((state) => state.student);

  const [semester, setSemester] = useState(student.studentInfo.semester || 1);


  // Roadmap data (for semester 1/2)
  const roadmapData = {
    1: [
      {
        id: 1,
        title: "Phase 1: MERN Stack Development",
        duration: "6 months learning + 1 month project",
        description:
          "Learn full-stack web development using the MERN stack — MongoDB, Express, React, and Node.js.",
        topics: [
          "HTML, CSS, JavaScript",
          "React Fundamentals",
          "Node.js + Express.js",
          "MongoDB & Deployment",
        ],
        objective:
          "Build end-to-end web applications and prepare for industry-grade development.",
        charges: "₹499 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: DSA Mastery",
        duration: "7 months + 1 month practice",
        description:
          "Master problem-solving and algorithmic thinking for interviews.",
        topics: ["Arrays", "Trees", "Graphs", "Dynamic Programming"],
        objective:
          "Sharpen coding interview skills and improve competitive programming logic.",
        charges: "₹699 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Industry Demands",
        duration: "8 months",
        description: "Focus on trending tools and technologies.",
        topics: ["Cloud", "AI/ML Basics", "DevOps Fundamentals"],
        objective:
          "Prepare for new-age technologies and project management workflows.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 4,
        title: "Phase 4: Personal Development",
        duration: "6 months",
        description:
          "Improve communication, professional etiquette, and soft skills.",
        topics: ["Public Speaking", "Mock Interviews", "Resume Writing"],
        objective:
          "Develop professional confidence and readiness for placements.",
        charges: "₹299 / month",
        locked: true,
      },
      {
        id: 5,
        title: "Phase 5: Internship",
        duration: "6 months",
        description: "Gain real-world project experience.",
        topics: ["Team Collaboration", "Live Projects", "Reports"],
        objective: "Apply technical knowledge practically in an internship.",
        charges: "Free",
        locked: true,
      },
    ],

    3: [
      {
        id: 1,
        title: "Phase 1: MERN Stack Development",
        duration: "6 months learning + 1 month project",
        description: "Full-stack development with MERN stack.",
        topics: ["React", "Node.js", "Express", "MongoDB"],
        objective:
          "Develop scalable web apps and deploy your own projects.",
        charges: "₹499 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: DSA Mastery",
        duration: "7 months + 1 month practice",
        description: "Data structures & algorithms for interviews.",
        topics: ["Sorting", "Recursion", "Trees", "Graphs", "DP"],
        objective:
          "Excel in problem-solving for top tech companies.",
        charges: "₹699 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Industry Demands",
        duration: "7 months",
        description: "Learn in-demand technologies.",
        topics: ["Cloud Basics", "API Design", "Agile Tools"],
        objective: "Understand tools used in real projects.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 4,
        title: "Phase 4: Personal Development",
        duration: "2 months",
        description: "Enhance communication and career readiness.",
        topics: ["Interview Prep", "Confidence Building"],
        objective: "Improve professional presentation skills.",
        charges: "₹299 / month",
        locked: true,
      },
      {
        id: 5,
        title: "Phase 5: Internship",
        duration: "6 months",
        description: "Apply your skills in real internships.",
        topics: ["Live Projects", "Intern Reports"],
        objective:
          "Get exposure to professional environments.",
        charges: "Free",
        locked: true,
      },
    ],

    4: [
      {
        id: 1,
        title: "Phase 1: DSA Mastery",
        duration: "7 months + 1 month practice",
        description: "Focus on problem-solving and algorithms.",
        topics: ["Arrays", "Trees", "Graphs", "DP"],
        objective: "Crack technical interviews with ease.",
        charges: "₹699 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: Industry Demands",
        duration: "7 months",
        description: "Learn relevant technologies like DevOps and Cloud.",
        topics: ["AWS Basics", "CI/CD Pipelines"],
        objective: "Stay industry ready.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Personal Development",
        duration: "3 months",
        description:
          "Enhance professional communication and presentation skills.",
        topics: ["Mock Interviews", "Soft Skills"],
        objective: "Boost employability readiness.",
        charges: "₹299 / month",
        locked: true,
      },
      {
        id: 4,
        title: "Phase 4: Internship",
        duration: "6 months",
        description: "Internship program for live projects.",
        topics: ["Team projects", "Mentorship"],
        objective: "Real experience with ongoing projects.",
        charges: "Free",
        locked: true,
      },
    ],

    5: [
      {
        id: 1,
        title: "Phase 1: DSA Mastery",
        duration: "6 months + 1 month practice",
        description:
          "Sharpen DSA concepts for placement preparation.",
        topics: ["Linked Lists", "Graphs", "DP"],
        objective:
          "Get confident solving coding interview problems.",
        charges: "₹699 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: Industry Demands",
        duration: "5 months",
        description:
          "Focus on final year practical technologies.",
        topics: ["DevOps", "Cloud", "AI Fundamentals"],
        objective: "Complete your portfolio with practical knowledge.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Internship",
        duration: "6 months",
        description: "Complete mandatory internship program.",
        topics: ["Industry Project", "Reports"],
        objective: "Gain real-time experience.",
        charges: "Free",
        locked: true,
      },
    ],
  };

  useEffect(() => {
    setPhases(roadmapData[semester]);
  }, [semester]);

  const handlePayAndEnroll = () => {
    alert("🎉 You are now enrolled in this phase! Redirecting to dashboard...");
    setSelectedPhase(null);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#f5e8ff] via-[#fde2f5] to-[#e0f2fe]">
      {/* Sidebar */}
      <aside className="w-64 bg-white/70 backdrop-blur-xl shadow-xl p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-purple-700 mb-10">
            Placement <span className="text-pink-600">Roadmap</span>
          </h1>
          <nav className="space-y-3">
            {["dashboard", "internship", "placement", "resume"].map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${activeSection === section
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow"
                  : "hover:bg-purple-100 text-gray-700"
                  }`}
              >
                {section === "dashboard" && "🏠 Dashboard"}
                {section === "internship" && "💼 Internship"}
                {section === "placement" && "🎯 Placement"}
                {section === "resume" && "📄 Resume Builder"}
              </button>
            ))}
          </nav>
        </div>
        <p className="text-xs text-gray-500 mt-10">
          © {new Date().getFullYear()} Placement Roadmap
        </p>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 relative">
        {/* Topbar */}
        <div className="flex justify-end items-center mb-8 gap-6 relative">
          {/* Notifications */}
          <div className="relative">
            <BellIcon
              className="w-7 h-7 text-gray-700 cursor-pointer hover:text-pink-600 transition"
              onClick={() => setShowNotifications(!showNotifications)}
            />
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl p-4 text-sm text-gray-600 border border-gray-100">
                🔔 No new notifications
              </div>
            )}
          </div>

          {/* Profile */}
          <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-lg shadow hover:bg-purple-50 transition">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Profile"
                className="w-9 h-9 rounded-full"
              />
              <ChevronDownIcon className="w-5 h-5 text-gray-500" />
            </Menu.Button>
            <Menu.Items className="absolute right-0 mt-2 w-56 rounded-lg bg-white shadow-xl ring-1 ring-black ring-opacity-5 z-50">
              <div className="p-2 space-y-1">
                {[
                  "My Account",
                  "Personal Information",
                  "My Learnings",
                  "Settings",
                  "Logout",
                ].map((item) => (
                  <Menu.Item key={item}>
                    {() => (
                      <button className="w-full text-left px-4 py-2 rounded hover:bg-purple-100 text-gray-700">
                        {item}
                      </button>
                    )}
                  </Menu.Item>
                ))}
              </div>
            </Menu.Items>
          </Menu>
        </div>

        {/* Dashboard Section */}
        {activeSection === "dashboard" && (
          <>
            <h2 className="text-3xl font-bold text-purple-700 mb-8">
              Your Learning Roadmap
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {phases.map((phase) => (
                <div
                  key={phase.id}
                  onClick={() => setSelectedPhase(phase)}
                  className={`p-6 rounded-2xl shadow-lg cursor-pointer transition transform hover:scale-105 ${phase.locked
                    ? "bg-gray-100 opacity-75"
                    : "bg-gradient-to-br from-purple-50 via-pink-50 to-white hover:shadow-pink-200"
                    }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3
                      className={`text-xl font-semibold ${phase.locked ? "text-gray-500" : "text-purple-700"
                        }`}
                    >
                      {phase.title}
                    </h3>
                    {phase.locked ? (
                      <LockClosedIcon className="w-6 h-6 text-gray-400" />
                    ) : (
                      <LockOpenIcon className="w-6 h-6 text-green-600" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{phase.duration}</p>
                  <p className="text-sm text-gray-500">{phase.objective}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Internship Section */}
        {activeSection === "internship" && (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Internship Section
            </h2>
            <p className="text-gray-600 text-lg">
              🚫 Currently no eligible internships available. Complete more
              phases to unlock opportunities.
            </p>
          </div>
        )}

        {/* Placement Section */}
        {activeSection === "placement" && (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Placement Section
            </h2>
            <p className="text-gray-600 text-lg">
              🎓 No placement opportunities available yet. Complete all Phases to
              become eligible.
            </p>
          </div>
        )}

        {/* Resume Builder */}
        {activeSection === "resume" && (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Resume Builder
            </h2>
            <p className="text-gray-600 text-lg">
              ✨ Coming soon: Generate your ATS-compliant resume directly here.
            </p>
          </div>
        )}

        {/* Phase Details Modal */}
        {selectedPhase && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white/95 rounded-2xl shadow-2xl p-8 w-[90%] max-w-4xl relative overflow-y-auto max-h-[90vh]">
              <button
                onClick={() => setSelectedPhase(null)}
                className="absolute top-4 right-4 text-gray-600 hover:text-red-600 text-2xl"
              >
                ✖
              </button>

              <h2 className="text-3xl font-extrabold text-purple-700 mb-4">
                {selectedPhase.title}
              </h2>
              <p className="text-gray-700 mb-4">
                <b>Description:</b> {selectedPhase.description}
              </p>
              <p className="text-gray-700 mb-4">
                <b>Duration:</b> {selectedPhase.duration}
              </p>
              <p className="text-gray-700 mb-4">
                <b>Level:</b> {selectedPhase.level}
              </p>
              <p className="text-gray-700 mb-4">
                <b>Instructor:</b> {selectedPhase.instructor}
              </p>
              <p className="text-gray-700 mb-4">
                <b>Effort:</b> {selectedPhase.effort}
              </p>
              <p className="text-gray-700 mb-4">
                <b>Certificate:</b> {selectedPhase.certificate}
              </p>
              <p className="text-gray-700 mb-4">
                <b>Objective:</b> {selectedPhase.objective}
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-4">
                {selectedPhase.topics.map((topic, i) => (
                  <li key={i}>{topic}</li>
                ))}
              </ul>
              <p className="text-lg font-semibold text-purple-600 mb-6">
                Course Charges: {selectedPhase.charges}
              </p>

              {selectedPhase.locked ? (
                <p className="text-red-500 font-semibold text-center">
                  🔒 Complete the previous phase to unlock this one.
                </p>
              ) : (
                <button
                  onClick={handlePayAndEnroll}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                >
                  💳 Pay & Enroll
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
