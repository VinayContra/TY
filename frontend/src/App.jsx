import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RoadmapPreview from "./pages/RoadmapPreview.jsx";
import StudentLogin from "./pages/Student.Login.jsx";
import StudentRegister from "./pages/Student.Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SetInfo from "./pages/Student.info.jsx";
import StudentProfile from "./pages/Student.profile.jsx";


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/roadmap" element={<RoadmapPreview />} />
        <Route path="/login" element={<StudentLogin />} />
        <Route path="/register" element={<StudentRegister />} />
        <Route path="/student/info" element={<SetInfo />} />
        <Route path="/student/profile" element={<StudentProfile />} />
      </Routes>
    </Router>
  );
}
