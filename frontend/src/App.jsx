import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RoadmapPreview from "./pages/RoadmapPreview.jsx";
import StudentLogin from "./pages/Student.Login.jsx";
import StudentSignup from "./pages/Student.Signup.jsx";
import Enroll from "./pages/Enroll.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enroll" element={<Enroll />} />
        <Route path="/roadmap" element={<RoadmapPreview/>}/>
        <Route path="/login" element={<StudentLogin />} />
        <Route path="/signup" element={<StudentSignup />} />
      </Routes>
    </Router>
  );
}
