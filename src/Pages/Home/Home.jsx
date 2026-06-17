// // import React, { useEffect } from "react";
// // import About from "../../Components/About/About";
// // import Education from "../../Components/Education/Education";
// // import Experience from "../../Components/Experience/Experience";
// // import Projects from "../../Components/Projects/Projects";
// // import Contact from "../../Components/Contact/Contact";


// // const Home = () => {
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, []);

// //   return (
// //     <div>

// //       Hero Section
// //       <section id="home" className="min-h-screen flex items-center">
// //         <Hero />
// //       </section>

// //       {/* About */}
// //       <section id="about" className="py-20">
// //         <About />
// //       </section>

// //       {/* Skills */}
// //       <section id="skills" className="py-20 bg-white">
// //         <Skills />
// //       </section>

// //       {/* Education */}
// //       <section id="education" className="py-20">
// //         <Education />
// //       </section>

// //       {/* Experience */}
// //       <section id="experience" className="py-20 bg-white">
// //         <Experience />
// //       </section>

// //       {/* Projects */}
// //       <section id="projects" className="py-20">
// //         <Projects />
// //       </section>

// //       {/* Contact */}
// //       <section id="contact" className="py-20 bg-white">
// //         <Contact />
// //       </section>

// //     </div>
// //   );
// // };

// // export default Home;

// import React, { useEffect } from "react";

// import Hero from "../../Components/Hero/Hero";
// import About from "../../Components/About/About";
// import Education from "../../Components/Education/Education";
// import Experience from "../../Components/Experience/Experience";
// import Projects from "../../Components/Projects/Projects";
// import Contact from "../../Components/Contact/Contact";
// import Skills from "../../Components/Skills/Skils";

// const Home = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div>

//       <section id="home">
//         <Hero />
//       </section>

//       <section id="about">
//         <About />
//       </section>

//      <setion id="skills">
//       <Skills></Skills>
//      </setion>

//       <section id="education">
//         <Education />
//       </section>

//       <section id="experience">
//         <Experience />
//       </section>

//       <section id="projects">
//         <Projects />
//       </section>


//       <section id="contact">
//         <Contact />
//       </section>

//     </div>
//   );
// };

// export default Home;

import React, { useEffect } from "react";

import Hero from "../../Components/Hero/Hero";
import About from "../../Components/About/About";

import Education from "../../Components/Education/Education";
import Experience from "../../Components/Experience/Experience";
import Projects from "../../Components/Projects/Projects";
import Contact from "../../Components/Contact/Contact";
import Skills from "../../Components/Skills/Skils";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
      <Skills></Skills>
      </section>

      <section id="education">
        <Education />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>

    </div>
  );
};

export default Home;