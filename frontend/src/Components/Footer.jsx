import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 px-10 md:px-20">
            {/* Top Section: Links */}
            <div className="grid md:grid-cols-4 gap-10 mb-12">
                {/* About */}
                <div>
                    <h4 className="text-white font-semibold text-lg mb-4">About</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition">Our Mission</a></li>
                        <li><a href="#" className="hover:text-white transition">What We Offer</a></li>
                        <li><a href="#" className="hover:text-white transition">Team & Leadership</a></li>
                        <li><a href="#" className="hover:text-white transition">Careers</a></li>
                    </ul>
                </div>

                {/* Features */}
                <div>
                    <h4 className="text-white font-semibold text-lg mb-4">Features</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition">Personalized Roadmaps</a></li>
                        <li><a href="#" className="hover:text-white transition">Internship Hub</a></li>
                        <li><a href="#" className="hover:text-white transition">Placement Support</a></li>
                        <li><a href="#" className="hover:text-white transition">College Connect</a></li>
                    </ul>
                </div>

                {/* Community */}
                <div>
                    <h4 className="text-white font-semibold text-lg mb-4">Community</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition">Students</a></li>
                        <li><a href="#" className="hover:text-white transition">Partners</a></li>
                        <li><a href="#" className="hover:text-white transition">Campus Leaders</a></li>
                        <li><a href="#" className="hover:text-white transition">Blog & Updates</a></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h4 className="text-white font-semibold text-lg mb-4">Support</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                        <li><a href="#" className="hover:text-white transition">Contact Support</a></li>
                        <li><a href="#" className="hover:text-white transition">FAQs</a></li>
                        <li><a href="#" className="hover:text-white transition">Accessibility</a></li>
                    </ul>
                </div>
            </div>

            <hr className="border-gray-700 mb-6" />

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Legal Links */}
                <div className="flex flex-wrap gap-4 text-sm justify-center md:justify-start">
                    <a href="#" className="hover:text-white transition">Terms</a>
                    <a href="#" className="hover:text-white transition">Privacy</a>
                    <a href="#" className="hover:text-white transition">Cookie Preferences</a>
                    <a href="#" className="hover:text-white transition">Contact</a>
                </div>

                {/* Social Icons */}
                <div className="flex gap-4 text-lg">
                    <a href="#" aria-label="Facebook" className="hover:text-white transition"><FaFacebook /></a>
                    <a href="#" aria-label="LinkedIn" className="hover:text-white transition"><FaLinkedin /></a>
                    <a href="#" aria-label="Twitter" className="hover:text-white transition"><FaTwitter /></a>
                    <a href="#" aria-label="YouTube" className="hover:text-white transition"><FaYoutube /></a>
                    <a href="#" aria-label="Instagram" className="hover:text-white transition"><FaInstagram /></a>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-6 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} Placement Roadmap · All Rights Reserved
            </div>
        </footer>
    );
}
