import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUsername } from "../redux/studentSlice"; // import the action from your slice
import { useSelector } from "react-redux";

const SetUsername = () => {
    const [username, setLocalUsername] = useState("");
    const [status, setStatus] = useState(null); // "available" | "taken" | null
    const [loading, setLoading] = useState(false);
    const student = useSelector((state) => state.student);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const checkUsername = (value) => {
        if (!value.trim()) {
            setStatus(null);
            return;
        }
        setLoading(true);

        // Simulate a check (since no backend)
        setTimeout(() => {
            if (value.toLowerCase() === "takenusername") {
                setStatus("taken");
            } else {
                setStatus("available");
            }
            setLoading(false);
        }, 500);
    };

    const handleChange = (e) => {
        const value = e.target.value;
        setLocalUsername(value);
        checkUsername(value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (status === "available") {
            // Save the username in Redux
            dispatch(setUsername(username));
            // console.log(student);
            alert(`✅ Username "${username}" set successfully!`);
            navigate("/student/info"); // redirect to student info page
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-start pt-20 bg-white">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-xs bg-white p-6 rounded-2xl shadow-md border border-gray-100"
            >
                <label
                    htmlFor="username"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                >
                    Choose a username
                </label>

                <div className="relative">
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={handleChange}
                        placeholder="e.g. coolstudent"
                        className={`w-full px-3 py-2 text-sm rounded-md border outline-none transition duration-300 ${status === "taken"
                            ? "border-red-500 focus:ring-2 focus:ring-red-400"
                            : status === "available"
                                ? "border-green-500 focus:ring-2 focus:ring-green-400"
                                : "border-gray-300 focus:border-transparent focus:ring-2 focus:ring-indigo-400"
                            }`}
                    />
                </div>

                {loading && (
                    <p className="text-xs text-gray-600 mt-2 animate-pulse">
                        ⏳ Checking...
                    </p>
                )}
                {status === "taken" && (
                    <p className="text-xs text-red-600 mt-2 transition">
                        ❌ Username is already taken.
                    </p>
                )}
                {status === "available" && (
                    <p className="text-xs text-green-600 mt-2 transition">
                        ✅ Username is available!
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading || status !== "available"}
                    className="mt-5 w-full py-2 text-sm font-semibold text-white rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 disabled:opacity-50 transition"
                >
                    Save Username
                </button>
            </form>
        </div>
    );
};

export default SetUsername;
