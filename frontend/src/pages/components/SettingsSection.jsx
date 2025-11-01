import { useState } from "react";


export default function SettingsSection({ setActiveSection }) {

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "", newPassword: "", confirmNewPassword: "",
    });
    const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

    const handlePasswordChange = (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
            setPasswordMessage({ type: 'error', text: "New passwords do not match." });
            return;
        }
        setPasswordMessage({ type: 'success', text: "Password changed successfully!" });
        setPasswordForm({
            currentPassword: "",
            newPassword: "",
            confirmNewPassword: "",
        });
        setTimeout(() => setPasswordMessage({ type: '', text: '' }), 3000);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-purple-700 mb-4">
                    ⚙️ Settings
                </h2>
                <button
                    onClick={() => {
                        setActiveSection("dashboard");
                        setPasswordMessage({ type: '', text: '' });
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                    &larr; Back to Dashboard
                </button>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                <h3 className="text-xl font-semibold text-gray-800">Theme</h3>
                <p className="text-gray-600">
                    Choose your preferred theme for the dashboard.
                </p>
                <button className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
                    Light/Dark Mode (Coming Soon)
                </button>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                <h3 className="text-xl font-semibold text-gray-800">Account</h3>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                    <div>
                        <label className="block text-gray-600">Current Password</label>
                        <input
                            type="password"
                            value={passwordForm.currentPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                            className="w-full p-2 border rounded-lg"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-600">New Password</label>
                        <input
                            type="password"
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                            className="w-full p-2 border rounded-lg"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-600">Confirm New Password</label>
                        <input
                            type="password"
                            value={passwordForm.confirmNewPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, confirmNewPassword: e.target.value })}
                            className="w-full p-2 border rounded-lg"
                            required
                        />
                    </div>
                    {passwordMessage.text && (
                        <p className={`text-sm text-center font-medium ${passwordMessage.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>{passwordMessage.text}</p>
                    )}
                    <button
                        type="submit"
                        className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                    >
                        Change Password
                    </button>
                </form>
            </div>
        </div>
    );
}
