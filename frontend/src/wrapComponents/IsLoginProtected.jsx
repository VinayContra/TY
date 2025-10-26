import React, { useEffect, useState } from "react";
import { redirect, useNavigate } from "react-router-dom";
import axios from "axios";

const IsLoginProtected = ({ children }) => {
    const [checked, setChecked] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkProfile = async () => {
            try {
                const backendURL = import.meta.env.VITE_BACKEND_URL;
                const res = await axios.get(`${backendURL}/api/profile`, {
                    withCredentials: true,
                    validateStatus: () => true, // prevent axios from throwing for non-200
                });

                if (res.status === 200) {
                    const res = await axios.get(`${backendURL}/api/not-set-info`, {
                        withCredentials: true,
                    });
                    console.log(res.data);
                    if (res.data.redirect == "studentInfo") {
                        navigate("/student/info")
                    } else {
                        navigate("/dashboard")
                    }
                } else {
                    // ❌ Not logged in — show children (e.g. login/signup)
                    setChecked(true);
                }
            } catch (err) {
                console.error("Profile check failed:", err);
                setChecked(true);
            }
        };

        checkProfile();
    }, [navigate]);

    if (!checked) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-gray-600 text-lg animate-pulse">
                    Checking user session...
                </p>
            </div>
        );
    }

    return <>{children}</>;
};

export default IsLoginProtected;
