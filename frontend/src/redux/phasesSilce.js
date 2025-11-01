import { createSlice } from "@reduxjs/toolkit";
import { setPhasesInDB } from "./phasesThunks";

const phaseSlice = createSlice({
    name: "phases",
    initialState: {
        phases: [], // 👈 store all user phases here
        loading: false,
        error: null,
    },
    reducers: {
        clearPhases: (state) => {
            state.phases = [];
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(setPhasesInDB.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(setPhasesInDB.fulfilled, (state, action) => {
                state.loading = false;
                state.phases = action.payload; // ✅ save new phases
            })
            .addCase(setPhasesInDB.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Failed to save phases";
            });
    },
});

export const { clearPhases } = phaseSlice.actions;
export default phaseSlice.reducer;
