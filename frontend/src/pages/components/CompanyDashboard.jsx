import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    BriefcaseIcon,
    UsersIcon,
    CalendarIcon,
    DocumentTextIcon,
    PlusIcon,
    PencilIcon,
    TrashIcon,
    XMarkIcon,
    CheckCircleIcon,
    XCircleIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";

const CompanyDashboard = () => {
    const [activeTab, setActiveTab] = useState("jobs");
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showJobModal, setShowJobModal] = useState(false);
    const [showApplicationModal, setShowApplicationModal] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    
    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === "jobs") {
                const res = await axios.get(`${SERVER_URL}/api/company/jobs/my-jobs`, {
                    withCredentials: true,
                });
                setJobs(res.data.jobs || []);
            } else if (activeTab === "applications") {
                const res = await axios.get(`${SERVER_URL}/api/company/jobs/applications/all`, {
                    withCredentials: true,
                });
                setApplications(res.data.applications || []);
            } else if (activeTab === "schedules") {
                const res = await axios.get(`${SERVER_URL}/api/interviews/company/schedules`, {
                    withCredentials: true,
                });
                setSchedules(res.data.schedules || []);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateApplicationStatus = async (applicationId, status, reason = "") => {
        try {
            await axios.put(
                `${SERVER_URL}/api/company/jobs/applications/${applicationId}/status`,
                { status, rejectionReason: reason, failureReason: reason },
                { withCredentials: true }
            );
            fetchData();
            setShowApplicationModal(false);
        } catch (error) {
            console.error("Error updating application status:", error);
            alert("Failed to update application status");
        }
    };

    const handleScheduleInterview = async (formData) => {
        try {
            await axios.post(
                `${SERVER_URL}/api/interviews/schedule`,
                formData,
                { withCredentials: true }
            );
            fetchData();
            setShowScheduleModal(false);
        } catch (error) {
            console.error("Error scheduling interview:", error);
            alert("Failed to schedule interview");
        }
    };

    const handleDeleteJob = async (jobId) => {
        if (!window.confirm("Are you sure you want to delete this job?")) return;
        
        try {
            await axios.delete(
                `${SERVER_URL}/api/company/jobs/${jobId}`,
                { withCredentials: true }
            );
            fetchData();
        } catch (error) {
            console.error("Error deleting job:", error);
            alert("Failed to delete job");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <h1 className="text-2xl font-bold text-gray-900">Company Dashboard</h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tabs */}
                <div className="flex space-x-1 border-b mb-6">
                    <button
                        onClick={() => setActiveTab("jobs")}
                        className={`px-6 py-3 font-medium text-sm rounded-t-lg ${
                            activeTab === "jobs"
                                ? "bg-purple-500 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                        <BriefcaseIcon className="w-5 h-5 inline mr-2" />
                        Jobs
                    </button>
                    <button
                        onClick={() => setActiveTab("applications")}
                        className={`px-6 py-3 font-medium text-sm rounded-t-lg ${
                            activeTab === "applications"
                                ? "bg-purple-500 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                        <UsersIcon className="w-5 h-5 inline mr-2" />
                        Applications ({applications.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("schedules")}
                        className={`px-6 py-3 font-medium text-sm rounded-t-lg ${
                            activeTab === "schedules"
                                ? "bg-purple-500 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                        <CalendarIcon className="w-5 h-5 inline mr-2" />
                        Interview Schedules
                    </button>
                </div>

                {/* Jobs Tab */}
                {activeTab === "jobs" && (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">Job Postings</h2>
                            <button
                                onClick={() => {
                                    setSelectedJob(null);
                                    setShowJobModal(true);
                                }}
                                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 flex items-center gap-2"
                            >
                                <PlusIcon className="w-5 h-5" />
                                Post New Job
                            </button>
                        </div>

                        {loading ? (
                            <p>Loading...</p>
                        ) : jobs.length === 0 ? (
                            <div className="bg-white rounded-lg shadow p-8 text-center">
                                <p className="text-gray-500">No jobs posted yet. Create your first job posting!</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {jobs.map((job) => (
                                    <div key={job._id} className="bg-white rounded-lg shadow p-6">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                                                <p className="text-gray-600 mt-1">{job.location} • {job.jobType}</p>
                                                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{job.description}</p>
                                                <div className="flex gap-4 mt-4 text-sm text-gray-600">
                                                    <span>Applications: {job.totalApplications || 0}</span>
                                                    <span>Selected: {job.selectedCount || 0}</span>
                                                    <span className={`px-2 py-1 rounded ${
                                                        job.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                        {job.status}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {
                                                        setSelectedJob(job);
                                                        setShowJobModal(true);
                                                    }}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                                >
                                                    <PencilIcon className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteJob(job._id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                                                >
                                                    <TrashIcon className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Applications Tab */}
                {activeTab === "applications" && (
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Job Applications</h2>
                        
                        {loading ? (
                            <p>Loading...</p>
                        ) : applications.length === 0 ? (
                            <div className="bg-white rounded-lg shadow p-8 text-center">
                                <p className="text-gray-500">No applications yet.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {applications.map((app) => (
                                    <div key={app._id} className="bg-white rounded-lg shadow p-6">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold">
                                                    {app.studentId?.studentInfo?.name || app.studentId?.googleInfo?.email || 'Unknown Student'}
                                                </h3>
                                                <p className="text-gray-600 mt-1">{app.jobId?.title}</p>
                                                <p className="text-gray-500 text-sm mt-2">
                                                    Applied: {new Date(app.appliedAt).toLocaleDateString()}
                                                </p>
                                                <div className="flex gap-2 mt-4">
                                                    <a
                                                        href={`${SERVER_URL}${app.resume}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                                                    >
                                                        <DocumentTextIcon className="w-4 h-4" />
                                                        View Resume
                                                    </a>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <span className={`px-3 py-1 rounded text-sm font-medium ${
                                                    app.status === 'selected' ? 'bg-green-100 text-green-800' :
                                                    app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                    app.status === 'shortlisted' ? 'bg-blue-100 text-blue-800' :
                                                    app.status === 'interview_scheduled' ? 'bg-purple-100 text-purple-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {app.status.replace('_', ' ')}
                                                </span>
                                                <button
                                                    onClick={() => {
                                                        setSelectedApplication(app);
                                                        setShowApplicationModal(true);
                                                    }}
                                                    className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 text-sm"
                                                >
                                                    Manage
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Schedules Tab */}
                {activeTab === "schedules" && (
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Interview Schedules</h2>
                        
                        {loading ? (
                            <p>Loading...</p>
                        ) : schedules.length === 0 ? (
                            <div className="bg-white rounded-lg shadow p-8 text-center">
                                <p className="text-gray-500">No interviews scheduled.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {schedules.map((schedule) => (
                                    <div key={schedule._id} className="bg-white rounded-lg shadow p-6">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold">
                                                    {schedule.studentId?.studentInfo?.name || schedule.studentId?.googleInfo?.email || 'Unknown Student'}
                                                </h3>
                                                <p className="text-gray-600 mt-1">{schedule.jobId?.title}</p>
                                                <p className="text-gray-500 text-sm mt-2">
                                                    {schedule.interviewType} Interview
                                                </p>
                                                <p className="text-gray-500 text-sm mt-1">
                                                    <CalendarIcon className="w-4 h-4 inline mr-1" />
                                                    {new Date(schedule.scheduledDate).toLocaleDateString()} at {schedule.scheduledTime}
                                                </p>
                                                <p className="text-gray-500 text-sm mt-1">
                                                    <span className="font-medium">Venue:</span> {schedule.venue}
                                                </p>
                                                {schedule.isVirtual && schedule.meetingLink && (
                                                    <a
                                                        href={schedule.meetingLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:underline text-sm mt-1 block"
                                                    >
                                                        Join Meeting
                                                    </a>
                                                )}
                                            </div>
                                            <span className={`px-3 py-1 rounded text-sm font-medium ${
                                                schedule.status === 'scheduled' ? 'bg-green-100 text-green-800' :
                                                schedule.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                                schedule.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                                {schedule.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Job Modal */}
            {showJobModal && (
                <JobModal
                    job={selectedJob}
                    onClose={() => {
                        setShowJobModal(false);
                        setSelectedJob(null);
                    }}
                    onSuccess={fetchData}
                />
            )}

            {/* Application Modal */}
            {showApplicationModal && selectedApplication && (
                <ApplicationModal
                    application={selectedApplication}
                    onClose={() => {
                        setShowApplicationModal(false);
                        setSelectedApplication(null);
                    }}
                    onUpdateStatus={handleUpdateApplicationStatus}
                    onScheduleInterview={() => {
                        setShowScheduleModal(true);
                        setShowApplicationModal(false);
                    }}
                />
            )}

            {/* Schedule Interview Modal */}
            {showScheduleModal && (
                <ScheduleInterviewModal
                    application={selectedApplication}
                    onClose={() => {
                        setShowScheduleModal(false);
                    }}
                    onSchedule={handleScheduleInterview}
                />
            )}
        </div>
    );
};

// Job Modal Component
const JobModal = ({ job, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        jobType: "Full Time",
        location: "",
        applicationDeadline: "",
        interviewDate: "",
        requirements: {
            minSemester: "",
            requiredBranch: [],
            requiredSkills: [],
            minCGPA: "",
        },
        salaryRange: {
            min: "",
            max: "",
            currency: "INR",
        },
        status: "active",
    });
    const [loading, setLoading] = useState(false);
    const [jobDescriptionFile, setJobDescriptionFile] = useState(null);

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    useEffect(() => {
        if (job) {
            setFormData({
                title: job.title || "",
                description: job.description || "",
                jobType: job.jobType || "Full Time",
                location: job.location || "",
                applicationDeadline: job.applicationDeadline ? new Date(job.applicationDeadline).toISOString().split('T')[0] : "",
                interviewDate: job.interviewDate ? new Date(job.interviewDate).toISOString().split('T')[0] : "",
                requirements: job.requirements || {},
                salaryRange: job.salaryRange || {},
                status: job.status || "active",
            });
        }
    }, [job]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const submitData = new FormData();
            Object.keys(formData).forEach(key => {
                if (key !== 'jobDescriptionFile') {
                    if (typeof formData[key] === 'object') {
                        submitData.append(key, JSON.stringify(formData[key]));
                    } else {
                        submitData.append(key, formData[key]);
                    }
                }
            });

            if (jobDescriptionFile) {
                submitData.append('jobDescriptionFile', jobDescriptionFile);
            }

            if (job) {
                await axios.put(
                    `${SERVER_URL}/api/company/jobs/${job._id}`,
                    submitData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                        withCredentials: true,
                    }
                );
            } else {
                await axios.post(
                    `${SERVER_URL}/api/company/jobs/create`,
                    submitData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                        withCredentials: true,
                    }
                );
            }

            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error saving job:", error);
            alert("Failed to save job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">{job ? "Edit Job" : "Create New Job"}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Job Title *</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Job Type *</label>
                            <select
                                value={formData.jobType}
                                onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg"
                                required
                            >
                                <option value="Full Time">Full Time</option>
                                <option value="Part Time">Part Time</option>
                                <option value="Internship">Internship</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Location *</label>
                        <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Description *</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows="4"
                            className="w-full px-3 py-2 border rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Job Description File (PDF/DOC)</label>
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => setJobDescriptionFile(e.target.files[0])}
                            className="w-full px-3 py-2 border rounded-lg"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Application Deadline *</label>
                            <input
                                type="date"
                                value={formData.applicationDeadline}
                                onChange={(e) => setFormData({ ...formData, applicationDeadline: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Interview Date</label>
                            <input
                                type="date"
                                value={formData.interviewDate}
                                onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg"
                            />
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="font-semibold mb-3">Requirements</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Min Semester</label>
                                <input
                                    type="number"
                                    value={formData.requirements.minSemester || ""}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        requirements: { ...formData.requirements, minSemester: e.target.value }
                                    })}
                                    className="w-full px-3 py-2 border rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Min CGPA</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={formData.requirements.minCGPA || ""}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        requirements: { ...formData.requirements, minCGPA: e.target.value }
                                    })}
                                    className="w-full px-3 py-2 border rounded-lg"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 disabled:opacity-50"
                        >
                            {loading ? "Saving..." : "Save Job"}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 border rounded-lg hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// Application Modal Component
const ApplicationModal = ({ application, onClose, onUpdateStatus, onScheduleInterview }) => {
    const [status, setStatus] = useState(application.status);
    const [reason, setReason] = useState("");

    const handleStatusUpdate = (newStatus) => {
        if (newStatus === 'rejected' || newStatus === 'selected') {
            onUpdateStatus(application._id, newStatus, reason);
        } else {
            onUpdateStatus(application._id, newStatus);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Manage Application</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <p className="font-medium">Student: {application.studentId?.studentInfo?.name || application.studentId?.googleInfo?.email}</p>
                        <p className="text-gray-600">Job: {application.jobId?.title}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg"
                        >
                            <option value="pending">Pending</option>
                            <option value="under_review">Under Review</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="interview_scheduled">Interview Scheduled</option>
                            <option value="selected">Selected</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>

                    {(status === 'rejected' || status === 'selected') && (
                        <div>
                            <label className="block text-sm font-medium mb-2">Reason/Feedback</label>
                            <textarea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                rows="3"
                                className="w-full px-3 py-2 border rounded-lg"
                                placeholder="Enter reason or feedback"
                            />
                        </div>
                    )}

                    <div className="flex gap-4">
                        <button
                            onClick={() => handleStatusUpdate(status)}
                            className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600"
                        >
                            Update Status
                        </button>
                        {status === 'shortlisted' && (
                            <button
                                onClick={onScheduleInterview}
                                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                            >
                                Schedule Interview
                            </button>
                        )}
                        <button
                            onClick={onClose}
                            className="px-6 py-2 border rounded-lg hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Schedule Interview Modal
const ScheduleInterviewModal = ({ application, onClose, onSchedule }) => {
    const [formData, setFormData] = useState({
        studentId: application?.studentId?._id || "",
        jobId: application?.jobId?._id || "",
        applicationId: application?._id || "",
        interviewType: "Technical",
        scheduledDate: "",
        scheduledTime: "",
        venue: "",
        isVirtual: false,
        meetingLink: "",
        instructions: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSchedule(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Schedule Interview</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Interview Type *</label>
                        <select
                            value={formData.interviewType}
                            onChange={(e) => setFormData({ ...formData, interviewType: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg"
                            required
                        >
                            <option value="Technical">Technical</option>
                            <option value="HR">HR</option>
                            <option value="Managerial">Managerial</option>
                            <option value="Final">Final</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Date *</label>
                            <input
                                type="date"
                                value={formData.scheduledDate}
                                onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                                className="w-full px-3 py-2 border rounded-lg"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Time *</label>
                            <input
                                type="text"
                                value={formData.scheduledTime}
                                onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                                placeholder="10:00 AM - 11:00 AM"
                                className="w-full px-3 py-2 border rounded-lg"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Venue/Meeting Link *</label>
                        <input
                            type="text"
                            value={formData.venue}
                            onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                            placeholder="Physical address or meeting link"
                            className="w-full px-3 py-2 border rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={formData.isVirtual}
                                onChange={(e) => setFormData({ ...formData, isVirtual: e.target.checked })}
                            />
                            <span className="text-sm font-medium">Virtual Interview</span>
                        </label>
                    </div>

                    {formData.isVirtual && (
                        <div>
                            <label className="block text-sm font-medium mb-1">Meeting Link</label>
                            <input
                                type="url"
                                value={formData.meetingLink}
                                onChange={(e) => setFormData({ ...formData, meetingLink: e.target.value })}
                                placeholder="https://meet.google.com/..."
                                className="w-full px-3 py-2 border rounded-lg"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium mb-1">Instructions</label>
                        <textarea
                            value={formData.instructions}
                            onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                            rows="3"
                            className="w-full px-3 py-2 border rounded-lg"
                            placeholder="Additional instructions for the candidate"
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600"
                        >
                            Schedule Interview
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 border rounded-lg hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CompanyDashboard;

