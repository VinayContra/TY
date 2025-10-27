import { useState } from "react";
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/solid";

export default function SupportForm({ setSupportForm, supportForm, handleSupportCancel, handleSupportSubmit }) {

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-3xl relative">

                <button onClick={handleSupportCancel} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl">✖</button>

                <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">💬 Contact Support</h2>

                <form onSubmit={handleSupportSubmit} className="grid grid-cols-1 gap-4 text-gray-700">

                    <input type="text" placeholder="Full Name" value={supportForm.name} onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400" />

                    <input type="email" placeholder="Email Address" value={supportForm.email} onChange={(e) => setSupportForm({ ...supportForm, email: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400" />

                    <input type="tel" placeholder="Phone Number" value={supportForm.phone} onChange={(e) => setSupportForm({ ...supportForm, phone: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400" />

                    <input type="text" placeholder="Subject" value={supportForm.subject} onChange={(e) => setSupportForm({ ...supportForm, subject: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400" />

                    <textarea placeholder="Describe your issue or query..." rows="4" value={supportForm.description} onChange={(e) => setSupportForm({ ...supportForm, description: e.target.value })} required className="p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"></textarea>

                    <div className="flex justify-end gap-4 mt-4">
                        <button type="button" onClick={handleSupportCancel} className="px-6 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow hover:scale-105 transition">Submit Query</button>

                    </div>
                </form>
            </div>
        </div>
    );
}
