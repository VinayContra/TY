import React, { useState, useEffect, useRef } from "react";
import {
  BellIcon,
  LockClosedIcon,
  LockOpenIcon,
  UserCircleIcon,
  BookOpenIcon,
  IdentificationIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ArrowLeftOnRectangleIcon,
  XMarkIcon,
  ArchiveBoxIcon,
  ArrowUturnLeftIcon,
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  PencilSquareIcon,
  PlusIcon,
} from "@heroicons/react/24/solid";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Link } from "react-router-dom"; 

// --- Payment Gateway Modal Simulation (Reusable) ---
const PaymentGatewayModal = ({ phase, onClose, onSuccess, onFailure }) => {
    const [paymentStatus, setPaymentStatus] = useState(null); // 'processing', 'success', 'failure'
    const [cardNumber, setCardNumber] = useState('');
    const [selectedMethod, setSelectedMethod] = useState('card');

    const handleSimulatedPay = (e) => {
        e.preventDefault();
        setPaymentStatus('processing');

        setTimeout(() => {
            if (cardNumber.endsWith('4242') || selectedMethod === 'upi' || selectedMethod === 'netbanking') {
                setPaymentStatus('success');
                setTimeout(() => onSuccess(phase.id, phase.title), 500);
            } else {
                setPaymentStatus('failure');
                setTimeout(() => onFailure(phase.title), 500);
            }
        }, 1500);
    };

    const paymentMethods = [
        { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
        { id: 'upi', name: 'UPI (Google Pay, PhonePe)', icon: '📱' },
        { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    ];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl">✖</button>
                <h2 className="text-2xl font-bold text-purple-700 mb-2">Checkout: {phase.title}</h2>
                <p className="text-lg font-semibold text-pink-600 mb-6">Total Amount: {phase.charges}</p>

                {/* Status Display */}
                {paymentStatus === 'processing' && (
                    <div className="text-center py-10">
                        <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-12 w-12 mb-4 mx-auto border-purple-500 animate-spin"></div>
                        <p className="text-purple-600 font-medium">Processing secure payment...</p>
                        <style>{`
                            .loader {
                                animation: spin 1.5s linear infinite;
                                border-top-color: #a78bfa; 
                            }
                            @keyframes spin {
                                0% { transform: rotate(0deg); }
                                100% { transform: rotate(360deg); }
                            }
                        `}</style>
                    </div>
                )}

                {(paymentStatus === 'success' || paymentStatus === 'failure') && (
                    <div className={`text-center py-10 rounded-lg ${paymentStatus === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {paymentStatus === 'success' ? (
                            <>
                                <p className="text-3xl mb-4">✅</p>
                                <p className="font-bold text-lg">Payment Successful!</p>
                                <p className="text-sm">Redirecting you to the course...</p>
                            </>
                        ) : (
                            <>
                                <p className="text-3xl mb-4">❌</p>
                                <p className="font-bold text-lg">Payment Failed</p>
                                <p className="text-sm">Please try again. (Hint: Use card ending in '4242' for success)</p>
                                <button onClick={() => setPaymentStatus(null)} className="mt-4 px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600">
                                    Try Again
                                </button>
                            </>
                        )}
                    </div>
                )}

                {/* Payment Form */}
                {paymentStatus === null && (
                    <form onSubmit={handleSimulatedPay} className="space-y-4">
                        <div className="flex justify-around bg-gray-100 p-2 rounded-lg">
                            {paymentMethods.map(method => (
                                <button
                                    key={method.id}
                                    type="button"
                                    onClick={() => { setSelectedMethod(method.id); setCardNumber(''); }}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                                        selectedMethod === method.id ? 'bg-white text-purple-700 shadow' : 'text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {method.icon} {method.name}
                                </button>
                            ))}
                        </div>

                        {selectedMethod === 'card' && (
                            <>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-1">Card Number</label>
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(e.target.value)}
                                        placeholder="XXXX XXXX XXXX 4242 (Success Hint)"
                                        required
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-1">Expiry (MM/YY)</label>
                                        <input type="text" placeholder="01/26" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"/>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-1">CVV</label>
                                        <input type="text" placeholder="123" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"/>
                                    </div>
                                </div>
                            </>
                        )}
                        
                        {(selectedMethod === 'upi' || selectedMethod === 'netbanking') && (
                            <div className="bg-yellow-50 p-4 rounded-lg text-yellow-800">
                                <p className="font-semibold">Simulated {selectedMethod.toUpperCase()} Flow</p>
                                <p className="text-sm">In a real app, this would redirect you to the bank/UPI app for transaction verification. (Simulated success on submit.)</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                        >
                            Complete Secure Payment of {phase.charges}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};
// --- END Payment Gateway Modal Simulation ---

// --- Simulated Course Page Component ---
const CoursePageSimulation = ({ phase, onBack, onMarkAsDone }) => {
    const modules = ["Introduction to Setup", "React Fundamentals", "Node.js & Express API", "MongoDB & ORMs", "Final Project Deployment"];
    return (
        <div className="space-y-6">
            <button
                onClick={onBack}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition flex items-center gap-2"
            >
                &larr; Back to Dashboard
            </button>
            <h2 className="text-3xl font-bold text-purple-700">{phase.title} Course Dashboard</h2>
            <p className="text-lg text-gray-600">Current Progress: **{phase.progress}%**</p>

            <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                    style={{ width: `${phase.progress}%` }}
                ></div>
            </div>

            <h3 className="text-2xl font-semibold text-gray-800 pt-4">Modules</h3>
            <div className="space-y-3">
                {modules.map((moduleTitle, index) => {
                    // Calculate expected progress after this module
                    const nextProgress = (index + 1) * 20; 
                    const isCompleted = phase.progress >= nextProgress;
                    // The "Mark as Done" button should only appear for the module immediately following the current progress.
                    const isNextModule = phase.progress === nextProgress - 20;

                    return (
                        <div key={index} className={`p-4 rounded-lg border flex justify-between items-center ${isCompleted ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200'}`}>
                            <span className={`font-medium ${isCompleted ? 'text-green-700' : 'text-gray-700'}`}>
                                {isCompleted ? '✅' : index + 1} - {moduleTitle}
                            </span>
                            
                            {isCompleted ? (
                                <span className="text-sm text-green-500">Completed</span>
                            ) : isNextModule && phase.progress < 100 ? (
                                <button
                                    onClick={() => onMarkAsDone(phase.id)}
                                    className="px-4 py-1 text-sm bg-purple-600 text-white rounded hover:bg-purple-700 transition"
                                >
                                    Mark as Done
                                </button>
                            ) : (
                                <span className="text-sm text-gray-500">Locked</span>
                            )}
                        </div>
                    );
                })}
            </div>
            {phase.progress === 100 && (
                 <div className="text-center pt-6">
                    <p className="text-xl font-bold text-pink-600">PHASE COMPLETED! Check your Certificates and Resume.</p>
                 </div>
            )}
        </div>
    );
};
// --- END Simulated Course Page Component ---


export default function Dashboard() {
  const [semester, setSemester] = useState(1);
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
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [logoutMessage, setLogoutMessage] = useState("");

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  // Database-ready states using object maps keyed by phase ID
  const [enrolledPhases, setEnrolledPhases] = useState({});
  const [userProgress, setUserProgress] = useState({});
  const [currentPhaseId, setCurrentPhaseId] = useState(null); 

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [userProfile, setUserProfile] = useState({
    personal: { name: "John Doe", email: "john.doe@example.com", phone: "+91 9876543210", country: "India", state: "Maharashtra", },
    professional: { 
        college: "Pune University", 
        grNo: "12345678", 
        branch: "Computer Science", 
        semester: "5th", 
        country: "India", 
        state: "Maharashtra", 
    },
    // New structure to store completed phases for resume generation
    completedCourses: [], 
  });

  const [progress, setProgress] = useState(0); 
  const [phase1Completed, setPhase1Completed] = useState(false);
  const [certificates, setCertificates] = useState([]);
  const [certFilterTerm, setCertFilterTerm] = useState("");

  const [resumeSkills, setResumeSkills] = useState([]);
  const [customSkills, setCustomSkills] = useState([]);
  const [newCustomSkill, setNewCustomSkill] = useState("");
  const [uploadedResume, setUploadedResume] = useState(null);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "", newPassword: "", confirmNewPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

  const roadmapData = {
    1: [
      {
        id: 1,
        title: "Phase 1: MERN Stack Development",
        duration: "6 months learning + 1 month project",
        description:
          "Learn full-stack web development using the MERN stack — MongoDB, Express, React, and Node.js.",
        topics: [
          "HTML, CSS, JavaScript",
          "React Fundamentals",
          "Node.js + Express.js",
          "MongoDB & Deployment",
        ],
        objective:
          "Build end-to-end web applications and prepare for industry-grade development.",
        charges: "₹499 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: DSA Mastery",
        duration: "7 months + 1 month practice",
        description:
          "Master problem-solving and algorithmic thinking for interviews.",
        topics: ["Arrays", "Trees", "Graphs", "Dynamic Programming"],
        objective:
          "Sharpen coding interview skills and improve competitive programming logic.",
        charges: "₹699 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Industry Demands",
        duration: "8 months",
        description: "Focus on trending tools and technologies.",
        topics: ["Cloud", "AI/ML Basics", "DevOps Fundamentals"],
        objective:
          "Prepare for new-age technologies and project management workflows.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 4,
        title: "Phase 4: Personal Development",
        duration: "6 months",
        description:
          "Improve communication, professional etiquette, and soft skills.",
        topics: ["Public Speaking", "Mock Interviews", "Resume Writing"],
        objective:
          "Develop professional confidence and readiness for placements.",
        charges: "₹299 / month",
        locked: true,
      },
      {
        id: 5,
        title: "Phase 5: Internship",
        duration: "6 months",
        description: "Gain real-world project experience.",
        topics: ["Team Collaboration", "Live Projects", "Reports"],
        objective: "Apply technical knowledge practically in an internship.",
        charges: "Free",
        locked: true,
      },
    ],

    3: [
      {
        id: 1,
        title: "Phase 1: MERN Stack Development",
        duration: "6 months learning + 1 month project",
        description: "Full-stack development with MERN stack.",
        topics: ["React", "Node.js", "Express", "MongoDB"],
        objective:
          "Develop scalable web apps and deploy your own projects.",
        charges: "₹499 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: DSA Mastery",
        duration: "7 months + 1 month practice",
        description: "Data structures & algorithms for interviews.",
        topics: ["Sorting", "Recursion", "Trees", "Graphs", "DP"],
        objective:
          "Excel in problem-solving for top tech companies.",
        charges: "₹699 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Industry Demands",
        duration: "7 months",
        description: "Learn in-demand technologies.",
        topics: ["Cloud Basics", "API Design", "Agile Tools"],
        objective: "Understand tools used in real projects.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 4,
        title: "Phase 4: Personal Development",
        duration: "2 months",
        description: "Enhance communication and career readiness.",
        topics: ["Interview Prep", "Confidence Building"],
        objective: "Improve professional presentation skills.",
        charges: "₹299 / month",
        locked: true,
      },
      {
        id: 5,
        title: "Phase 5: Internship",
        duration: "6 months",
        description: "Apply your skills in real internships.",
        topics: ["Live Projects", "Intern Reports"],
        objective:
          "Get exposure to professional environments.",
        charges: "Free",
        locked: true,
      },
    ],

    4: [
      {
        id: 1,
        title: "Phase 1: DSA Mastery",
        duration: "7 months + 1 month practice",
        description: "Focus on problem-solving and algorithms.",
        topics: ["Arrays", "Trees", "Graphs", "DP"],
        objective: "Crack technical interviews with ease.",
        charges: "₹699 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: Industry Demands",
        duration: "7 months",
        description: "Learn relevant technologies like DevOps and Cloud.",
        topics: ["AWS Basics", "CI/CD Pipelines"],
        objective: "Stay industry ready.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Personal Development",
        duration: "3 months",
        description:
          "Enhance professional communication and presentation skills.",
        topics: ["Mock Interviews", "Soft Skills"],
        objective: "Boost employability readiness.",
        charges: "₹299 / month",
        locked: true,
      },
      {
        id: 4,
        title: "Phase 4: Internship",
        duration: "6 months",
        description: "Internship program for live projects.",
        topics: ["Team projects", "Mentorship"],
        objective: "Real experience with ongoing projects.",
        charges: "Free",
        locked: true,
      },
    ],

    5: [
      {
        id: 1,
        title: "Phase 1: DSA Mastery",
        duration: "6 months + 1 month practice",
        description:
          "Sharpen DSA concepts for placement preparation.",
        topics: ["Linked Lists", "Graphs", "DP"],
        objective:
          "Get confident solving coding interview problems.",
        charges: "₹699 / month",
        locked: false,
      },
      {
        id: 2,
        title: "Phase 2: Industry Demands",
        duration: "5 months",
        description:
          "Focus on final year practical technologies.",
        topics: ["DevOps", "Cloud", "AI Fundamentals"],
        objective: "Complete your portfolio with practical knowledge.",
        charges: "₹799 / month",
        locked: true,
      },
      {
        id: 3,
        title: "Phase 3: Internship",
        duration: "6 months",
        description: "Complete mandatory internship program.",
        topics: ["Industry Project", "Reports"],
        objective: "Gain real-time experience.",
        charges: "Free",
        locked: true,
      },
    ],
  };

  // Logic to determine phase status based on enrollment and COMPLETION (100%)
  useEffect(() => {
    const updatedRoadmap = (roadmapData[semester] || roadmapData[1]).map(phase => {
        const isEnrolled = enrolledPhases[phase.id] || false;
        const progress = userProgress[phase.id] || 0;
        
        // Phase is unlocked IF it's Phase 1 OR the previous phase is 100% complete
        const previousPhaseId = phase.id - 1;
        // Use a conditional check for the completion status of the preceding phase
        const previousPhaseCompleted = previousPhaseId >= 1 ? userProgress[previousPhaseId] === 100 : true;
        
        // A phase is locked if it's not Phase 1 AND the previous phase is NOT 100% complete.
        const isLocked = phase.id !== 1 && !previousPhaseCompleted;

        return {
            ...phase,
            isEnrolled: isEnrolled,
            locked: isLocked, 
            progress: progress,
        };
    });
    setPhases(updatedRoadmap);

    // Sync state for Course In View (important for dynamic progress update)
    if (courseInView) {
        const currentPhaseData = updatedRoadmap.find(p => p.id === courseInView.id);
        if(currentPhaseData) {
            setCourseInView(currentPhaseData);
        }
    }

  }, [semester, enrolledPhases, userProgress, currentPhaseId]);


  // Logic for Certification and Resume Integration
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
                        skill: phase.skills.join(", "),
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
                setResumeSkills(prev => [...new Set([...prev, ...phase.skills])]);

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


  // --- PAYMENT / ENROLLMENT LOGIC ---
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
    if(enrolledPhase) {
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
  // --- END PAYMENT / ENROLLMENT LOGIC ---

  // My Learnings: Mark Module as Done
  const handleMarkAsDone = (phaseId) => {
    setUserProgress(prev => {
        const currentProgress = prev[phaseId] || 0;
        const newProgress = Math.min(100, currentProgress + 20); 
        return { ...prev, [phaseId]: newProgress };
    });
  };

  // --- Navigation functions ---
  const handleGoToCourse = (phase) => {
    // We navigate using phase ID here for database readiness
    const actualPhase = phases.find(p => p.id === phase.id);
    if(actualPhase) {
        setCourseInView(actualPhase);
        setActiveSection("course-page");
    }
  }

  const handleBackFromCourse = () => {
    setCourseInView(null);
    setActiveSection("dashboard");
  }
  // --- END Navigation functions ---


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
    setIsLoggedIn(false);
    setLogoutMessage("Logged out successfully");
    setActiveSection("logged-out");
  };

  // User Profile Functions
  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsEditingProfile(false);
  };

  // Certificates Functions
  const handleCertificateUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newCertificate = {
        id: certificates.length + 1,
        title: `Certificate for ${file.name.split('.')[0]}`,
        phase: "Uploaded",
        skill: "N/A",
        date: new Date().toISOString().split("T")[0],
      };
      setCertificates([...certificates, newCertificate]);
    }
  };

  const filteredCerts = certificates.filter(cert =>
    cert.title.toLowerCase().includes(certFilterTerm.toLowerCase())
  );

  // Resume Builder Functions
  const handleAddCustomSkill = () => {
    if (newCustomSkill.trim()) {
      setCustomSkills([...customSkills, newCustomSkill.trim()]);
      setNewCustomSkill("");
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedResume(file.name);
    }
  };

  // Settings Functions
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      setPasswordMessage({ type: 'error', text: "New passwords do not match." });
      return;
    }
    setPasswordMessage({ type: 'success', text: "Password changed successfully!" });
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    });
    setTimeout(() => setPasswordMessage({ type: '', text: '' }), 3000);
  };


  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f5e8ff] via-[#fde2f5] to-[#e0f2fe] text-center">
        <div>
          <h1 className="text-4xl font-bold text-purple-700 mb-4">Welcome to Placement Roadmap</h1>
          <p className="text-lg text-gray-600 mb-6">{logoutMessage}</p>
          <Link to="/login" className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow-lg hover:scale-105 transition">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#f5e8ff] via-[#fde2f5] to-[#e0f2fe]">
      <aside className="w-64 bg-white/70 backdrop-blur-xl shadow-xl p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-purple-700 mb-10">
            Placement <span className="text-pink-600">Roadmap</span>
          </h1>
          <nav className="space-y-3">
            {["dashboard", "my-learnings", "internship", "placement", "resume"].map(
              (section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                    activeSection === section
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow"
                      : "hover:bg-purple-100 text-gray-700"
                  }`}
                >
                  {section === "dashboard" && "🏠 Dashboard"}
                  {section === "my-learnings" && "📚 My Learnings"}
                  {section === "internship" && "💼 Internship"}
                  {section === "placement" && "🎯 Placement"}
                  {section === "resume" && "📄 Resume Builder"}
                </button>
              )
            )}
          </nav>
        </div>
        <p className="text-xs text-gray-500 mt-10">
          © {new Date().getFullYear()} Placement Roadmap
        </p>
      </aside>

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
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded ${
                          active ? "bg-purple-100" : ""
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
          <>
            <h2 className="text-3xl font-bold text-purple-700 mb-8">
              Your Learning Roadmap (Semester {semester})
            </h2>
            <div className={`grid ${phases.length === 1 ? "md:grid-cols-1" : phases.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-8`}>
              {phases.map((phase) => (
                <div
                  key={phase.id}
                  onClick={() => setSelectedPhase(phase)}
                  className={`p-6 rounded-2xl shadow-lg cursor-pointer transition transform hover:scale-105 ${
                    phase.locked
                      ? "bg-gray-100 opacity-80"
                      : phase.isEnrolled
                        ? "bg-gradient-to-br from-green-50 to-white hover:shadow-green-200"
                        : "bg-gradient-to-br from-purple-50 via-pink-50 to-white hover:shadow-pink-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={`text-xl font-semibold ${phase.locked ? "text-gray-500" : (phase.isEnrolled ? "text-green-700" : "text-purple-700")}`}>
                      {phase.title}
                    </h3>
                    {phase.locked ? (
                      <LockClosedIcon className="w-6 h-6 text-gray-400" />
                    ) : (
                        phase.isEnrolled ? (
                            <BookOpenIcon className="w-6 h-6 text-green-600" />
                        ) : (
                            <LockOpenIcon className="w-6 h-6 text-purple-600" />
                        )
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{phase.duration}</p>
                  <p className="text-sm font-medium text-gray-500">{phase.objective}</p>
                  {phase.isEnrolled && (
                      <div className="mt-4">
                          <p className="text-xs text-green-600 font-semibold mb-1">Progress: {phase.progress}%</p>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div
                                  className="bg-gradient-to-r from-green-500 to-teal-500 h-1.5 rounded-full"
                                  style={{ width: `${phase.progress}%` }}
                              ></div>
                          </div>
                      </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === "internship" && (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Internship Section
            </h2>
            <p className="text-gray-600 text-lg">
              🚫 Currently no eligible internships available. Complete more
              phases to unlock opportunities.
            </p>
          </div>
        )}

        {activeSection === "placement" && (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Placement Section
            </h2>
            <p className="text-gray-600 text-lg">
              🎓 No placement opportunities yet. Complete Phase 1 to unlock.
            </p>
          </div>
        )}
        
        {activeSection === "user-profile" && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                👤 User Profile
              </h2>
              <button
                onClick={() => setActiveSection("dashboard")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                &larr; Back to Dashboard
              </button>
            </div>
            <div className="flex items-center gap-6 bg-white p-8 rounded-xl shadow-lg">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Profile"
                className="w-24 h-24 rounded-full"
              />
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {userProfile.personal.name}
                </h3>
                <p className="text-gray-600">{userProfile.personal.email}</p>
              </div>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Personal Information
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(true)}
                    className="flex items-center gap-1 text-purple-600 font-medium hover:underline"
                  >
                    <PencilSquareIcon className="w-5 h-5" /> Edit
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(userProfile.personal).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </label>
                      <input
                        type="text"
                        value={userProfile.personal[key]}
                        onChange={(e) =>
                          setUserProfile({
                            ...userProfile,
                            personal: { ...userProfile.personal, [key]: e.target.value },
                          })
                        }
                        readOnly={!isEditingProfile}
                        className={`w-full p-2 rounded-lg border ${
                          isEditingProfile ? "bg-white" : "bg-gray-100"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Professional Information
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(true)}
                    className="flex items-center gap-1 text-purple-600 font-medium hover:underline"
                  >
                    <PencilSquareIcon className="w-5 h-5" /> Edit
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(userProfile.professional).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </label>
                      <input
                        type="text"
                        value={userProfile.professional[key]}
                        onChange={(e) =>
                          setUserProfile({
                            ...userProfile,
                            professional: { ...userProfile.professional, [key]: e.target.value },
                          })
                        }
                        readOnly={!isEditingProfile}
                        className={`w-full p-2 rounded-lg border ${
                          isEditingProfile ? "bg-white" : "bg-gray-100"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
              {isEditingProfile && (
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                >
                  Save Changes
                </button>
              )}
            </form>
          </div>
        )}

        {activeSection === "my-learnings" && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                📚 My Learnings
              </h2>
              <button
                onClick={() => setActiveSection("dashboard")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                &larr; Back to Dashboard
              </button>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800">My Enrolled Courses</h3>
            {phases.filter(p => p.isEnrolled).length > 0 ? (
                phases.filter(p => p.isEnrolled).map(phase => (
                    <div 
                        key={phase.id} 
                        onClick={() => handleGoToCourse(phase)} 
                        className="bg-white p-6 rounded-xl shadow-lg space-y-4 cursor-pointer hover:shadow-xl transition"
                    >
                        <h4 className="text-xl font-semibold text-purple-700">{phase.title}</h4>
                        <div className="flex flex-col gap-2">
                            <p className="font-medium text-purple-600">Progress: {phase.progress}%</p>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full"
                                    style={{ width: `${phase.progress}%` }}
                                ></div>
                            </div>
                            
                            {phase.progress < 100 ? (
                                <p className="text-sm text-gray-500 pt-2">Click to continue learning.</p>
                            ) : (
                                <p className="text-lg font-bold text-green-600 pt-2">✅ Phase Completed! (Click to Review)</p>
                            )}
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center mt-6 p-8 bg-white rounded-xl shadow">
                    <p className="text-lg text-gray-600">You are not yet enrolled in any phases. Go to the **Dashboard** to enroll!</p>
                </div>
            )}

            <h3 className="text-2xl font-semibold text-gray-800 pt-6">Upcoming Phases</h3>
            <div className="grid md:grid-cols-2 gap-4">
                {phases.filter(p => !p.isEnrolled).map((phase) => (
                  <div 
                    key={phase.id} 
                    onClick={() => setSelectedPhase(phase)} // Makes upcoming phases clickable
                    className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition ${phase.locked ? 'bg-gray-100 opacity-80' : 'bg-white hover:bg-purple-50'}`}
                  >
                    <p className="font-semibold text-gray-700">{phase.title}</p>
                    <p className="text-sm text-gray-500">{phase.duration}</p>
                    {phase.locked ? (
                        <p className="text-xs text-red-500 mt-1">Locked - Complete Phase {phase.id - 1} (100%)</p>
                    ) : (
                        <p className="text-xs text-green-500 mt-1">Available for Enrollment (Click to view)</p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* --- NEW COURSE PAGE SECTION --- */}
        {activeSection === "course-page" && courseInView && (
            <CoursePageSimulation 
                phase={courseInView} 
                onBack={handleBackFromCourse} 
                onMarkAsDone={handleMarkAsDone}
            />
        )}
        {/* --- END NEW COURSE PAGE SECTION --- */}

        {activeSection === "certificates" && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                🎓 Certificates
              </h2>
              <button
                onClick={() => setActiveSection("dashboard")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                &larr; Back to Dashboard
              </button>
            </div>

            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="relative">
                <input
                  type="file"
                  onChange={handleCertificateUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition flex items-center gap-2">
                  <PlusIcon className="w-5 h-5" /> Upload Certificate
                </button>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-gray-600">Search by Title:</label>
                <input
                  type="text"
                  value={certFilterTerm}
                  onChange={(e) => setCertFilterTerm(e.target.value)}
                  className="p-2 border rounded-lg"
                  placeholder="Search certificates..."
                />
              </div>
            </div>

            {certificates.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCerts.length > 0 ? (
                  filteredCerts.map((cert) => (
                    <div key={cert.id} className="bg-white p-6 rounded-xl shadow-lg">
                      <h4 className="font-semibold text-lg text-purple-700">{cert.title}</h4>
                      <p className="text-sm text-gray-500">Phase: {cert.phase}</p>
                      <p className="text-sm text-gray-500">Skill: {cert.skill}</p>
                      <p className="text-sm text-gray-500">Date: {cert.date}</p>
                      <button className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                        Download
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center col-span-full mt-10 text-gray-600">
                    No certificates match your search.
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center mt-10 text-gray-600">
                You haven't earned any certificates yet.
              </div>
            )}
          </div>
        )}

        {activeSection === "resume" && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                📄 Resume Builder
              </h2>
              <button
                onClick={() => setActiveSection("dashboard")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                &larr; Back to Dashboard
              </button>
            </div>
            {userProfile.completedCourses.length === 0 ? (
              <div className="text-center mt-20">
                <p className="text-gray-600 text-lg">
                  Complete your first phase to unlock the Resume Builder and auto-generate skills.
                </p>
              </div>
            ) : (
              <>
                <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Completed Courses & Projects
                  </h3>
                  {userProfile.completedCourses.map((course, index) => (
                    <div key={index} className="border-b pb-3 mb-3">
                        <p className="font-semibold text-purple-600">{course.title}</p>
                        <p className="text-sm text-gray-500">Duration: {course.duration}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Generated Skills (from completed phases)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {resumeSkills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Add Your Own Skills
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCustomSkill}
                      onChange={(e) => setNewCustomSkill(e.target.value)}
                      placeholder="e.g., Python, C++"
                      className="flex-1 p-2 border rounded-lg"
                    />
                    <button
                      onClick={handleAddCustomSkill}
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {customSkills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-pink-200 text-pink-800 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Upload Your Own Resume
                  </h3>
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      onChange={handleResumeUpload}
                      className="block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-full file:border-0
                        file:text-sm file:font-semibold
                        file:bg-purple-50 file:text-purple-700
                        hover:file:bg-purple-100"
                    />
                    {uploadedResume && (
                      <span className="text-sm text-green-600 font-medium">
                        File uploaded: {uploadedResume}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-center mt-8">
                  <button className="px-6 py-3 bg-pink-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition">
                    Export as PDF (Generate Resume)
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {activeSection === "help" && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                ❓ Help & Support
              </h2>
              <button
                onClick={() => setActiveSection("dashboard")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                &larr; Back to Dashboard
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">Need immediate help?</h3>
              <p className="text-gray-600">
                Contact our support team directly. We are here to help you 24/7.
              </p>
              <button
                onClick={() => setSupportVisible(true)}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-lg flex items-center justify-center gap-2 mx-auto"
              >
                <ChatBubbleLeftRightIcon className="w-6 h-6" />
                Contact Support
              </button>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Email: <a href="mailto:support@placementroadmap.com" className="text-blue-500 hover:underline">support@placementroadmap.com</a>
                </p>
                <p className="text-sm text-gray-500">
                  Helpline: <a href="tel:+911234567890" className="text-blue-500 hover:underline">+91 12345 67890</a>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeSection === "settings" && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                ⚙️ Settings
              </h2>
              <button
                onClick={() => {
                  setActiveSection("dashboard");
                  setPasswordMessage({ type: '', text: '' });
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                &larr; Back to Dashboard
              </button>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">Theme</h3>
              <p className="text-gray-600">
                Choose your preferred theme for the dashboard.
              </p>
              <button className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
                Light/Dark Mode (Coming Soon)
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">Account</h3>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block text-gray-600">Current Password</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                    className="w-full p-2 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600">New Password</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                    className="w-full p-2 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordForm.confirmNewPassword}
                    onChange={(e) => setPasswordForm({...passwordForm, confirmNewPassword: e.target.value})}
                    className="w-full p-2 border rounded-lg"
                    required
                  />
                </div>
                {passwordMessage.text && (
                  <p className={`text-sm text-center font-medium ${passwordMessage.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>{passwordMessage.text}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                >
                  Change Password
                </button>
              </form>
            </div>
          </div>
        )}

        {selectedPhase && (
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
              {/* --- End Enrollment Logic --- */}
            </div>
          </div>
        )}

        {/* --- RENDER PAYMENT MODAL --- */}
        {showPaymentModal && currentPhaseId && (
            <PaymentGatewayModal
                phase={phases.find(p => p.id === currentPhaseId)}
                onClose={() => setShowPaymentModal(false)}
                onSuccess={handlePaymentSuccess}
                onFailure={handlePaymentFailure}
            />
        )}
        {/* --- END RENDER PAYMENT MODAL --- */}

        <button
          onClick={() => setSupportVisible(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 hover:scale-110 transition"
        >
          <ChatBubbleLeftRightIcon className="w-6 h-6" />
          Support
        </button>

        {supportVisible && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-3xl relative">
              <button onClick={handleSupportCancel} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl">✖</button>
              <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">💬 Contact Support</h2>
              <form onSubmit={handleSupportSubmit} className="grid grid-cols-1 gap-4 text-gray-700">
                <input type="text" placeholder="Full Name" value={supportForm.name} onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"/>
                <input type="email" placeholder="Email Address" value={supportForm.email} onChange={(e) => setSupportForm({ ...supportForm, email: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"/>
                <input type="tel" placeholder="Phone Number" value={supportForm.phone} onChange={(e) => setSupportForm({ ...supportForm, phone: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"/>
                <input type="text" placeholder="Subject" value={supportForm.subject} onChange={(e) => setSupportForm({ ...supportForm, subject: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"/>
                <textarea placeholder="Describe your issue or query..." rows="4" value={supportForm.description} onChange={(e) => setSupportForm({ ...supportForm, description: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"></textarea>
                <div className="flex justify-end gap-4 mt-4">
                  <button type="button" onClick={handleSupportCancel} className="px-6 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow hover:scale-105 transition">Submit Query</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showNotifications && (
          <div ref={notificationsRef} className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 border-l border-gray-200 transition-all">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold text-purple-700">Notifications</h2>
              <XMarkIcon
                className="w-6 h-6 text-gray-600 cursor-pointer hover:text-red-500"
                onClick={() => { setShowNotifications(false); setSearchTerm(""); setViewArchived(false); }}/>
            </div>
            <div className="flex items-center gap-2 p-3 border-b">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
              <input type="text" placeholder="Search notifications..." className="flex-1 outline-none text-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
            </div>
            <div className="flex justify-between items-center px-4 py-2 text-sm border-b text-gray-600">
              <span>{viewArchived ? "Viewing Archived Notifications" : "Recent Notifications"}</span>
              <button onClick={() => setViewArchived(!viewArchived)} className="text-pink-600 font-medium">{viewArchived ? "Back to Recent" : "View Archived"}</button>
            </div>
            <div className="overflow-y-auto h-[calc(100%-180px)] p-4 space-y-3">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((n) => (
                  <div key={n.id} onClick={() => handleShowMore(n)} className={`border rounded-lg p-3 shadow-sm transition cursor-pointer hover:shadow-md ${n.read ? "bg-gray-50 hover:bg-gray-100" : "bg-purple-50 hover:bg-purple-100 ring-2 ring-purple-300"}`}>
                    <div className="flex justify-between items-center mb-1">
                      <h3 className={`font-semibold text-sm ${n.read ? "text-gray-500" : "text-purple-700"}`}>{n.title}</h3>
                      {!viewArchived ? (
                        <ArchiveBoxIcon className="w-5 h-5 text-gray-500 cursor-pointer hover:text-purple-600" onClick={(e) => { e.stopPropagation(); handleArchive(n.id); }}/>
                      ) : (
                        <ArrowUturnLeftIcon className="w-5 h-5 text-gray-500 cursor-pointer hover:text-green-600" onClick={(e) => { e.stopPropagation(); handleUnarchive(n.id); }}/>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{n.message}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-gray-400 mt-1">{n.date} at {n.time}</p>
                      <button onClick={(e) => { e.stopPropagation(); handleShowMore(n); }} className="text-xs text-pink-600 font-medium hover:underline">Show More</button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 mt-6 text-sm">No notifications found.</p>
              )}
            </div>
          </div>
        )}

        {selectedNotification && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-lg relative">
              <button onClick={() => { setSelectedNotification(null); }} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl">✖</button>
              <h3 className="text-2xl font-bold text-purple-700 mb-2">{selectedNotification.title}</h3>
              <p className="text-sm text-gray-500 mb-4">Date: {selectedNotification.date} at {selectedNotification.time}</p>
              <p className="text-gray-700 mb-4">{selectedNotification.description}</p>
            </div>
          </div>
        )}

        {showLogoutPopup && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl text-center">
              <p className="text-lg font-semibold mb-6 text-gray-800">Are you sure you want to logout?</p>
              <div className="flex justify-center gap-4">
                <button onClick={() => setShowLogoutPopup(false)} className="px-6 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">No</button>
                <button onClick={handleLogout} className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">Yes</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}