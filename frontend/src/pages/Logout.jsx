import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LogoutUser } from "../redux/studentThunks";
import { useNavigate } from "react-router-dom";

const Logout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, message } = useSelector((state) => state.student);

    useEffect(() => {
        dispatch(LogoutUser())
            .unwrap()
            .then(() => {
                navigate("/login"); // redirect after successful logout
            })
            .catch((err) => {
                console.error("Logout failed:", err);
            });
    }, [dispatch, navigate]);

    return (
        <div>
            {loading ? "Logging out..." : message || error || "Logout complete"}
        </div>
    );
};

export default Logout;
