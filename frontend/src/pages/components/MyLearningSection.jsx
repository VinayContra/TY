import React from 'react'

export default function MyLearningSection({ setActiveSection, phases, handleGoToCourse, setSelectedPhase }) {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-purple-700 mb-4">
                    📚 My Learnings
                </h2>
                <button
                    onClick={() => setActiveSection("dashboard")}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                    &larr; Back to Dashboard
                </button>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800">My Enrolled Courses</h3>
            {phases.filter(p => p.isEnrolled).length > 0 ? (
                phases.filter(p => p.isEnrolled).map(phase => (
                    <div
                        key={phase.id}
                        onClick={() => handleGoToCourse(phase)}
                        className="bg-white p-6 rounded-xl shadow-lg space-y-4 cursor-pointer hover:shadow-xl transition"
                    >
                        <h4 className="text-xl font-semibold text-purple-700">{phase.title}</h4>
                        <div className="flex flex-col gap-2">
                            <p className="font-medium text-purple-600">Progress: {phase.progress}%</p>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full"
                                    style={{ width: `${phase.progress}%` }}
                                ></div>
                            </div>

                            {phase.progress < 100 ? (
                                <p className="text-sm text-gray-500 pt-2">Click to continue learning.</p>
                            ) : (
                                <p className="text-lg font-bold text-green-600 pt-2">✅ Phase Completed! (Click to Review)</p>
                            )}
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center mt-6 p-8 bg-white rounded-xl shadow">
                    <p className="text-lg text-gray-600">You are not yet enrolled in any phases. Go to the **Dashboard** to enroll!</p>
                </div>
            )}

            <h3 className="text-2xl font-semibold text-gray-800 pt-6">Upcoming Phases</h3>
            <div className="grid md:grid-cols-2 gap-4">
                {phases.filter(p => !p.isEnrolled).map((phase) => (
                    <div
                        key={phase.id}
                        onClick={() => setSelectedPhase(phase)} // Makes upcoming phases clickable
                        className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition ${phase.locked ? 'bg-gray-100 opacity-80' : 'bg-white hover:bg-purple-50'}`}
                    >
                        <p className="font-semibold text-gray-700">{phase.title}</p>
                        <p className="text-sm text-gray-500">{phase.duration}</p>
                        {phase.locked ? (
                            <p className="text-xs text-red-500 mt-1">Locked - Complete Phase {phase.id - 1} (100%)</p>
                        ) : (
                            <p className="text-xs text-green-500 mt-1">Available for Enrollment (Click to view)</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
