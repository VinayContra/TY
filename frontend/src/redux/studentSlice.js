import { createSlice } from "@reduxjs/toolkit";
import { fetchStudent, findAndUpdateStudent, LogoutUser } from "./studentThunks";

const initialState = {
    googleInfo: {
        googleId: "",
        email: "",
    },
    usernameInfo: {
        username: "",
    },
    studentInfo: {
        contactedEmail: "",
        name: "",
        mobile: "",
        address: "",
        collegeName: "",
        grNumber: "",
        collegeAddress: "",
        city: "",
        semester: "",
        branch: "",
    },
    loading: false,
    error: null,
};

const studentSlice = createSlice({
    name: "student",
    initialState,
    reducers: {
        setGoogleInfo: (state, action) => {
            state.googleInfo = { ...state.googleInfo, ...action.payload };
        },
        setUsername: (state, action) => {
            state.usernameInfo.username = action.payload;
        },
        setStudentInfo: (state, action) => {
            state.studentInfo = { ...state.studentInfo, ...action.payload };
        },
        setFullStudentInfo: (state, action) => {
            const { googleInfo, usernameInfo, studentInfo } = action.payload;
            if (googleInfo) state.googleInfo = { ...state.googleInfo, ...googleInfo };
            if (usernameInfo) state.usernameInfo = { ...state.usernameInfo, ...usernameInfo };
            if (studentInfo) state.studentInfo = { ...state.studentInfo, ...studentInfo };
        },
        resetStudentInfo: () => initialState,
    },
    extraReducers: (builder) => {

        builder
            .addCase(fetchStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudent.fulfilled, (state, action) => {
                state.loading = false;
                state.studentInfo = { ...state.studentInfo, ...action.payload };
            })
            .addCase(fetchStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });


        builder
            .addCase(findAndUpdateStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(findAndUpdateStudent.fulfilled, (state, action) => {
                state.loading = false;
                const payload = action.payload;
                // console.log(payload);
                // Update each part if present in the payload
                if (payload.googleInfo) {
                    state.googleInfo = { ...state.googleInfo, ...payload.googleInfo };
                }
                if (payload.usernameInfo) {
                    state.usernameInfo = { ...state.usernameInfo, ...payload.usernameInfo };
                }
                if (payload.studentInfo) {
                    state.studentInfo = { ...state.studentInfo, ...payload.studentInfo };
                }
                // console.log("initialState")
            })
            .addCase(findAndUpdateStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        builder
            .addCase(LogoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
            })
            .addCase(LogoutUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = false;
                state.message = action.payload?.message || "Logout successful";
            })
            .addCase(LogoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Logout failed";
            });
    },
});

export const { setGoogleInfo, setUsername, setStudentInfo, resetStudentInfo, setFullStudentInfo } =
    studentSlice.actions;

export default studentSlice.reducer;
