// import React from "react";

// const Experience = () => {
//   const experienceData = [
//     {
//       id: 1,
//       role: "Frontend Developer (Learning Phase)",
//       company: "Personal Projects",
//       year: "2024 - Present",
//       description:
//         "Building responsive web applications using React, Tailwind CSS and JavaScript. Working on multiple practice projects to improve UI/UX skills.",
//     },
//     {
//       id: 2,
//       role: "Web Development Student",
//       company: "Programming Hero",
//       year: "2024 - Present",
//       description:
//         "Learning MERN stack development including React, Node.js, Express and MongoDB. Completing assignments and real-world projects.",
//     },
//   ];

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-16">
//       {/* Title */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-5xl font-bold">
//           My <span className="text-[#632EE3]">Experience</span>
//         </h2>
//         <p className="text-gray-500 mt-3">
//           My learning & development journey
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="space-y-6">
//         {experienceData.map((exp) => (
//           <div
//             key={exp.id}
//             className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300"
//           >
//             <div className="flex flex-col md:flex-row md:justify-between md:items-center">
              
//               {/* Left */}
//               <div>
//                 <h3 className="text-xl font-bold text-[#632EE3]">
//                   {exp.role}
//                 </h3>
//                 <p className="text-gray-700 font-medium">
//                   {exp.company}
//                 </p>
//               </div>

//               {/* Right */}
//               <span className="text-gray-500 mt-2 md:mt-0">
//                 {exp.year}
//               </span>
//             </div>

//             <p className="text-gray-600 mt-4 leading-relaxed">
//               {exp.description}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Experience;



import React from "react";

const Experience = () => {
  const experienceData = [
    {
      id: 1,
      role: "Frontend Developer (Learning Phase)",
      company: "Personal Projects",
      year: "2024 - Present",
      description:
        "Building responsive web applications using React, Tailwind CSS and JavaScript. Working on multiple practice projects to improve UI/UX skills.",
    },
    {
      id: 2,
      role: "Web Development Student",
      company: "Programming Hero",
      year: "2024 - Present",
      description:
        "Learning MERN stack development including React, Node.js, Express and MongoDB. Completing assignments and real-world projects.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          My <span className="text-[#632EE3]">Experience</span>
        </h2>
        <p className="text-gray-500 mt-3">
          My learning & development journey
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        {experienceData.map((exp, index) => (
          <div
            key={exp.id}
            className="bg-white border border-gray-100 shadow-md rounded-xl p-6 
            hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
              
              {/* Left */}
              <div>
                <h3 className="text-xl font-bold text-[#632EE3]">
                  {exp.role}
                </h3>
                <p className="text-gray-700 font-medium">
                  {exp.company}
                </p>
              </div>

              {/* Right */}
              <span className="text-sm px-3 py-1 rounded-full bg-[#632EE3]/10 text-[#632EE3] font-medium w-fit">
                {exp.year}
              </span>
            </div>

            <p className="text-gray-600 mt-4 leading-relaxed">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;