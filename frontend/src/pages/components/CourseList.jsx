import { LockClosedIcon } from "@heroicons/react/24/solid";
import { BookOpenIcon, LockOpenIcon } from "lucide-react";

export default function CourseList({ phases, setSelectedPhase, semester }) {

    return (
        <>
            <h2 className="text-3xl font-bold text-purple-700 mb-8">
                Your Learning Roadmap (Semester {semester})
            </h2>
            <div className={`grid ${phases.length === 1 ? "md:grid-cols-1" : phases.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-8`}>
                {phases.map((phase) => (
                    <div
                        key={phase.id}
                        onClick={() => setSelectedPhase(phase)}
                        className={`p-6 rounded-2xl shadow-lg cursor-pointer transition transform hover:scale-105 ${phase.locked
                            ? "bg-gray-100 opacity-80"
                            : phase.isEnrolled
                                ? "bg-gradient-to-br from-green-50 to-white hover:shadow-green-200"
                                : "bg-gradient-to-br from-purple-50 via-pink-50 to-white hover:shadow-pink-200"
                            }`}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <h3 className={`text-xl font-semibold ${phase.locked ? "text-gray-500" : (phase.isEnrolled ? "text-green-700" : "text-purple-700")}`}>
                                {phase.title}
                            </h3>
                            {phase.locked ? (
                                <LockClosedIcon className="w-6 h-6 text-gray-400" />
                            ) : (
                                phase.isEnrolled ? (
                                    <BookOpenIcon className="w-6 h-6 text-green-600" />
                                ) : (
                                    <LockOpenIcon className="w-6 h-6 text-purple-600" />
                                )
                            )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{phase.duration}</p>
                        <p className="text-sm font-medium text-gray-500">{phase.objective}</p>
                        {phase.isEnrolled && (
                            <div className="mt-4">
                                <p className="text-xs text-green-600 font-semibold mb-1">Progress: {phase.progress}%</p>
                                <div className="w-full bg-gray-200 rounded-full h-1.5">
                                    <div
                                        className="bg-gradient-to-r from-green-500 to-teal-500 h-1.5 rounded-full"
                                        style={{ width: `${phase.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
}
