import { Bell, Search } from "lucide-react";

export default function Sidebar({ setActiveSection, activeSection }) {
    return (
        <aside className="w-64 bg-white/70 backdrop-blur-xl shadow-xl p-6 flex flex-col justify-between">
            <div>
                <h1 className="text-2xl font-extrabold text-purple-700 mb-10">
                    Placement <span className="text-pink-600">Roadmap</span>
                </h1>
                <nav className="space-y-3">
                    {["dashboard", "my-learnings", "internship", "placement", "resume"].map(
                        (section) => (
                            <button
                                key={section}
                                onClick={() => setActiveSection(section)}
                                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${activeSection === section
                                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow"
                                    : "hover:bg-purple-100 text-gray-700"
                                    }`}
                            >
                                {section === "dashboard" && "🏠 Dashboard"}
                                {section === "my-learnings" && "📚 My Learnings"}
                                {section === "internship" && "💼 Internship"}
                                {section === "placement" && "🎯 Placement"}
                                {section === "resume" && "📄 Resume Builder"}
                            </button>
                        )
                    )}
                </nav>
            </div>
            <p className="text-xs text-gray-500 mt-10">
                © {new Date().getFullYear()} Placement Roadmap
            </p>
        </aside>
    );
}
