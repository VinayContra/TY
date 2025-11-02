import React, { useState } from "react";

export default function CoursePageSimulation({ phase, onBack, onMarkAsDone }) {
    const [selectedModule, setSelectedModule] = useState(null);

    // Get modules from phase data or use default
    const getModules = () => {
        if (phase.module && typeof phase.module === 'object') {
            return Object.entries(phase.module).map(([key, value]) => ({
                id: key,
                name: value.name || value,
                markAsDone: value.markAsDone || false,
            }));
        }
        // Default modules for backward compatibility
        return ["Introduction to Setup", "React Fundamentals", "Node.js & Express API", "MongoDB & ORMs", "Final Project Deployment"].map((name, index) => ({
            id: index + 1,
            name,
            markAsDone: false,
        }));
    };

    const modules = getModules();
    const hasYouTubePlaylist = phase.youtubePlaylistId;

    // Determine which playlist to show based on course content
    const getPlaylistInfo = () => {
        if (!phase.youtubePlaylistId) return null;
        
        const titleLower = phase.title.toLowerCase();
        
        // Check if it's DSA course - Phase 2 or any phase with DSA in title
        const isDSA = titleLower.includes('dsa') || 
                      titleLower.includes('data structure') ||
                      titleLower.includes('algorithm') ||
                      phase.id === 2; // Phase 2 is always DSA
        
        // Check if it's MERN/Web Dev course - Phase 1 (except semester 3,4 where Phase 1 is DSA)
        const isWebDev = (titleLower.includes('mern') ||
                         titleLower.includes('web') ||
                         titleLower.includes('stack')) && !isDSA;
        
        if (isDSA) {
            return {
                playlistId: phase.youtubePlaylistId,
                source: "Striver's DSA Series",
                embedUrl: `https://www.youtube.com/embed/videoseries?list=${phase.youtubePlaylistId}&rel=0&modestbranding=1`
            };
        } else if (isWebDev) {
            return {
                playlistId: phase.youtubePlaylistId,
                source: "Chai Aur Code",
                embedUrl: `https://www.youtube.com/embed/videoseries?list=${phase.youtubePlaylistId}&rel=0&modestbranding=1`
            };
        }
        
        return {
            playlistId: phase.youtubePlaylistId,
            source: "Course Videos",
            embedUrl: `https://www.youtube.com/embed/videoseries?list=${phase.youtubePlaylistId}&rel=0&modestbranding=1`
        };
    };

    const playlistInfo = getPlaylistInfo();

    const calculateModuleProgress = (moduleIndex) => {
        const totalModules = modules.length;
        const progressPerModule = 100 / totalModules;
        return (moduleIndex + 1) * progressPerModule;
    };

    const handleModuleClick = (module) => {
        if (selectedModule?.id === module.id) {
            setSelectedModule(null);
        } else {
            setSelectedModule(module);
        }
    };

    return (
        <div className="space-y-6 p-6 bg-gradient-to-br from-violet-50 via-purple-50 to-white min-h-screen">
            <button
                onClick={onBack}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition flex items-center gap-2"
            >
                &larr; Back to Dashboard
            </button>

            <div className="bg-white/70 backdrop-blur-xl rounded-xl p-6 shadow-lg">
                <h2 className="text-3xl font-bold text-purple-700 mb-2">{phase.title} Course Dashboard</h2>
                <p className="text-lg text-gray-600 mb-4">Current Progress: <strong>{phase.progress}%</strong></p>

                <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
                    <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-300"
                        style={{ width: `${phase.progress}%` }}
                    ></div>
                </div>

                {/* YouTube Playlist Section - Only show if enrolled and playlist exists */}
                {playlistInfo && hasYouTubePlaylist && (
                    <div className="mb-8 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl border-2 border-purple-200">
                        <h3 className="text-2xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                            📺 Course Video Series
                            <span className="text-sm font-normal text-purple-600">({playlistInfo.source})</span>
                        </h3>
                        <div className="bg-white rounded-lg p-2 shadow-inner">
                            {/* Responsive YouTube Playlist Embed */}
                            <div className="relative w-full" style={{ paddingBottom: '56.25%', height: 0, overflow: 'hidden', position: 'relative', minHeight: '400px' }}>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ 
                                        position: 'absolute', 
                                        top: 0, 
                                        left: 0, 
                                        width: '100%', 
                                        height: '100%',
                                        minHeight: '400px'
                                    }}
                                    src={playlistInfo.embedUrl}
                                    title={`${phase.title} - ${playlistInfo.source} Playlist`}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                    className="rounded-lg"
                                    loading="lazy"
                                ></iframe>
                            </div>
                            
                            {/* Fallback if iframe doesn't load */}
                            <div className="mt-2 text-center">
                                <p className="text-xs text-gray-500">
                                    Having trouble viewing? Try the direct link below ↗
                                </p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 mt-3">
                            💡 Watch the complete playlist above. Follow along with the modules below to track your progress.
                        </p>
                        <div className="mt-4">
                            <a 
                                href={`https://www.youtube.com/playlist?list=${playlistInfo.playlistId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-purple-600 hover:text-purple-800 font-semibold underline text-sm inline-flex items-center gap-1"
                            >
                                <span>Open in YouTube</span>
                                <span>↗</span>
                            </a>
                        </div>
                    </div>
                )}

                <h3 className="text-2xl font-semibold text-gray-800 pt-4 mb-4">Course Modules</h3>
                <div className="space-y-3">
                    {modules.map((module, index) => {
                        const moduleProgress = calculateModuleProgress(index);
                        const isCompleted = phase.progress >= moduleProgress;
                        const isActive = phase.progress >= moduleProgress - (100 / modules.length);
                        const isLocked = !isActive;

                        return (
                            <div key={module.id} className="space-y-2">
                                <div
                                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                                        isCompleted
                                            ? 'bg-green-50 border-green-400 hover:bg-green-100'
                                            : isActive
                                            ? 'bg-purple-50 border-purple-300 hover:bg-purple-100'
                                            : 'bg-gray-100 border-gray-300 opacity-60'
                                    }`}
                                    onClick={() => !isLocked && handleModuleClick(module)}
                                >
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            {isCompleted ? (
                                                <span className="text-2xl">✅</span>
                                            ) : (
                                                <span className="text-xl font-bold text-purple-600">{module.id}</span>
                                            )}
                                            <span
                                                className={`font-medium text-lg ${
                                                    isCompleted ? 'text-green-700' : isActive ? 'text-purple-700' : 'text-gray-500'
                                                }`}
                                            >
                                                {module.name}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {isCompleted ? (
                                                <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                                                    Completed
                                                </span>
                                            ) : isActive && phase.progress < 100 ? (
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onMarkAsDone(phase.id);
                                                    }}
                                                    className="px-4 py-2 text-sm font-semibold bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-md"
                                                >
                                                    Mark as Done
                                                </button>
                                            ) : (
                                                <span className="text-sm text-gray-500 px-3 py-1 bg-gray-200 rounded-full">
                                                    Locked
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Module Details (Expandable) */}
                                {selectedModule?.id === module.id && !isLocked && (
                                    <div className="ml-6 p-4 bg-white border border-purple-200 rounded-lg shadow-md animate-in">
                                        <div className="text-sm text-gray-600 space-y-2">
                                            <p><strong>Module {module.id}:</strong> {module.name}</p>
                                            <p className="text-gray-500">Complete this module by watching the videos and practicing the concepts.</p>
                                            {hasYouTubePlaylist && (
                                                <p className="text-purple-600 font-semibold">
                                                    📺 Watch the videos in the playlist above for this module.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {phase.progress === 100 && (
                    <div className="text-center pt-8 mt-8 border-t border-gray-300">
                        <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-6 rounded-xl border-2 border-green-400">
                            <p className="text-2xl font-bold text-green-700 mb-2">🎉 PHASE COMPLETED!</p>
                            <p className="text-lg text-green-600">
                                Congratulations! Check your <strong>Certificates</strong> and update your <strong>Resume</strong>.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
