import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";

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
      {/* Navbar */}
      <header className="w-full flex justify-center sticky top-4 z-50">
        <div className="w-[90%] max-w-7xl bg-gradient-to-r from-purple-800 via-purple-900 to-pink-800 text-white backdrop-blur rounded-2xl flex items-center justify-between px-6 py-3 shadow-lg">
          {/* Left: Logo + Brand */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <span className="font-extrabold text-xl bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent">
              Placement Roadmap
            </span>
          </div>

          {/* Right: Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-purple-800 px-4 py-2 rounded-md font-semibold hover:bg-pink-100 transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-md font-semibold hover:shadow-lg transition"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>


      {/* Hero Section */}

      <section className="relative flex flex-col md:flex-row items-center justify-center md:justify-between px-10 md:px-20 py-20 md:py-0 min-h-screen">
        {/* Left: Text */}
        <div className="max-w-xl z-10 flex flex-col justify-center">
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-800">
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
          <button className="w-auto px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg shadow-lg hover:scale-110 transform transition text-lg">
            Start Your Journey
          </button>
        </div>

        {/* Right: Image */}
        <div className="relative mt-10 md:mt-0 md:ml-16 flex-shrink-0">
          <img
            src="https://99designs-blog.imgix.net/blog/wp-content/uploads/2019/10/Best_education_website_design_jpg_fr5CCeYR-1.jpg?auto=format&q=60&w=1280&h=720&fit=crop&crop=faces"
            alt="Placement Roadmap"
            className="rounded-xl shadow-2xl w-full max-w-md md:max-w-lg"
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



      {/* CTA Section */}
      <section className="px-6 md:px-20 py-20 bg-gradient-to-r from-pink-500 to-purple-600 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-6 leading-snug">
            Let’s Begin Together
          </h3>
          <p className="mb-8 text-lg md:text-xl text-pink-100 leading-relaxed">
            This is just the start — together we’ll build a platform that becomes
            every student’s go-to guide for placements.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="px-8 py-3 bg-white text-purple-700 font-bold rounded-lg shadow-lg hover:scale-110 transition"
          >
            Sign Up Now
          </button>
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

      {/* Footer with extra top padding */}
      <div className="mt-12">
        <Footer />
      </div>

    </div>
  );
}
