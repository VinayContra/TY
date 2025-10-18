import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RoadmapPreview from "./pages/RoadmapPreview.jsx";
import StudentLogin from "./pages/Student.Login.jsx";
import StudentSignup from "./pages/Student.Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SetUsername from "./pages/Student.username.jsx";
import SetInfo from "./pages/Student.info.jsx";
import StudentProfile from "./pages/Student.profile.jsx";
// import UserProfile from "./pages/UserProfile.jsx";
// import MyLearnings from "./pages/MyLearnings.jsx";
// import Certificates from "./pages/Certificates.jsx";
// import ResumeBuilder from "./pages/ResumeBuilder.jsx";
// import HelpAndSupport from "./pages/HelpAndSupport.jsx";
// import Settings from "./pages/Settings.jsx";
// import Logout from "./pages/Logout.jsx";
// import Enroll from "./pages/Enroll.jsx";

export default function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/roadmap" element={<RoadmapPreview/>}/>
        <Route path="/login" element={<StudentLogin />} />
        <Route path="/signup" element={<StudentSignup />} />
        <Route path="/student/username" element={<SetUsername />} />
        <Route path="/student/info" element={<SetInfo />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        {/* <Route path="/profile/user" element={<UserProfile />} />
        <Route path="/profile/learnings" element={<MyLearnings />} />
        <Route path="/profile/certificates" element={<Certificates />} />
        <Route path="/profile/resume" element={<ResumeBuilder />} />
        <Route path="/profile/help" element={<HelpAndSupport />} />
        <Route path="/profile/settings" element={<Settings />} />
        <Route path="/logout" element={<Logout />} /> */}
      </Routes>
    </Router>
  );
}
