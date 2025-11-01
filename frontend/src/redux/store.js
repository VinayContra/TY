import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "./studentSlice";
import phasesReducer from "./phasesSilce";

export const store = configureStore({
    reducer: {
        student: studentReducer,
        phases: phasesReducer,
    },
});
