// import React from "react";

// const Skills = () => {
//   const frontendSkills = [
//     { name: "HTML", level: "90%" },
//     { name: "CSS", level: "85%" },
//     { name: "Tailwind CSS", level: "90%" },
//     { name: "JavaScript", level: "80%" },
//     { name: "React", level: "75%" },
//   ];

//   const tools = [
//     { name: "Git", level: "80%" },
//     { name: "GitHub", level: "85%" },
//     { name: "VS Code", level: "95%" },
//     { name: "Figma", level: "70%" },
//   ];

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-16">
//       {/* Title */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-5xl font-bold">
//           My <span className="text-[#632EE3]">Skills</span>
//         </h2>
//         <p className="text-gray-500 mt-3">
//           Technologies I work with
//         </p>
//       </div>

//       {/* Skills Grid */}
//       <div className="grid md:grid-cols-2 gap-10">
        
//         {/* Frontend */}
//         <div className="bg-white shadow-md rounded-xl p-6">
//           <h3 className="text-xl font-bold mb-6 text-[#632EE3]">
//             Frontend Development
//           </h3>

//           {frontendSkills.map((skill, index) => (
//             <div key={index} className="mb-5">
//               <div className="flex justify-between mb-1">
//                 <span className="font-medium">{skill.name}</span>
//                 <span className="text-sm text-gray-500">{skill.level}</span>
//               </div>

//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div
//                   className="h-2 rounded-full bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
//                   style={{ width: skill.level }}
//                 ></div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Tools */}
//         <div className="bg-white shadow-md rounded-xl p-6">
//           <h3 className="text-xl font-bold mb-6 text-[#632EE3]">
//             Tools & Others
//           </h3>

//           {tools.map((skill, index) => (
//             <div key={index} className="mb-5">
//               <div className="flex justify-between mb-1">
//                 <span className="font-medium">{skill.name}</span>
//                 <span className="text-sm text-gray-500">{skill.level}</span>
//               </div>

//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div
//                   className="h-2 rounded-full bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
//                   style={{ width: skill.level }}
//                 ></div>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Skills; 

import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress, SiFigma, SiFirebase } from "react-icons/si";

const Skills = () => {
  const frontendSkills = [
    { name: "HTML", level: "90%", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS", level: "85%", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "Tailwind CSS", level: "90%", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "JavaScript", level: "80%", icon: <FaJs className="text-yellow-400" /> },
    { name: "React", level: "75%", icon: <FaReact className="text-cyan-400" /> },
  ];

  const backendSkills = [
    { name: "Node.js", level: "70%", icon: <FaNodeJs className="text-green-600" /> },
    { name: "Express.js", level: "65%", icon: <SiExpress className="text-amber-600" /> },
    { name: "MongoDB", level: "70%", icon: <SiMongodb className="text-green-500" /> },
    { name: "FireBase", level: "70%", icon: <SiFirebase  className="text-red-500" />  },
  ];

  const tools = [
    { name: "Git", level: "80%", icon: <FaGitAlt className="text-red-500" /> },
    { name: "GitHub", level: "85%", icon: <FaGithub className="text-black" /> },
    { name: "VS Code", level: "95%", icon: "💻" },
    { name: "Figma", level: "70%", icon: <SiFigma className="text-pink-500" /> },
  ];

  const SkillCard = ({ title, data }) => (
    <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold mb-6 text-[#632EE3]">{title}</h3>

      {data.map((skill, index) => (
        <div key={index} className="mb-5">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">{skill.icon}</span>
              <span className="font-medium">{skill.name}</span>
            </div>
            <span className="text-sm text-gray-500">{skill.level}</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-[#632EE3] to-[#9F62F2] transition-all duration-700"
              style={{ width: skill.level }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="py-16 px-4">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          My <span className="text-[#632EE3]">Skills</span>
        </h2>
        <p className="text-gray-500 mt-2">
          Technologies I use to build modern web applications
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">

        <SkillCard title="Frontend" data={frontendSkills} />
        <SkillCard title="Backend" data={backendSkills} />
        <SkillCard title="Tools" data={tools} />

      </div>
    </div>
  );
};

export default Skills;