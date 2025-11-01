import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const setPhasesInDB = createAsyncThunk(
    "phases/setPhases",
    async (phases, { rejectWithValue }) => {
        try {
            console.log("request came", phases);
            const response = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/phases/set-phases`,
                { phases },
                { withCredentials: true }
            );
            console.log("reqest done");
            if (response.status === 200) {
                return response.data.userPhase; // ✅ success
            } else {
                return rejectWithValue("Failed to save phases");
            }
        } catch (error) {
            console.error("Error saving phases:", error);
            return rejectWithValue(error.response?.data?.message || "Server error");
        }
    }
);
