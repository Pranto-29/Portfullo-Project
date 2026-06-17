import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


const Hero = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4">

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
         <h1 className="text-4xl md:text-6xl font-bold leading-tight">
   Hi, I'm{" "}
  <span className="text-[#632EE3] inline-block animate-pulse">
    Pranta Malakar
  </span> 👋
</h1>
  <h2 className="typing-role text-xl md:text-2xl font-medium text-gray-600 mt-3">
  Frontend Developer <span className="text-pink-400">(React & Tailwind)</span>
</h2>

          <p className="text-gray-500 mt-5 leading-relaxed">
            I build modern, responsive and user-friendly web applications.
            I love creating clean UI and turning ideas into real projects.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6 flex-wrap">

            <a
              href="src/assets/Cv.pdf"
              className="px-6 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 transition"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="px-6 py-3 rounded-full border border-[#632EE3] text-[#632EE3] hover:bg-[#632EE3] hover:text-white transition"
            >
              View Projects
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-6 text-2xl">
            <a href="https://github.com/" target="_blank">
              <FaGithub className="hover:text-[#632EE3] transition" />
            </a>

            <a href="https://linkedin.com/" target="_blank">
              <FaLinkedin className="hover:text-[#632EE3] transition" />
            </a>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center">
          <img
            src="src/assets/photo.jpeg"
            alt="profile"
            className="w-72 md:w-96 rounded-2xl shadow-xl"
          />
        </div>

      </div>
    </div>
  );
};

export default Hero;