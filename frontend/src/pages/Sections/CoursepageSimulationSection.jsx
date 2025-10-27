import { react } from "react"

export default function CoursePageSimulation({ phase, onBack, onMarkAsDone }) {
    const modules = ["Introduction to Setup", "React Fundamentals", "Node.js & Express API", "MongoDB & ORMs", "Final Project Deployment"];
    return (
        <div className="space-y-6">
            <button
                onClick={onBack}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition flex items-center gap-2"
            >
                &larr; Back to Dashboard
            </button>
            <h2 className="text-3xl font-bold text-purple-700">{phase.title} Course Dashboard</h2>
            <p className="text-lg text-gray-600">Current Progress: **{phase.progress}%**</p>

            <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                    style={{ width: `${phase.progress}%` }}
                ></div>
            </div>

            <h3 className="text-2xl font-semibold text-gray-800 pt-4">Modules</h3>
            <div className="space-y-3">
                {modules.map((moduleTitle, index) => {
                    // Calculate expected progress after this module
                    const nextProgress = (index + 1) * 20;
                    const isCompleted = phase.progress >= nextProgress;
                    // The "Mark as Done" button should only appear for the module immediately following the current progress.
                    const isNextModule = phase.progress === nextProgress - 20;

                    return (
                        <div key={index} className={`p-4 rounded-lg border flex justify-between items-center ${isCompleted ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200'}`}>
                            <span className={`font-medium ${isCompleted ? 'text-green-700' : 'text-gray-700'}`}>
                                {isCompleted ? '✅' : index + 1} - {moduleTitle}
                            </span>

                            {isCompleted ? (
                                <span className="text-sm text-green-500">Completed</span>
                            ) : isNextModule && phase.progress < 100 ? (
                                <button
                                    onClick={() => onMarkAsDone(phase.id)}
                                    className="px-4 py-1 text-sm bg-purple-600 text-white rounded hover:bg-purple-700 transition"
                                >
                                    Mark as Done
                                </button>
                            ) : (
                                <span className="text-sm text-gray-500">Locked</span>
                            )}
                        </div>
                    );
                })}
            </div>
            {phase.progress === 100 && (
                <div className="text-center pt-6">
                    <p className="text-xl font-bold text-pink-600">PHASE COMPLETED! Check your Certificates and Resume.</p>
                </div>
            )}
        </div>
    );
};