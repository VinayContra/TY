import { useEffect, useState } from "react";
import { PlusIcon, TrashIcon } from "@heroicons/react/24/solid";
import axios from "axios";

export default function CertificatesSection({ setActiveSection, certificates, setCertificates }) {
    const [certFilterTerm, setCertFilterTerm] = useState("");

    useEffect(() => {
        const fetchCertificates = async () => {
            const backendURL = import.meta.env.VITE_BACKEND_URL;
            try {
                const res = await axios.get(`${backendURL}/api/files/certificate/all`, {
                    withCredentials: true,
                });
                const certs = res.data.certificates.map((cert, index) => ({
                    id: cert._id || index + 1,
                    title: cert.certificateName,
                    phase: "Uploaded",
                    skill: "N/A",
                    date: new Date(cert.uploadedAt).toISOString().split("T")[0],
                    filePath: `${backendURL}${cert.filePath}`,
                }));
                setCertificates(certs);
            } catch (error) {
                console.error("Error fetching certificates:", error);
            }
        };

        fetchCertificates();
    }, []);

    // ✅ Handle file upload
    const handleCertificateUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        const backendURL = import.meta.env.VITE_BACKEND_URL;

        try {
            const uploadRes = await axios.post(`${backendURL}/api/files/upload`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
            });

            const { filePath } = uploadRes.data;

            const certData = {
                certificateName: file.name.split(".")[0],
                filePath,
            };

            await axios.post(`${backendURL}/api/files/certificate/add`, certData, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });

            alert("Certificate uploaded and saved successfully!");
            window.location.reload();
        } catch (error) {
            console.error("File upload or save error:", error);
            alert("Something went wrong during upload or save!");
        }
    };

    // ✅ Handle delete certificate
    const handleDeleteCertificate = async (certId) => {
        const confirmed = window.confirm("Are you sure you want to delete this certificate?");
        if (!confirmed) return;

        const backendURL = import.meta.env.VITE_BACKEND_URL;

        try {
            await axios.delete(`${backendURL}/api/files/certificate/${certId}`, {
                withCredentials: true,
            });

            setCertificates((prev) => prev.filter((cert) => cert.id !== certId));
            alert("Certificate deleted successfully!");
        } catch (error) {
            console.error("Error deleting certificate:", error);
            alert("Failed to delete certificate!");
        }
    };

    const filteredCerts = certificates.filter((cert) =>
        cert.title.toLowerCase().includes(certFilterTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Header */}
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

            {/* Upload + Search */}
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

            {/* Certificate Grid */}
            {certificates.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCerts.length > 0 ? (
                        filteredCerts.map((cert) => (
                            <div
                                key={cert.id}
                                className="relative bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition"
                            >
                                {/* Professional delete button */}
                                <button
                                    onClick={() => handleDeleteCertificate(cert.id)}
                                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
                                    title="Delete certificate"
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>

                                <div className="space-y-1">
                                    <h4 className="font-semibold text-lg text-purple-700">{cert.title}</h4>
                                    <p className="text-sm text-gray-500">Phase: {cert.phase}</p>
                                    <p className="text-sm text-gray-500">Skill: {cert.skill}</p>
                                    <p className="text-sm text-gray-500">Date: {cert.date}</p>
                                </div>

                                {/* Open Button */}
                                {cert.filePath && (
                                    <a
                                        href={cert.filePath}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 block text-center w-full py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition"
                                    >
                                        Download
                                    </a>
                                )}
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
    );
}
