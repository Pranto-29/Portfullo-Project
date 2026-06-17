import React from "react";

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "Secondary School Certificate (SSC)",
      institute: "Nabin Chrndra Govt Model High School",
      year: "2021 - 2021",
      result: "GPA: 4.93",
      Borad: "Bangladesh Techical Education Borad,Dhaka"
    },
  {
  id: 2,
  degree: "Diploma In Computer Engineering",
  institute: "Sylhet Polytechnic Institute",
  year: "2022 - 2026",
  learning: "7th Semester",
  result: "Panding"
},
    {
      id: 3,
      degree: "Web Development Course",
      institute: "Programming Hero",
      year: "2025 - Present",
      result: "Learning MERN Stack",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          My <span className="text-[#632EE3]">Education</span>
        </h2>
        <p className="text-gray-500 mt-3">
          My academic background & learning journey
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {educationData.map((edu) => (
          <div
            key={edu.id}
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300"
          >
            <h3 className="text-xl font-bold text-[#632EE3] mb-2">
              {edu.degree}
            </h3>

            <p className="text-gray-700 font-medium">
              {edu.institute}
            </p>

            <p className="text-gray-500 mt-1">{edu.year}</p>

            <p className="mt-3 font-semibold text-gray-800">
              {edu.result}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;