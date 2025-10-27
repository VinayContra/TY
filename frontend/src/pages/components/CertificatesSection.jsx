import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/solid";

export default function CertificatesSection({ setActiveSection, certificates, setCertificates }) {
    // Certificates Functions
    const [certFilterTerm, setCertFilterTerm] = useState("");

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

    return (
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
    );
}
