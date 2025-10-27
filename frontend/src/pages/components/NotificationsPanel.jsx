import { ArchiveBoxIcon, ArrowUturnLeftIcon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/solid";

export default function NotificationsPanel({ notificationsRef, setShowNotifications, searchTerm, setSearchTerm, setViewArchived, handleShowMore, handleArchive, handleUnarchive, viewArchived, filteredNotifications }) {

    return (
        <div ref={notificationsRef} className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 border-l border-gray-200 transition-all">
            <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-xl font-bold text-purple-700">Notifications</h2>
                <XMarkIcon
                    className="w-6 h-6 text-gray-600 cursor-pointer hover:text-red-500"
                    onClick={() => { setShowNotifications(false); setSearchTerm(""); setViewArchived(false); }} />
            </div>
            <div className="flex items-center gap-2 p-3 border-b">
                <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
                <input type="text" placeholder="Search notifications..." className="flex-1 outline-none text-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div className="flex justify-between items-center px-4 py-2 text-sm border-b text-gray-600">
                <span>{viewArchived ? "Viewing Archived Notifications" : "Recent Notifications"}</span>
                <button onClick={() => setViewArchived(!viewArchived)} className="text-pink-600 font-medium">{viewArchived ? "Back to Recent" : "View Archived"}</button>
            </div>
            <div className="overflow-y-auto h-[calc(100%-180px)] p-4 space-y-3">
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((n) => (
                        <div key={n.id} onClick={() => handleShowMore(n)} className={`border rounded-lg p-3 shadow-sm transition cursor-pointer hover:shadow-md ${n.read ? "bg-gray-50 hover:bg-gray-100" : "bg-purple-50 hover:bg-purple-100 ring-2 ring-purple-300"}`}>
                            <div className="flex justify-between items-center mb-1">
                                <h3 className={`font-semibold text-sm ${n.read ? "text-gray-500" : "text-purple-700"}`}>{n.title}</h3>
                                {!viewArchived ? (
                                    <ArchiveBoxIcon className="w-5 h-5 text-gray-500 cursor-pointer hover:text-purple-600" onClick={(e) => { e.stopPropagation(); handleArchive(n.id); }} />
                                ) : (
                                    <ArrowUturnLeftIcon className="w-5 h-5 text-gray-500 cursor-pointer hover:text-green-600" onClick={(e) => { e.stopPropagation(); handleUnarchive(n.id); }} />
                                )}
                            </div>
                            <p className="text-gray-600 text-sm mb-2">{n.message}</p>
                            <div className="flex justify-between items-center">
                                <p className="text-xs text-gray-400 mt-1">{n.date} at {n.time}</p>
                                <button onClick={(e) => { e.stopPropagation(); handleShowMore(n); }} className="text-xs text-pink-600 font-medium hover:underline">Show More</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-400 mt-6 text-sm">No notifications found.</p>
                )}
            </div>
        </div>
    );
}
