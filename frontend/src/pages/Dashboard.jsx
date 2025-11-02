import React, { useState, useEffect, useRef } from "react";
import {
  BellIcon,
  UserCircleIcon,
  BookOpenIcon,
  IdentificationIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ArrowLeftOnRectangleIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/solid";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import PaymentGatewayModal from "./Sections/PayementGatewaySection"
import { roadmapData } from "../redux/coursesDashboard.data"
import CertificatesSection from "./components/CertificatesSection";
import ResumeBuilder from "./components/ResumeBuilder";
import SupportForm from "./components/SupportForm";
import SettingsSection from "./components/SettingsSection";
import MyLearningSection from "./components/myLearningSection";
import ProfileSection from "./components/ProfileSection";
import PlacementSection from "./components/PlacementSection";
import IntershipSection from "./components/IntershipSection";
import CompanyPanel from "./components/CompanyPanel";
import CoursePage from "./components/CoursePage";
import NotificationsPanel from "./components/NotificationsPanel";
import CourseList from "./components/CourseList";
import Sidebar from "./components/Sidebar";
import HelpSection from "./components/HelpSection";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";


export default function Dashboard() {
  const student = useSelector((state) => state.student);
  const [semester, setSemester] = useState(student.studentInfo.semester || 1);
  const [phases, setPhases] = useState([]);
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [courseInView, setCourseInView] = useState(null);

  const [showNotifications, setShowNotifications] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [archived, setArchived] = useState([]);
  const [viewArchived, setViewArchived] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);
  const [supportVisible, setSupportVisible] = useState(false);
  const [supportForm, setSupportForm] = useState({
    name: "", email: "", phone: "", subject: "", description: "",
  });

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Phase 1 Enrollment Available 🎉",
      message: "Ready to start your MERN Stack Development journey.",
      description: "Click 'Pay & Enroll' to start Phase 1. This phase is your foundation for full-stack development. Enroll now to secure your spot!",
      date: "2025-10-08",
      time: "10:30 AM",
      read: false,
    },
    {
      id: 2,
      title: "Upcoming Webinar 📢",
      message: "Join our MERN Masterclass this Friday at 7 PM to enhance your skills.",
      description: "The MERN Masterclass webinar will cover advanced topics in full-stack development. Don't miss this opportunity to interact with industry experts and ask your questions live. The event will be held on Google Meet.",
      date: "2025-10-07",
      time: "03:00 PM",
      read: false,
    },
  ]);

  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [enrolledPhases, setEnrolledPhases] = useState({});
  const [userProgress, setUserProgress] = useState({});
  const [currentPhaseId, setCurrentPhaseId] = useState(null);




  const [userProfile, setUserProfile] = useState({
    personal: {
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+91 9876543210",
      country: "India",
      state: "Maharashtra",
    },
    professional: {
      college: "Pune University",
      grNo: "12345678",
      branch: "Computer Science",
      semester: "5th",
      country: "India",
      state: "Maharashtra",
    },
    completedCourses: [],
  });

  const [progress, setProgress] = useState(0);
  const [phase1Completed, setPhase1Completed] = useState(false);
  const [certificates, setCertificates] = useState([]);
  const [resumeSkills, setResumeSkills] = useState([]);


  const navigate = useNavigate();

  useEffect(() => {
    const updatedRoadmap = (roadmapData[semester] || roadmapData[1]).map(phase => {
      const isEnrolled = enrolledPhases[phase.id] || false;
      const progress = userProgress[phase.id] || 0;

      const previousPhaseId = phase.id - 1;

      const previousPhaseCompleted = previousPhaseId >= 1 ? userProgress[previousPhaseId] === 100 : true;

      const isLocked = phase.id !== 1 && !previousPhaseCompleted;

      return {
        ...phase,
        isEnrolled: isEnrolled,
        locked: isLocked,
        progress: progress,
      };
    });
    setPhases(updatedRoadmap);

    if (courseInView) {
      const currentPhaseData = updatedRoadmap.find(p => p.id === courseInView.id);
      if (currentPhaseData) {
        setCourseInView(currentPhaseData);
      }
    }

  }, [semester, enrolledPhases, userProgress, currentPhaseId]);


  useEffect(() => {
    phases.forEach(phase => {
      if (phase.progress === 100 && enrolledPhases[phase.id]) {
        const hasCertificate = certificates.some(cert => cert.phaseId === phase.id);
        const hasCourseInProfile = userProfile.completedCourses.some(c => c.id === phase.id);

        if (!hasCertificate) {
          // 1. Issue Certificate
          setCertificates(prev => [
            ...prev,
            {
              id: Date.now(),
              phaseId: phase.id,
              title: `Certificate: ${phase.title}`,
              phase: phase.title.split(":")[0].trim(),
              skill: (Array.isArray(phase.skills) ? phase.skills.join(", ") : ""),
              date: new Date().toISOString().split("T")[0],
            }
          ]);
        }

        if (!hasCourseInProfile) {
          // 2. Add course to user profile (simulates database update for resume)
          setUserProfile(prev => ({
            ...prev,
            completedCourses: [...prev.completedCourses, {
              id: phase.id,
              title: phase.title,
              duration: phase.duration,
              skills: phase.skills,
            }],
          }));

          // 3. Update global resume state with skills
          setResumeSkills(prev => [
            ...new Set([
              ...prev,
              ...((Array.isArray(phase.skills) ? phase.skills : []))
            ])
          ]);

          // 4. Send completion notification for next phase availability
          const nextPhaseId = phase.id + 1;
          if (roadmapData[semester].some(p => p.id === nextPhaseId)) {
            const now = new Date();
            const formattedDate = now.toISOString().split("T")[0];
            setNotifications(prev => [
              {
                id: Date.now(),
                title: `Phase ${phase.id} Complete! ✅`,
                message: `Congratulations! Phase ${nextPhaseId} is now available for enrollment.`,
                description: `You have successfully completed ${phase.title}. Your resume skills and certificate have been updated. Phase ${nextPhaseId} is now unlocked and available for purchase.`,
                date: formattedDate,
                time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                read: false,
              },
              ...prev,
            ]);
            setUnreadCount(prev => prev + 1);
          }
        }
      }
    });
  }, [phases, certificates, enrolledPhases, semester, userProfile.completedCourses]);


  const handlePayAndEnroll = (phaseId) => {
    setCurrentPhaseId(phaseId);
    setShowPaymentModal(true);
    setSelectedPhase(null);
  };

  const handlePaymentSuccess = (phaseId, phaseTitle) => {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = now.toISOString().split("T")[0];

    setEnrolledPhases(prev => ({ ...prev, [phaseId]: true }));
    setUserProgress(prev => ({ ...prev, [phaseId]: 0 }));

    setNotifications((prev) => [
      { id: Date.now(), title: "Enrollment Complete! 🎉", message: `You are now enrolled in ${phaseTitle}. Click 'Go to Course' to start.`, description: `Payment and enrollment for ${phaseTitle} was successful. You can now access all course materials.`, date: formattedDate, time: formattedTime, read: false, },
      ...prev,
    ]);
    setUnreadCount(unreadCount + 1);

    setShowPaymentModal(false);
    setCurrentPhaseId(null);
    // Automatically redirect to the Course Page
    const enrolledPhase = phases.find(p => p.id === phaseId);
    if (enrolledPhase) {
      handleGoToCourse(enrolledPhase);
    } else {
      setActiveSection("my-learnings");
    }
  };

  const handlePaymentFailure = (phaseTitle) => {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = now.toISOString().split("T")[0];

    setNotifications((prev) => [
      { id: Date.now(), title: "Payment Failed ❌", message: `Payment for ${phaseTitle} was unsuccessful.`, description: "Please check your payment details and try again. Contact support if the issue persists.", date: formattedDate, time: formattedTime, read: false, },
      ...prev,
    ]);
    setUnreadCount(unreadCount + 1);

    setShowPaymentModal(false);
    setCurrentPhaseId(null);
  };

  const handleGoToCourse = (phase) => {

    const actualPhase = phases.find(p => p.id === phase.id);
    if (actualPhase) {
      setCourseInView(actualPhase);
      setActiveSection("course-page");
    }
  }

  const handleArchive = (id) => {
    const note = notifications.find((n) => n.id === id);
    setArchived([...archived, { ...note, read: true }]);
    setNotifications(notifications.filter((n) => n.id !== id));
    if (!note.read) { setUnreadCount((prev) => Math.max(0, prev - 1)); }
  };

  const handleUnarchive = (id) => {
    const note = archived.find((n) => n.id === id);
    setNotifications([note, ...notifications]);
    setArchived(archived.filter((n) => n.id !== id));
  };

  const handleShowMore = (notification) => {
    setSelectedNotification(notification);
    if (!notification.read) {
      setNotifications((prev) => prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n)));
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
  };

  const filteredNotifications = (viewArchived ? archived : notifications).filter(
    (n) => n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = now.toISOString().split("T")[0];
    setSupportVisible(false);
    setNotifications((prev) => [
      { id: Date.now(), title: "Support Query Submitted ✅", message: "Your query has been received. Our team will contact you soon.", description: "This is a detailed description of your support query submission. Our team is now reviewing your request and will get back to you shortly via email or phone.", date: formattedDate, time: formattedTime, read: false, },
      ...prev,
    ]);
    setUnreadCount(unreadCount + 1);
    setSupportForm({ name: "", email: "", phone: "", subject: "", description: "" });
    setActiveSection("dashboard");
  };

  const handleSupportCancel = () => {
    setSupportVisible(false);
    setActiveSection("dashboard");
  };

  const notificationsRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target) && showNotifications) {
        setShowNotifications(false);
        setSearchTerm("");
        setViewArchived(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => { document.removeEventListener("mousedown", handleClickOutside); };
  }, [showNotifications]);

  const handleLogout = () => {
    setActiveSection("logged-out");
    navigate("/logout");
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#f5e8ff] via-[#fde2f5] to-[#e0f2fe]">

      <Sidebar setActiveSection={setActiveSection} activeSection={activeSection}></Sidebar>

      <main className="flex-1 p-10 relative overflow-x-hidden">
        <div className="flex justify-end items-center mb-8 gap-6 relative">
          <div className="relative">
            <BellIcon
              className="w-7 h-7 text-gray-700 cursor-pointer hover:text-pink-600 transition"
              onClick={() => {
                setShowNotifications(!showNotifications);
                if (showNotifications) {
                  setSearchTerm("");
                  setViewArchived(false);
                }
              }}
            />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-1.5">
                {unreadCount}
              </span>
            )}
          </div>

          <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-lg shadow hover:bg-purple-50 transition">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Profile"
                className="w-9 h-9 rounded-full"
              />
              <ChevronDownIcon className="w-5 h-5 text-gray-500" />
            </Menu.Button>
            <Menu.Items className="absolute right-0 mt-2 w-56 rounded-lg bg-white shadow-xl ring-1 ring-black ring-opacity-5 z-50">
              <div className="p-2 space-y-1">
                {[
                  { label: "User Profile", icon: UserCircleIcon, section: "user-profile" },
                  { label: "My Learnings", icon: BookOpenIcon, section: "my-learnings" },
                  { label: "Certificates", icon: IdentificationIcon, section: "certificates" },
                  { label: "Resume", icon: DocumentTextIcon, section: "resume" },
                  { label: "Help", icon: QuestionMarkCircleIcon, section: "help" },
                  { label: "Settings", icon: Cog6ToothIcon, section: "settings" },
                  { label: "Logout", icon: ArrowLeftOnRectangleIcon, section: "logout" },
                ].map(({ label, icon: Icon, section }) => (
                  <Menu.Item key={label}>
                    {({ active }) => (
                      <button
                        onClick={() => {
                          if (section === "logout") {
                            setShowLogoutPopup(true);
                          } else {
                            setActiveSection(section);
                          }
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded ${active ? "bg-purple-100" : ""
                          } text-gray-700`}
                      >
                        <Icon className="w-5 h-5 text-purple-600" />
                        {label}
                      </button>
                    )}
                  </Menu.Item>
                ))}
              </div>
            </Menu.Items>
          </Menu>
        </div>

        {activeSection === "dashboard" && (
          <CourseList phases={phases} setSelectedPhase={setSelectedPhase} semester={semester} ></CourseList>
        )}

        {activeSection === "internship" && (
          <IntershipSection></IntershipSection>
        )}

        {activeSection === "placement" && (
          <CompanyPanel></CompanyPanel>
        )}

        {activeSection === "user-profile" && (
          <ProfileSection setActiveSection={setActiveSection} setUserProfile={setUserProfile} userProfile={userProfile}  ></ProfileSection>
        )}

        {activeSection === "my-learnings" && (
          <MyLearningSection setActiveSection={setActiveSection} phases={phases} handleGoToCourse={handleGoToCourse} setSelectedPhase={setSelectedPhase} ></MyLearningSection>
        )}

        {activeSection === "course-page" && courseInView && (
          <CoursePage setUserProgress={setUserProgress} setActiveSection={setActiveSection} setCourseInView={setCourseInView} courseInView={courseInView} ></CoursePage>
        )}

        {activeSection === "certificates" && (
          <CertificatesSection setActiveSection={setActiveSection} certificates={certificates} setCertificates={setCertificates} >
          </CertificatesSection>
        )}

        {activeSection === "resume" && (
          <ResumeBuilder setActiveSection={setActiveSection} userProfile={userProfile} resumeSkills={resumeSkills}></ResumeBuilder>
        )}

        {activeSection === "help" && (
          <HelpSection setActiveSection={setActiveSection} setSupportVisible={setSupportVisible} ></HelpSection>
        )
        }

        {
          activeSection === "settings" && (
            <SettingsSection setActiveSection={setActiveSection}></SettingsSection>
          )
        }

        {
          selectedPhase && (
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white/95 rounded-2xl shadow-2xl p-8 w-[90%] max-w-4xl relative overflow-y-auto max-h-[90vh]">
                <button onClick={() => setSelectedPhase(null)} className="absolute top-4 right-4 text-gray-600 hover:text-red-600 text-2xl">✖</button>
                <h2 className="text-3xl font-extrabold text-purple-700 mb-4">{selectedPhase.title}</h2>
                <p className="text-gray-700 mb-4"><b>Description:</b> {selectedPhase.description}</p>
                <p className="text-gray-700 mb-4"><b>Duration:</b> {selectedPhase.duration}</p>
                <p className="text-gray-700 mb-4"><b>Objective:</b> {selectedPhase.objective}</p>
                <ul className="list-disc list-inside text-gray-700 mb-4">
                  {selectedPhase.topics.map((topic, i) => (<li key={i}>{topic}</li>))}
                </ul>

                <p className="text-lg font-semibold text-purple-600 mb-6">Course Charges: {selectedPhase.charges}</p>

                {/* --- Enrollment Logic in Modal --- */}
                {selectedPhase.locked ? (
                  <p className="text-red-500 font-semibold text-center">🔒 Complete **Phase {selectedPhase.id - 1}** to unlock this one.</p>
                ) : selectedPhase.isEnrolled ? (
                  <button
                    onClick={() => { handleGoToCourse(selectedPhase); setSelectedPhase(null); }}
                    className="w-full py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                  >
                    🚀 Go to Course
                  </button>
                ) : (
                  <button
                    onClick={() => handlePayAndEnroll(selectedPhase.id)}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                  >
                    💳 Pay & Enroll
                  </button>
                )}

              </div>
            </div>
          )
        }

        {
          showPaymentModal && currentPhaseId && (
            <PaymentGatewayModal
              phase={phases.find(p => p.id === currentPhaseId)}
              onClose={() => setShowPaymentModal(false)}
              onSuccess={handlePaymentSuccess}
              onFailure={handlePaymentFailure}
            />
          )
        }

        <button
          onClick={() => setSupportVisible(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 hover:scale-110 transition"
        >
          <ChatBubbleLeftRightIcon className="w-6 h-6" />
          Support
        </button>

        {
          supportVisible && (
            <SupportForm setSupportForm={setSupportForm} supportForm={supportForm} handleSupportCancel={handleSupportCancel} handleSupportSubmit={handleSupportSubmit} ></SupportForm>
          )
        }

        {
          showNotifications && (
            <NotificationsPanel notificationsRef={notificationsRef} setShowNotifications={setShowNotifications} setSearchTerm={setSearchTerm} setViewArchived={setViewArchived} searchTerm={searchTerm} handleShowMore={handleShowMore} handleArchive={handleArchive} handleUnarchive={handleUnarchive} viewArchived={viewArchived} filteredNotifications={filteredNotifications} ></NotificationsPanel>
          )
        }

        {
          selectedNotification && (
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-lg relative">
                <button onClick={() => { setSelectedNotification(null); }} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl">✖</button>
                <h3 className="text-2xl font-bold text-purple-700 mb-2">{selectedNotification.title}</h3>
                <p className="text-sm text-gray-500 mb-4">Date: {selectedNotification.date} at {selectedNotification.time}</p>
                <p className="text-gray-700 mb-4">{selectedNotification.description}</p>
              </div>
            </div>
          )
        }

        {
          showLogoutPopup && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white p-8 rounded-2xl shadow-2xl text-center">
                <p className="text-lg font-semibold mb-6 text-gray-800">Are you sure you want to logout?</p>
                <div className="flex justify-center gap-4">
                  <button onClick={() => setShowLogoutPopup(false)} className="px-6 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">No</button>
                  <button onClick={handleLogout} className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">Yes</button>
                </div>
              </div>
            </div>
          )
        }
      </main >
    </div >
  );
}