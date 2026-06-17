import React from "react";
import { FaEnvelope, FaPhone, FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Contact <span className="text-[#632EE3]">Me</span>
        </h2>
        <p className="text-gray-500 mt-3">
          Feel free to reach out anytime
        </p>
      </div>

      {/* Contact Box */}
      <div className="grid md:grid-cols-2 gap-10">
        
        {/* Left Info */}
        <div className="space-y-6">
          
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md">
            <FaEnvelope className="text-[#632EE3] text-2xl" />
            <div>
              <h4 className="font-bold">Email</h4>
              <p className="text-gray-600">23pranto729@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md">
            <FaPhone className="text-[#632EE3] text-2xl" />
            <div>
              <h4 className="font-bold">Phone</h4>
              <p className="text-gray-600">+8801320932903</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md">
            <FaWhatsapp className="text-[#632EE3] text-2xl" />
   
<a
  href="https://wa.me/qr/F3UKHVLDRVWBA1"
  target="_blank"
  rel="noreferrer"
  className="text-green-600 font-semibold hover:underline"
>
  Add me on WhatsApp
</a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-6">
            <a
              href="https://github.com/Pranto-29"
              target="_blank"
              className="p-3 bg-white rounded-full shadow-md hover:scale-110 transition"
            >
              <FaGithub className="text-xl" />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              className="p-3 bg-white rounded-full shadow-md hover:scale-110 transition"
            >
              <FaLinkedin className="text-xl text-[#0A66C2]" />
            </a>
          </div>
        </div>

        {/* Right Side (Simple Message Box UI) */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 text-[#632EE3]">
            Send Message
          </h3>

          <form className="space-y-4">
            
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg outline-none focus:border-[#632EE3]"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg outline-none focus:border-[#632EE3]"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg outline-none focus:border-[#632EE3]"
            ></textarea>

            <button
              type="button"
              className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 transition"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;