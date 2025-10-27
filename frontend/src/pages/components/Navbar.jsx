export default function Navbar({ onNotificationClick }) {
    return (
        <header className="flex justify-between items-center p-4 bg-white border-b shadow-sm">
            <h1 className="text-xl font-semibold">Placement Dashboard</h1>
            <button
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={onNotificationClick}
            >
                Notifications
            </button>
        </header>
    );
}
