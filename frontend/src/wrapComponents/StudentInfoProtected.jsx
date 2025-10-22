import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const StudentInfoProtected = ({ children }) => {
    const navigate = useNavigate();
    const [checking, setChecking] = useState(true);
    const [allowed, setAllowed] = useState(false);

    useEffect(() => {
        const checkUserInfo = async () => {
            try {
                const backendURL = import.meta.env.VITE_BACKEND_URL;
                const res = await axios.get(`${backendURL}/api/not-set-info`, {
                    withCredentials: true,
                });

                if (res.data?.redirect === "studentInfo") {
                    // ✅ allow rendering the children (protected page)
                    setAllowed(true);
                } else if (res.data?.redirect === "dashboard") {
                    navigate("/dashboard");
                } else {
                    navigate("/login");
                }
            } catch (err) {
                console.error("❌ User check failed:", err);
                navigate("/login");
            } finally {
                setChecking(false);
            }
        };

        checkUserInfo();
    }, [navigate]);

    if (checking) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-gray-600 text-lg animate-pulse">Checking your info...</p>
            </div>
        );
    }

    return allowed ? children : null;
};

export default StudentInfoProtected;
