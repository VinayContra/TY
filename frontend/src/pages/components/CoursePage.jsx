import { useState } from "react";
import CoursePageSimulation from "../Sections/CoursepageSimulationSection";

export default function CoursePage({ setUserProgress, setActiveSection, setCourseInView, courseInView }) {
    const handleMarkAsDone = (phaseId) => {
        setUserProgress(prev => {
            const currentProgress = prev[phaseId] || 0;
            const newProgress = Math.min(100, currentProgress + 20);
            return { ...prev, [phaseId]: newProgress };
        });
    };
    const handleBackFromCourse = () => {
        setCourseInView(null);
        setActiveSection("dashboard");
    }

    return (
        <div>
            <CoursePageSimulation
                phase={courseInView}
                onBack={handleBackFromCourse}
                onMarkAsDone={handleMarkAsDone}
            />
        </div>
    );
}
