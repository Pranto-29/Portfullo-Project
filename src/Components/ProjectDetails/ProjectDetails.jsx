
import React from "react";
import { useParams, Link } from "react-router";

const projects = [
  {
    id: 1,
    name: "Blood Donation Project",
    image: "src/assets/download (1).jpeg",
    description: "A MERN stack blood donation platform.",
    live: "https://tiny-liger-c4547f.netlify.app",
    clientCode: "https://github.com/Pranto-29/blood-Project",
    serverLink: "https://github.com/Pranto-29/Donation-ServerSite",
  },
  {
    id: 2,
    name: "3D Models Hub",
    image: "src/assets/images.jpeg",
    description: "A platform for managing 3D models.",
    live: "#",
    clientCode: "#",
    serverLink: "#",
  },
  {
    id: 3,
    name: "Hero Portfolio",
    image: "src/assets/download (2).jpeg",
    description: "Personal portfolio using React & Tailwind.",
    live: "#",
    clientCode: "#",
    serverLink: "#",
  },
];

const ProjectDetails = () => {
  const { id } = useParams();

  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <h2 className="text-center mt-20 text-xl font-bold">
        Project Not Found
      </h2>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-20 px-4">
      <img
        src={project.image}
        className="w-full h-80 object-cover rounded-xl shadow-lg"
      />

      <h1 className="text-3xl font-bold mt-6 text-[#632EE3]">
        {project.name}
      </h1>

      <p className="text-gray-600 mt-3">
        {project.description}
      </p>

      {/* Links Section */}
      <div className="mt-8 space-y-4">
        <a
          href={project.live}
          target="_blank"
          className="block bg-green-500 text-white px-4 py-3 rounded-lg"
        >
          🚀 Live Project
        </a>

        <a
          href={project.clientCode}
          target="_blank"
          className="block bg-gray-800 text-white px-4 py-3 rounded-lg"
        >
          💻 Client Code
        </a>

        <a
          href={project.serverLink}
          target="_blank"
          className="block bg-gray-900 text-white px-4 py-3 rounded-lg"
        >
          🛠 Server Code
        </a>
      </div>

      <Link
        to="/"
        className="inline-block mt-8 text-[#632EE3] font-semibold"
      >
        ← Back
      </Link>
    </div>
  );
};

export default ProjectDetails