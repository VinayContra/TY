import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RoadmapPreview from "./pages/RoadmapPreview.jsx";
import StudentLogin from "./pages/Student.Login.jsx";
import StudentRegister from "./pages/Student.Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SetInfo from "./pages/Student.info.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import VerifyOTP from "./pages/VerifyOTP.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import CompanyLogin from "./pages/CompanyLogin.jsx";
import CompanyRegister from "./pages/CompanyRegister.jsx";
import CompanyVerifyEmail from "./pages/CompanyVerifyEmail.jsx";
import CompanyDashboard from "./pages/components/CompanyDashboard.jsx";
// import StudentProfile from "./pages/Student.profile.jsx";
// import UserProfile from "./pages/UserProfile.jsx";
// import MyLearnings from "./pages/MyLearnings.jsx";
// import Certificates from "./pages/Certificates.jsx";
// import ResumeBuilder from "./pages/ResumeBuilder.jsx";
// import HelpAndSupport from "./pages/HelpAndSupport.jsx";
// import Settings from "./pages/Settings.jsx";
import Logout from "./pages/Logout.jsx";
// import Enroll from "./pages/Enroll.jsx";
import UserProtected from "./wrapComponents/userProtected.jsx";
import StudentInfoProtected from "./wrapComponents/StudentInfoProtected.jsx";
import NotFound from "./pages/NotFound.jsx";
import IsLoginProtected from "./wrapComponents/isLoginProtected.jsx";


export default function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={

          <UserProtected><Dashboard /></UserProtected>
        } />
        <Route path="/roadmap" element={<UserProtected><RoadmapPreview /></UserProtected>} />
        <Route path="/login" element={<IsLoginProtected><StudentLogin /></IsLoginProtected>} />
        <Route path="/register" element={<IsLoginProtected> <StudentRegister /></IsLoginProtected>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/company/login" element={<CompanyLogin />} />
        <Route path="/company/register" element={<CompanyRegister />} />
        <Route path="/company/verify-email" element={<CompanyVerifyEmail />} />
        <Route path="/company/dashboard" element={<CompanyDashboard />} />
        <Route path="/student/info" element={<StudentInfoProtected> <SetInfo /></StudentInfoProtected>} />
        {/* <Route path="/profile/user" element={<UserProfile />} />
        <Route path="/profile/learnings" element={<MyLearnings />} />
        <Route path="/profile/certificates" element={<Certificates />} />
        <Route path="/profile/resume" element={<ResumeBuilder />} />
        <Route path="/profile/help" element={<HelpAndSupport />} />
        <Route path="/profile/settings" element={<Settings />} />*/}
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
