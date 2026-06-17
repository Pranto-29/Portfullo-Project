// import React from "react";
// import { Link } from "react-router";

// const Projects = () => {
//   const projects = [
//     {
//       id: 1,
//       name: "Blood Donation Project",
//       image: "src/assets/download (1).jpeg",
//       description: "A responsive eCommerce website for selling flowers online.",
//       Live: "tiny-liger-c4547f.netlify.app",
//      ClientCode:"https://github.com/Pranto-29/blood-Project.git",
//      ServerLink: "https://github.com/Pranto-29/Donation-ServerSite.git",
      
//     },
//     {
//       id: 2,
//       name: "3D-Models Hub",
//       image: "src/assets/images.jpeg",
//       description: "A web app for booking and managing car rentals easily.",
//       ServerLink : "https://github.com/Pranto-29/Sever-Site-Coding.git",
//       ClientCode : "https://github.com/Pranto-29/Assiment-10.git",
//       Live : "https://harmonious-valkyrie-4bb7fd.netlify.app/",
//     },
//     {
//       id: 3,
//       name: "Hero Apps",
//       image: "src/assets/download (2).jpeg",
//       description: "My personal portfolio built with React and Tailwind CSS.",
//       ClientCode : "https://github.com/Pranto-29/Assiment-8.gitt",
//       Live : "https://dashing-gaufre-aef5bc.netlify.app/",
//     },
//      {
//       id: 4,
//       name: "Cs-Ticket",
//       image: "src/assets/images.jpeg",
//       description: "My personal portfolio built with React and Tailwind CSS.",
//      ClientCode : "https://github.com/programming-hero-web-course-4/b12a7-customer-support-zone-Pranto-29",
//       Live : "https://assiment-07.netlify.app/",
//     },
//      {
//       id: 5,
//       name: "GreenNest",
//       image: "src/assets/green.jpeg",
//       description: "My personal portfolio built with React and Tailwind CSS.",
//        Link: "https://inquisitive-begonia-f363f0.netlify.app/",
//       ClientCode: "https://github.com/Pranto-29/GreenNext-Project.git",
//     },
//      {
//       id: 6,
//       name: "Cs-Ticket",
//       image: "src/assets/download (2).jpeg",
//       description: "My personal portfolio built with React and Tailwind CSS.",
//     },
//   ];

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-16">
//       {/* Title */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-5xl font-bold">
//           My <span className="text-[#632EE3]">Projects</span>
//         </h2>
//         <p className="text-gray-500 mt-3">
//           Some of my best works
//         </p>
//       </div>

//       {/* Project Grid */}
//       <div className="grid md:grid-cols-3 gap-8">
//         {projects.map((project) => (
//           <div
//             key={project.id}
//             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
//           >
//             {/* Image */}
//             <img
//               src={project.image}
//               alt={project.name}
//               className="w-full h-48 object-cover"
//             />

//             {/* Content */}
//             <div className="p-5">
//               <h3 className="text-xl font-bold text-[#632EE3] mb-2">
//                 {project.name}
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 {project.description}
//               </p>

//                 <p className="text-gray-600 text-sm mb-4">
//                 {project.Live}
//               </p>

                
//                 <p className="text-gray-600 text-sm mb-4">
//                 {project.ClientCode}
//               </p>
//                 <p className="text-gray-600 text-sm mb-4">
//                 {project.ServerLink}
//               </p>


//               {/* Button */}
//               <Link
//                 to={`/project/${project.id}`}
//                 className="inline-block px-4 py-2 rounded-lg text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 transition"
//               >
//                 View Details
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Projects;


import React from "react";
import { Link } from "react-router";

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: "Blood Donation Project",
      image: "src/assets/download (1).jpeg",
      description: "A responsive eCommerce website for selling flowers online.",
      Live: "https://tiny-liger-c4547f.netlify.app",
      ClientCode: "https://github.com/Pranto-29/blood-Project.git",
      ServerLink: "https://github.com/Pranto-29/Donation-ServerSite.git",
    },
    {
      id: 2,
      name: "3D-Models Hub",
      image: "src/assets/images.jpeg",
      description: "A web app for booking and managing car rentals easily.",
      Live: "https://harmonious-valkyrie-4bb7fd.netlify.app/",
      ClientCode: "https://github.com/Pranto-29/Assiment-10.git",
      ServerLink: "https://github.com/Pranto-29/Sever-Site-Coding.git",
    },
    {
      id: 3,
      name: "Hero Apps",
      image: "src/assets/download (2).jpeg",
      description: "My personal portfolio built with React and Tailwind CSS.",
      Live: "https://dashing-gaufre-aef5bc.netlify.app/",
      ClientCode: "https://github.com/Pranto-29/Assiment-8.gitt",
    },
    {
      id: 4,
      name: "Cs-Ticket",
      image: "src/assets/images.jpeg",
      description: "Customer support system project.",
      Live: "https://assiment-07.netlify.app/",
      ClientCode:
        "https://github.com/programming-hero-web-course-4/b12a7-customer-support-zone-Pranto-29",
    },
    {
      id: 5,
      name: "GreenNest",
      image: "src/assets/green.jpeg",
      description: "Green ecosystem project with modern UI.",
      Live: "https://inquisitive-begonia-f363f0.netlify.app/",
      ClientCode: "https://github.com/Pranto-29/GreenNext-Project.git",
    },
      {
      id: 5,
      name: "Emergancy Support",
      image: "src/assets/Govt.jpeg",
      description: "Green ecosystem project with modern UI.",
      Live: "https://pranto-29.github.io/My-Simple-Project/",
      ClientCode: "https://github.com/Pranto-29/My-Simple-Project.git",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          My <span className="text-[#632EE3]">Projects</span>
        </h2>
        <p className="text-gray-500 mt-3">
          Some of my best works
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project) => (
          <div
            key={project.id}
            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900">
                {project.name}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                {project.description}
              </p>

              {/* Links */}
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <a
                  href={project.Live}
                  target="_blank"
                  className="text-green-600 hover:underline"
                >
                  🔗 Live Project
                </a>

                <a
                  href={project.ClientCode}
                  target="_blank"
                  className="text-gray-700 hover:underline"
                >
                  💻 Client Code
                </a>

                {project.ServerLink && (
                  <a
                    href={project.ServerLink}
                    target="_blank"
                    className="text-gray-700 hover:underline"
                  >
                    🛠 Server Code
                  </a>
                )}
              </div>

              {/* Button */}
              <Link
                to={`/project/${project.id}`}
                className="mt-5 inline-block w-full text-center px-4 py-2 rounded-lg text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Projects;