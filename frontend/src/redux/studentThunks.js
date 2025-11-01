import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API_URL = import.meta.env.VITE_BACKEND_URL;

export const fetchStudent = createAsyncThunk(
    "student/fetchInfo",
    async (googleId, { rejectWithValue }) => {
        try {
            const res = await axios.get(`${API_URL}/student/google/${googleId}`, {
                withCredentials: true,
            });

            if (res.status === 200) {
                return res.data;
            } else {
                return rejectWithValue(res.data?.message || "Failed to fetch student by Google ID");
            }
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to fetch student by Google ID"
            );
        }
    }
);

export const findAndUpdateStudent = createAsyncThunk(
    "student/findAndUpdate",
    async (formData, { rejectWithValue }) => {
        try {
            console.log("hello", API_URL);
            const res = await axios.put(`${API_URL}/student/findAndUpdate`, formData, {
                withCredentials: true,
            });
            console.log("call from find and update thunks");
            if (res.status === 200) {
                return res.data;
            } else {
                return rejectWithValue(res.data?.message || "Failed to update student");
            }
        } catch (err) {
            console.log(err);
            return rejectWithValue(
                err.response?.data?.message || "Failed to update student"
            );
        }
    }
);

export const LogoutUser = createAsyncThunk(
    "student/logout",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/logout`,
                {},
                { withCredentials: true } // include cookies if required
            );

            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Logout failed");
        }
    }
)
