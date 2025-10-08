import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    googleInfo: {
        googleId: "", // Google ID from login
        email: "",    // Email from Google login
    },
    usernameInfo: {
        username: "", // From SetUsername page
    },
    studentInfo: {
        contactedEmail: "", // Email entered in the form
        name: "",           // Single Name field
        mobile: "",
        address: "",
        collegeName: "",
        grNumber: "",
        collegeAddress: "",
        city: "",
        semester: "",
        branch: "",
    },
};

const studentSlice = createSlice({
    name: "student",
    initialState,
    reducers: {
        // Set Google login info
        setGoogleInfo: (state, action) => {
            // action.payload = { googleId, email }
            state.googleInfo = { ...state.googleInfo, ...action.payload };
        },

        // Set username
        setUsername: (state, action) => {
            state.usernameInfo.username = action.payload;
        },

        // Set Student & College Info
        setStudentInfo: (state, action) => {
            // action.payload = object containing all student/college fields
            state.studentInfo = { ...state.studentInfo, ...action.payload };
        },

        // Reset everything
        resetStudentInfo: () => initialState,
    },
});

export const { setGoogleInfo, setUsername, setStudentInfo, resetStudentInfo } =
    studentSlice.actions;

export default studentSlice.reducer;
