import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RoadmapPreview from "./pages/RoadmapPreview.jsx";
import StudentLogin from "./pages/Student.Login.jsx";
import StudentSignup from "./pages/Student.Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/roadmap" element={<RoadmapPreview/>}/>
        <Route path="/login" element={<StudentLogin />} />
        <Route path="/signup" element={<StudentSignup />} />
      </Routes>
    </Router>
  );
}
