// import React from "react";

// const About = () => {
//   return (
//     <div className="max-w-6xl mx-auto px-4">
//       {/* Title */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-5xl font-bold">
//           About <span className="text-[#632EE3]">Me</span>
//         </h2>
//         <p className="text-gray-500 mt-3">
//           Get to know more about me
//         </p>
//       </div>

//       {/* Content */}
//       <div className="grid md:grid-cols-2 gap-10 items-center">
        
//         {/* Left Side - Text */}
//         <div>
//           <h3 className="text-2xl font-semibold mb-4">
//             Frontend Developer & MERN Learner
//           </h3>

//           <p className="text-gray-600 leading-relaxed mb-4">
//             Hello! I'm <span className="font-semibold">Pranto Malakar</span>, a passionate web developer
//             who loves building modern and responsive websites using React and Tailwind CSS.
//           </p>

//           <p className="text-gray-600 leading-relaxed mb-4">
//             My programming journey started with curiosity about how websites work.
//             Now I enjoy creating clean UI, interactive components, and solving real-world problems.
//           </p>

//           <p className="text-gray-600 leading-relaxed">
//             Outside coding, I enjoy learning new technologies, watching tech videos,
//             and improving my design skills.
//           </p>

//           {/* Info Box */}
//           <div className="mt-6 grid grid-cols-2 gap-4">
//             <div className="p-4 bg-white shadow rounded-lg">
//               <h4 className="font-bold text-[#632EE3]">Name</h4>
//               <p>Pranto Malakar</p>
//             </div>

//             <div className="p-4 bg-white shadow rounded-lg">
//               <h4 className="font-bold text-[#632EE3]">Role</h4>
//               <p>Frontend Developer</p>
//             </div>

//             <div className="p-4 bg-white shadow rounded-lg">
//               <h4 className="font-bold text-[#632EE3]">Experience</h4>
//               <p>Fresher</p>
//             </div>

//             <div className="p-4 bg-white shadow rounded-lg">
//               <h4 className="font-bold text-[#632EE3]">Location</h4>
//               <p>Sylhet,Moulvibazar</p>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Image */}
//         <div className="flex justify-center">
//           <img
//             src="src/assets/download.jpeg"
//             alt="Profile"
//             className="rounded-2xl shadow-lg w-80 md:w-96"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;


import React from "react";

const About = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          About <span className="text-[#632EE3]">Me</span>
        </h2>
        <p className="text-gray-500 mt-3">
          Get to know more about me
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Text */}
        <div className="space-y-5">
          <h3 className="text-2xl font-semibold text-gray-800">
            Frontend Developer & MERN Learner
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Hello! I'm <span className="font-semibold text-gray-900">Pranto Malakar</span>, 
            a passionate web developer who loves building modern and responsive websites using React and Tailwind CSS.
          </p>

          <p className="text-gray-600 leading-relaxed">
            My programming journey started with curiosity about how websites work.
            Now I enjoy creating clean UI, interactive components, and solving real-world problems.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Outside coding, I enjoy learning new technologies, watching tech videos,
            and improving my design skills.
          </p>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4 mt-6 text-pink-400">
            {[
              { title: "Name", value: "Pranto Malakar" },
              { title: "Role", value: "Frontend Developer" },
              { title: "Experience", value: "Fresher" },
              { title: "Location", value: "Sylhet, Bangladesh" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-pink shadow-md hover:shadow-xl transition duration-300 border border-gray-100 text-3"
              >
                <h4 className="font-bold text-[#632EE3]">
                  {item.title}
                </h4>
                <p className="text-gray-700">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center relative">
          
          {/* Glow Effect */}
          <div className="absolute w-72 h-72 bg-[#632EE3] blur-3xl opacity-20 rounded-full"></div>

          <img
            src="src/assets/download.jpeg"
            alt="Profile"
            className="relative z-10 rounded-2xl shadow-2xl w-80 md:w-96 hover:scale-105 transition duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default About;