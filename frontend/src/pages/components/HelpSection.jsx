import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid'
import React from 'react'

const HelpSection = ({ setActiveSection, setSupportVisible }) => {
    return (
        < div className="space-y-8">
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
    )
}

export default HelpSection