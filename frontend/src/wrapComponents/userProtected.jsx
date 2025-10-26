import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setFullStudentInfo } from "../redux/studentSlice";

export default function UserProtected({ children }) {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const dispatch = useDispatch();
    const student = useSelector((state) => state.student);


    useEffect(() => {
        const checkAuth = async () => {
            try {
                const API_URL = import.meta.env.VITE_BACKEND_URL;

                const res = await axios.get(`${API_URL}/api/profile`, {
                    withCredentials: true,
                    validateStatus: () => true,
                }
                );

                if (res.status === 200) {
                    // Save backend student data to Redux
                    dispatch(setFullStudentInfo(res.data.user));
                    // console.log("student", student);
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
            } catch (err) {
                console.error("Auth check failed", err);
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [dispatch]);

    if (loading) {
        return <div className="text-center p-10">Checking authentication...</div>;
    }

    return isAuthenticated ? children : <Navigate to="/login" />;
}
