// import ContainerLayout from "../../Layout/ContainerLayout";
// import { NavLink, useNavigate } from "react-router";
// import { FaGithub } from "react-icons/fa";
// import logo from "../../assets/logo.png";
// import { RiMenuFoldFill, RiMenuUnfoldFill } from "react-icons/ri";

// const Navbar = ({navbarOpen, setNavbarOpen}) => {

//   const navItems = [
//     { id: 0, name: "Home", path: "/" },
//     { id: 1, name: "Apps", path: "/apps" },
//     { id: 2, name: "Installation", path: "/installation" },
//   ];

//   const navigate = useNavigate();

//   const handleLogoClick = () => {
//     navigate("/");
//   };

//   const navLink = navItems.map((item) => (
//     <NavLink
//       key={item.id}
//       to={item.path}
//       className={({ isActive }) =>
//         `${isActive ? "font-semibold text-xl text-[#632EE3]" : "text-xl hover:text-[#632EE3]"}`
//       }
//     >
//       {item.name}
//     </NavLink>
//   ));

//   return (
//     <div className="bg-base-100 shadow-sm z-[100] sticky top-0">
//       <ContainerLayout>
//         <div className="navbar ">
//           <div className="navbar-start">
//             <div className="relative">
//               <span
//                 onClick={() => setNavbarOpen(!navbarOpen)}
//                 className="md:hidden"
//               >
//                 {navbarOpen ? (
//                   <RiMenuFoldFill className="font-bold" size={40}></RiMenuFoldFill>
//                 ) : (
//                   <RiMenuUnfoldFill className="font-bold" size={40}></RiMenuUnfoldFill>
//                 )}
//               </span>
//                 <ul
//                   onClick={() => setNavbarOpen(false)}
//                   tabIndex={0}
//                   className={`menu menu-sm dropdown-content rounded-b-lg z-1 mt-3 w-fit shadow absolute bg-base-100 duration-1000 md:hidden ${
//                     navbarOpen ? "" : "-ml-[1000px]"
//                   }`}
//                 >
//                   {navLink}
//                 </ul>
//             </div>

//             <div
//               onClick={handleLogoClick}
//               className="flex justify-center items-center gap-2 cursor-pointer"
//             >
//               <img
//                 src={logo}
//                 alt="logo"
//                 className="w-10 h-10 md:w-12 md:h-12 sm:hidden lg:block ml-3"
//               />
//               <span className="bg-linear-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent text-3xl font-bold lg:flex hidden md:block">
//                 HERO.APPS
//               </span>
//             </div>
//           </div>

//           <div className="navbar-center">

//             <div
//               onClick={handleLogoClick}
//               className="justify-center items-center gap-2 cursor-pointer md:hidden flex"
//             >
//               <span className="bg-linear-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent text-3xl font-bold lg:flex hidden sm:block">
//                 HERO.APPS
//               </span>
//             </div>

//             <div className=" hidden md:flex">
//               <ul className="menu menu-horizontal px-1">
//                 {navItems.map((item) => (
//                   <NavLink
//                     key={item.id}
//                     to={item.path}
//                     className={({ isActive }) =>
//                       `font-semibold text-xl ml-5 ${
//                         isActive
//                           ? "border-b-3 text-[#632EE3] pb-2 border-[#632EE3]"
//                           : " hover:text-[#632EE3]"
//                       }`
//                     }
//                   >
//                     {item.name}
//                   </NavLink>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           <div className="navbar-end">
//             <NavLink
//               to={"https://github.com/Pranto-29"}
//               target="_blank"
//               className="btn text-base md:text-xl py-4 md:py-6 font-semibold rounded-lg bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white"
//             >
//               <FaGithub></FaGithub> Contribute
//             </NavLink>
//           </div>
//         </div>
//       </ContainerLayout>
//     </div>
//   );
// };

// export default Navbar;

import { NavLink } from "react-router";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/project" },
    { name: "Contact", path: "/Contact" },
   
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              PRANTA.DEV
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.path}
                className="font-medium text-gray-700 hover:text-[#632EE3] duration-300"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/Pranto-29"
              target="_blank"
              rel="noreferrer"
              className="btn btn-circle"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-circle"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="src/assets/Cv.pdf"
              className="px-6 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:scale-105 duration-300"
            >
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden duration-300 ${
            open ? "max-h-96 pb-5" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.path}
                onClick={() => setOpen(false)}
                className="font-medium hover:text-[#632EE3]"
              >
                {item.name}
              </a>
            ))}

            <a
              href="/resume.pdf"
              className="w-fit px-5 py-2 rounded-lg text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;