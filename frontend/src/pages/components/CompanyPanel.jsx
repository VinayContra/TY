import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    BriefcaseIcon,
    CalendarIcon,
    DocumentTextIcon,
    CheckCircleIcon,
    XCircleIcon,
    ClockIcon,
    MapPinIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";

const CompanyPanel = () => {
    const [activeTab, setActiveTab] = useState("browse");
    const [jobs, setJobs] = useState([]);
    const [myApplications, setMyApplications] = useState([]);
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [showJobDetails, setShowJobDetails] = useState(false);
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [filters, setFilters] = useState({
        jobType: "",
        location: "",
        search: "",
    });

    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    useEffect(() => {
        fetchData();
    }, [activeTab, filters]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === "browse") {
                const params = new URLSearchParams();
                if (filters.jobType) params.append("jobType", filters.jobType);
                if (filters.location) params.append("location", filters.location);
                if (filters.search) params.append("search", filters.search);
                
                const res = await axios.get(`${SERVER_URL}/api/jobs/browse?${params}`, {
                    withCredentials: true,
                });
                setJobs(res.data.jobs || []);
            } else if (activeTab === "applications") {
                const res = await axios.get(`${SERVER_URL}/api/jobs/applications/my`, {
                    withCredentials: true,
                });
                setMyApplications(res.data.applications || []);
            } else if (activeTab === "schedules") {
                const res = await axios.get(`${SERVER_URL}/api/jobs/schedules/upcoming`, {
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

    const handleApply = async (formData) => {
        try {
            const applyData = new FormData();
            applyData.append('resume', formData.resume);
            if (formData.coverLetter) {
                applyData.append('coverLetter', formData.coverLetter);
            }

            await axios.post(
                `${SERVER_URL}/api/jobs/${selectedJob._id}/apply`,
                applyData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    withCredentials: true,
                }
            );

            alert("Application submitted successfully!");
            setShowApplyModal(false);
            setSelectedJob(null);
            fetchData();
        } catch (error) {
            console.error("Error applying:", error);
            const errorMessage = error.response?.data?.message || "Failed to apply";
            alert(errorMessage);
        }
    };

    const viewJobDetails = async (jobId) => {
        try {
            const res = await axios.get(`${SERVER_URL}/api/jobs/${jobId}`, {
                withCredentials: true,
            });
            setSelectedJob(res.data.job);
            setShowJobDetails(true);
        } catch (error) {
            console.error("Error fetching job details:", error);
        }
    };

    return (
        <div className="space-y-6">
            {/* Tabs */}
            <div className="flex space-x-1 border-b">
                <button
                    onClick={() => setActiveTab("browse")}
                    className={`px-6 py-3 font-medium text-sm rounded-t-lg ${
                        activeTab === "browse"
                            ? "bg-purple-500 text-white"
                            : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                    <BriefcaseIcon className="w-5 h-5 inline mr-2" />
                    Browse Jobs
                </button>
                <button
                    onClick={() => setActiveTab("applications")}
                    className={`px-6 py-3 font-medium text-sm rounded-t-lg ${
                        activeTab === "applications"
                            ? "bg-purple-500 text-white"
                            : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                    <DocumentTextIcon className="w-5 h-5 inline mr-2" />
                    My Applications ({myApplications.length})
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
                    Upcoming Interviews ({schedules.length})
                </button>
            </div>

            {/* Browse Jobs Tab */}
            {activeTab === "browse" && (
                <div>
                    {/* Filters */}
                    <div className="bg-white rounded-lg shadow p-4 mb-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Search</label>
                                <input
                                    type="text"
                                    value={filters.search}
                                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                    placeholder="Search jobs..."
                                    className="w-full px-4 py-2 border rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Job Type</label>
                                <select
                                    value={filters.jobType}
                                    onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg"
                                >
                                    <option value="">All Types</option>
                                    <option value="Full Time">Full Time</option>
                                    <option value="Part Time">Part Time</option>
                                    <option value="Internship">Internship</option>
                                    <option value="Contract">Contract</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Location</label>
                                <input
                                    type="text"
                                    value={filters.location}
                                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                                    placeholder="Filter by location"
                                    className="w-full px-4 py-2 border rounded-lg"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Jobs List */}
                    {loading ? (
                        <p>Loading...</p>
                    ) : jobs.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-8 text-center">
                            <p className="text-gray-500">No jobs available at the moment.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {jobs.map((job) => (
                                <div key={job._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                                            <p className="text-gray-600 mt-1 flex items-center gap-2">
                                                <span>{job.companyId?.companyName || 'Company'}</span>
                                                <span>•</span>
                                                <MapPinIcon className="w-4 h-4" />
                                                <span>{job.location}</span>
                                                <span>•</span>
                                                <span>{job.jobType}</span>
                                            </p>
                                            <p className="text-gray-500 text-sm mt-2 line-clamp-2">{job.description}</p>
                                            <div className="flex gap-4 mt-4 text-sm text-gray-600">
                                                <span>Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}</span>
                                                {job.salaryRange?.min && (
                                                    <span>Salary: ₹{job.salaryRange.min} - ₹{job.salaryRange.max}</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2 ml-4">
                                            <button
                                                onClick={() => viewJobDetails(job._id)}
                                                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 text-sm"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* My Applications Tab */}
            {activeTab === "applications" && (
                <div>
                    <h2 className="text-xl font-semibold mb-4">My Applications</h2>
                    
                    {loading ? (
                        <p>Loading...</p>
                    ) : myApplications.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-8 text-center">
                            <p className="text-gray-500">You haven't applied for any jobs yet.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {myApplications.map((app) => (
                                <div key={app._id} className="bg-white rounded-lg shadow p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold">{app.jobId?.title}</h3>
                                            <p className="text-gray-600 mt-1">{app.companyId?.companyName}</p>
                                            <p className="text-gray-500 text-sm mt-2">
                                                Applied: {new Date(app.appliedAt).toLocaleDateString()}
                                            </p>
                                            {app.reviewedAt && (
                                                <p className="text-gray-500 text-sm">
                                                    Reviewed: {new Date(app.reviewedAt).toLocaleDateString()}
                                                </p>
                                            )}
                                            {app.failureReason && (
                                                <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded">
                                                    <p className="text-sm text-red-800">
                                                        <strong>Reason:</strong> {app.failureReason}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <span className={`px-3 py-1 rounded text-sm font-medium ${
                                                app.status === 'selected' ? 'bg-green-100 text-green-800' :
                                                app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                app.status === 'shortlisted' ? 'bg-blue-100 text-blue-800' :
                                                app.status === 'interview_scheduled' ? 'bg-purple-100 text-purple-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                                {app.status.replace('_', ' ')}
                                            </span>
                                            {app.isFailed && (
                                                <p className="text-xs text-red-600 mt-1">Failed</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Upcoming Interviews Tab */}
            {activeTab === "schedules" && (
                <div>
                    <h2 className="text-xl font-semibold mb-4">Upcoming Interviews</h2>
                    
                    {loading ? (
                        <p>Loading...</p>
                    ) : schedules.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-8 text-center">
                            <p className="text-gray-500">No upcoming interviews scheduled.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {schedules.map((schedule) => (
                                <div key={schedule._id} className="bg-white rounded-lg shadow p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold">{schedule.companyId?.companyName}</h3>
                                            <p className="text-gray-600 mt-1">{schedule.jobId?.title}</p>
                                            <p className="text-gray-500 text-sm mt-2">
                                                <strong>Type:</strong> {schedule.interviewType} Interview
                                            </p>
                                            <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                                                <CalendarIcon className="w-4 h-4" />
                                                {new Date(schedule.scheduledDate).toLocaleDateString()} at {schedule.scheduledTime}
                                            </p>
                                            <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                                                <MapPinIcon className="w-4 h-4" />
                                                {schedule.venue}
                                            </p>
                                            {schedule.isVirtual && schedule.meetingLink && (
                                                <a
                                                    href={schedule.meetingLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:underline text-sm mt-2 inline-block"
                                                >
                                                    Join Meeting Link
                                                </a>
                                            )}
                                            {schedule.instructions && (
                                                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
                                                    <p className="text-sm text-blue-800">
                                                        <strong>Instructions:</strong> {schedule.instructions}
                                                    </p>
                                                </div>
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

            {/* Job Details Modal */}
            {showJobDetails && selectedJob && (
                <JobDetailsModal
                    job={selectedJob}
                    onClose={() => {
                        setShowJobDetails(false);
                        setSelectedJob(null);
                    }}
                    onApply={() => {
                        setShowApplyModal(true);
                        setShowJobDetails(false);
                    }}
                />
            )}

            {/* Apply Modal */}
            {showApplyModal && selectedJob && (
                <ApplyModal
                    job={selectedJob}
                    onClose={() => {
                        setShowApplyModal(false);
                        setSelectedJob(null);
                    }}
                    onApply={handleApply}
                />
            )}
        </div>
    );
};

// Job Details Modal
const JobDetailsModal = ({ job, onClose, onApply }) => {
    const SERVER_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
                        <p className="text-gray-600 mt-1">{job.companyId?.companyName}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Location</p>
                            <p className="font-medium">{job.location}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Job Type</p>
                            <p className="font-medium">{job.jobType}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Application Deadline</p>
                            <p className="font-medium">{new Date(job.applicationDeadline).toLocaleDateString()}</p>
                        </div>
                        {job.salaryRange?.min && (
                            <div>
                                <p className="text-sm text-gray-600">Salary Range</p>
                                <p className="font-medium">₹{job.salaryRange.min} - ₹{job.salaryRange.max}</p>
                            </div>
                        )}
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Description</h3>
                        <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
                    </div>

                    {job.jobDescriptionFile && (
                        <div>
                            <a
                                href={`${SERVER_URL}${job.jobDescriptionFile}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline flex items-center gap-2"
                            >
                                <DocumentTextIcon className="w-5 h-5" />
                                View Job Description PDF
                            </a>
                        </div>
                    )}

                    {job.requirements && (
                        <div>
                            <h3 className="font-semibold mb-2">Requirements</h3>
                            <div className="space-y-2">
                                {job.requirements.minSemester && (
                                    <p className="text-sm">Min Semester: {job.requirements.minSemester}</p>
                                )}
                                {job.requirements.requiredBranch?.length > 0 && (
                                    <p className="text-sm">Required Branch: {job.requirements.requiredBranch.join(", ")}</p>
                                )}
                                {job.requirements.requiredSkills?.length > 0 && (
                                    <p className="text-sm">Required Skills: {job.requirements.requiredSkills.join(", ")}</p>
                                )}
                                {job.requirements.minCGPA && (
                                    <p className="text-sm">Min CGPA: {job.requirements.minCGPA}</p>
                                )}
                            </div>
                        </div>
                    )}

                    {job.meetsCriteria !== false && (
                        <div className="flex gap-4 pt-4">
                            {job.hasApplied ? (
                                <button
                                    disabled
                                    className="flex-1 bg-gray-400 text-white py-2 rounded-lg cursor-not-allowed"
                                >
                                    Already Applied
                                </button>
                            ) : (
                                <button
                                    onClick={onApply}
                                    className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600"
                                >
                                    Apply Now
                                </button>
                            )}
                            <button
                                onClick={onClose}
                                className="px-6 py-2 border rounded-lg hover:bg-gray-50"
                            >
                                Close
                            </button>
                        </div>
                    )}

                    {job.meetsCriteria === false && (
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <p className="text-yellow-800 text-sm">
                                <strong>Note:</strong> You don't meet all the required criteria for this job.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Apply Modal
const ApplyModal = ({ job, onClose, onApply }) => {
    const [resume, setResume] = useState(null);
    const [coverLetter, setCoverLetter] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!resume) {
            alert("Please upload your resume");
            return;
        }
        onApply({ resume, coverLetter });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Apply for {job.title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Resume * (PDF/DOC/DOCX)</label>
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => setResume(e.target.files[0])}
                            className="w-full px-3 py-2 border rounded-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Cover Letter (Optional)</label>
                        <textarea
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            rows="4"
                            className="w-full px-3 py-2 border rounded-lg"
                            placeholder="Why are you interested in this position?"
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600"
                        >
                            Submit Application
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

export default CompanyPanel;

