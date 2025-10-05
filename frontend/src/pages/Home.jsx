<<<<<<< HEAD
import React from 'react'

const Home = () => {
    return (
        <div>Home</div>
    )
}

export default Home
=======
import React from "react";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-extrabold text-indigo-700">Placement Roadmap</h1>
        <div className="space-x-4">
          <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-50 transition">
            Log In
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20">
        <div className="max-w-xl">
          <h2 className="text-5xl font-extrabold leading-tight mb-6">
            Your <span className="text-indigo-600">Complete Roadmap</span> to
            Career Success 🚀
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Don’t waste semesters figuring things out. Our platform guides you
            semester-by-semester with curated courses, internships, resume builder, and
            direct placement support.
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-lg hover:scale-105 transform transition text-lg">
            Start Your Journey
          </button>
        </div>
        <div className="mt-10 md:mt-0 md:ml-12">
          <img
            src="https://cdn.dribbble.com/users/926537/screenshots/4502924/media/1c0167997df4c084f7c82a0cae7da2f1.png"
            alt="Students roadmap"
            className="rounded-xl shadow-2xl w-[500px]"
          />
        </div>
      </section>

      {/* About Project */}
      <section className="px-8 md:px-16 py-16 bg-white text-center">
        <h3 className="text-3xl font-bold mb-6 text-gray-900">What is Placement Roadmap?</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          It’s an all-in-one platform built to prepare students for placements from their
          very first semester. Get a personalized roadmap, best handpicked courses,
          mentorship through internships, and direct connections with hiring companies.
        </p>
      </section>

      {/* Features Grid */}
      <section className="px-8 md:px-16 py-16 bg-gradient-to-r from-indigo-100 to-purple-100">
        <h3 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              className="w-16 mb-4"
              alt="Roadmap"
            />
            <h4 className="text-xl font-semibold mb-2">Structured Roadmap</h4>
            <p className="text-gray-600">
              Step-by-step semester-wise courses tailored to your branch and career goals.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
              className="w-16 mb-4"
              alt="Internship"
            />
            <h4 className="text-xl font-semibold mb-2">Internship Hub</h4>
            <p className="text-gray-600">
              Gain hands-on experience through real-world tasks & mentorship support.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135810.png"
              className="w-16 mb-4"
              alt="Placement"
            />
            <h4 className="text-xl font-semibold mb-2">Direct Placements</h4>
            <p className="text-gray-600">
              Auto-generate ATS compliant resume & connect with hiring companies.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-8 md:px-16 py-20 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">How It Works?</h3>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
              alt="Step 1"
              className="w-16 mx-auto mb-3"
            />
            <h4 className="font-semibold">Sign Up</h4>
            <p className="text-gray-600 text-sm">Create your free account in minutes.</p>
          </div>
          <div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135700.png"
              alt="Step 2"
              className="w-16 mx-auto mb-3"
            />
            <h4 className="font-semibold">Onboarding</h4>
            <p className="text-gray-600 text-sm">Fill your details & get personalized roadmap.</p>
          </div>
          <div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135815.png"
              alt="Step 3"
              className="w-16 mx-auto mb-3"
            />
            <h4 className="font-semibold">Learn & Intern</h4>
            <p className="text-gray-600 text-sm">Complete courses & internships with mentors.</p>
          </div>
          <div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135737.png"
              alt="Step 4"
              className="w-16 mx-auto mb-3"
            />
            <h4 className="font-semibold">Get Placed</h4>
            <p className="text-gray-600 text-sm">Resume forwarded directly to hiring companies.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 md:px-16 py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-center text-white">
        <h3 className="text-3xl font-extrabold mb-6">Start Your Placement Journey Today</h3>
        <p className="mb-6 text-lg">
          Join thousands of students already preparing for their dream jobs with
          Placement Roadmap.
        </p>
        <button className="px-8 py-3 bg-white text-indigo-700 font-bold rounded-lg shadow hover:scale-105 transform transition">
          Sign Up Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        © {new Date().getFullYear()} Placement Roadmap · All Rights Reserved
      </footer>
    </div>
  );
}
>>>>>>> 4eefae8bc87d77e700e6dce208bcf89731626402
