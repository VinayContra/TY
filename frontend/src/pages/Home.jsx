import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (i) => setOpenFAQ(openFAQ === i ? null : i);
  const navigate = useNavigate();

  const faqs = [
    {
      q: "Why this platform?",
      a: "Many students waste 2–3 semesters figuring out what to do and where to learn. Our platform removes that confusion by giving a ready roadmap.",
    },
    {
      q: "How does the roadmap work?",
      a: "You get a semester-by-semester personalized plan with curated courses, internships, and milestones. It adapts based on your current year.",
    },
    {
      q: "What makes it different?",
      a: "We don’t overload you with 100s of options. Instead, you get the best, sorted, limited courses — a clear and simple path.",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-violet-50 via-purple-50 to-white text-gray-900 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-5 shadow bg-white/80 backdrop-blur sticky top-0 z-50">
        <h1 className="text-2xl font-extrabold text-purple-700 tracking-wide">
          Placement Roadmap
        </h1>
        <div className="space-x-4">
          <button className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition font-medium" onClick={() => navigate("/login")}>
            Log In
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition font-medium" onClick={() => navigate("/login")} >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-24 overflow-hidden">
        <div className="max-w-xl z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-800">
            Don’t Waste Semesters, <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Start Right From Day One 🚀
            </span>
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            A platform that handholds students from their 1st semester till final
            placement — with personalized roadmaps, curated courses, real
            internships, and resume + placement support.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg shadow-lg hover:scale-110 transform transition text-lg">
            Start Your Journey
          </button>
        </div>
        <div className="relative mt-10 md:mt-0 md:ml-16">
          <img
            src="https://99designs-blog.imgix.net/blog/wp-content/uploads/2019/10/Best_education_website_design_jpg_fr5CCeYR-1.jpg?auto=format&q=60&w=1280&h=720&fit=crop&crop=faces"
            alt="Placement Roadmap"
            className="rounded-xl shadow-2xl w-[500px]"
          />

          <div className="absolute -top-16 -left-16 w-60 h-60 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute -bottom-16 -right-16 w-60 h-60 bg-gradient-to-r from-pink-200 to-yellow-200 rounded-full blur-3xl opacity-70 animate-pulse"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-10 md:px-20 py-20 bg-white text-center">
        <h3 className="text-3xl font-bold mb-6 text-gray-900">
          Why Placement Roadmap?
        </h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Every year, lakhs of students start their engineering journey, but most
          spend 1–2 years figuring out what to do. This leads to wasted time,
          confusion, and missed opportunities. <br /> <br />
          Our mission is simple: **give you a crystal-clear, step-by-step plan**,
          semester by semester, without the need to search endlessly for what to
          learn or where to learn from.
        </p>
      </section>

      {/* Features */}
      <section className="px-10 md:px-20 py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <h3 className="text-3xl font-bold text-center mb-12">What You Get</h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Personalized Roadmap",
              desc: "8 phases for 1st year students, fewer for higher years — adjusted to your journey.",
              img: "https://cdn-icons-png.flaticon.com/512/4472/4472515.png",
            },
            {
              title: "Internship Hub",
              desc: "Gain experience through guided internships directly from our platform.",
              img: "https://cdn-icons-png.flaticon.com/512/3135/3135789.png",
            },
            {
              title: "Placement Support",
              desc: "Resume generation, ATS compliance, and resume forwarding to companies.",
              img: "https://cdn-icons-png.flaticon.com/512/3135/3135810.png",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-xl shadow-xl bg-white hover:scale-105 transition"
            >
              <img src={f.img} className="w-16 mb-4" alt={f.title} />
              <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-10 md:px-20 py-20 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h3>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-5 rounded-lg shadow-md bg-gradient-to-r from-purple-50 to-pink-50 cursor-pointer hover:shadow-lg transition"
              onClick={() => toggleFAQ(i)}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-gray-800">{faq.q}</h4>
                <span>{openFAQ === i ? "−" : "+"}</span>
              </div>
              {openFAQ === i && (
                <p className="mt-3 text-gray-600">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-10 md:px-20 py-20 bg-gradient-to-r from-pink-500 to-purple-600 text-center text-white">
        <h3 className="text-3xl font-extrabold mb-6">Let’s Begin Together</h3>
        <p className="mb-6 text-lg">
          This is just the start — together we’ll build a platform that becomes
          every student’s go-to guide for placements.
        </p>
        <button className="px-8 py-3 bg-white text-purple-700 font-bold rounded-lg shadow hover:scale-110 transition">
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
