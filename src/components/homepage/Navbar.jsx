// import React, { useState } from "react";
// import { Link } from "react-scroll";
// import { Link as RouterLink, useNavigate } from "react-router-dom";
// import { Menu, X } from "lucide-react";
// import navLinks from "../../mockdata/navLinks";

// function Navbar() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const navigate = useNavigate();

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
//   const closeSidebar = () => setSidebarOpen(false);

//   return (
//     <>
//       <nav className="lg:px-20 flex items-center justify-between md:px-6 p-4 bg-[#11112A] text-white fixed top-0 w-full z-50">
//         {/* Logo */}
//         <RouterLink to="/">
//           <img
//             src="/mylogo.svg"
//             className="md:w-[180px] w-[150px]"
//             alt="Company Logo"
//           />
//         </RouterLink>

//         {/* Desktop Nav */}
//         <div className="w-1/2 hidden lg:flex items-center justify-center gap-6">
//           {navLinks.map(({ name, id }) => (
//             <Link
//               key={id}
//               to={id}
//               smooth={true}
//               duration={500}
//               offset={-100}
//               className="cursor-pointer hover:text-blue-300 transition"
//               activeClass="text-blue-400 font-bold"
//               spy={true}
//             >
//               {name}
//             </Link>
//           ))}
//         </div>

//         {/* Desktop Buttons */}
//         <div className="hidden lg:flex items-center justify-center gap-8">
//           <button>Sign in</button>
//           <button className="outline-none bg-gradient-to-r md:w-[150px] from-[#776AFE] to-[#5045E6] p-2 rounded-3xl hover:opacity-90 transition text-center">
//             Get Started
//           </button>
//         </div>

//         {/* Mobile Menu Icon */}
//         <div className="lg:hidden">
//           <button onClick={toggleSidebar}>
//             {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>
//       </nav>

//       {/* Sidebar - Slide from Right */}
//       <div
//         className={`fixed top-0 right-0 h-full w-64 bg-[#11112A] shadow-lg z-40 transform transition-transform duration-300 ease-in-out ${
//           sidebarOpen ? "translate-x-0" : "translate-x-full"
//         } lg:hidden`}
//       >
//         <div className="flex flex-col gap-6 mt-24 px-6 text-lg">
//           {navLinks.map(({ name, id }) => (
//             <Link
//               key={id}
//               to={id}
//               smooth={true}
//               duration={500}
//               offset={-100}
//               className="cursor-pointer text-white hover:text-blue-300 transition"
//               activeClass="text-blue-400 font-bold"
//               spy={true}
//               onClick={closeSidebar}
//             >
//               {name}
//             </Link>
//           ))}
//           <hr className="border-gray-700" />
//           <button>Sign in</button>
//           <button>Get Started</button>
//         </div>
//       </div>

//       {/* Dark overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
//           onClick={closeSidebar}
//         />
//       )}
//     </>
//   );
// }

// export default Navbar;
import React, { useState } from "react";
import { Link } from "react-scroll";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import navLinks from "../../mockdata/navLinks";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSignIn = () => {
    navigate("/login");
    closeSidebar();
  };

  const handleGetStarted = () => {
    navigate("/auth/signup-seller");
    closeSidebar();
  };

  return (
    <>
      <nav className="lg:px-20 flex items-center justify-between md:px-6 p-4 bg-[#11112A] text-white fixed top-0 w-full z-50">
        {/* Logo */}
        <RouterLink to="/">
          <img
            src="/mylogo.svg"
            className="md:w-[180px] w-[150px]"
            alt="Company Logo"
          />
        </RouterLink>

        {/* Desktop Nav */}
        <div className="w-1/2 hidden lg:flex items-center justify-center gap-6">
          {navLinks.map(({ name, id }) => (
            <Link
              key={id}
              to={id}
              smooth={true}
              duration={500}
              offset={-100}
              className="cursor-pointer hover:text-blue-300 transition"
              activeClass="text-blue-400 font-bold"
              spy={true}
            >
              {name}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center justify-center gap-8">
          <button
            onClick={handleSignIn}
            className="hover:text-blue-300 transition"
          >
            Sign in
          </button>
          <button
            onClick={handleGetStarted}
            className="outline-none bg-gradient-to-r md:w-[150px] from-[#776AFE] to-[#5045E6] p-2 rounded-3xl hover:opacity-90 transition text-center"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="lg:hidden">
          <button onClick={toggleSidebar}>
            {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Sidebar - Slide from Right */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#11112A] shadow-lg z-40 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden`}
      >
        <div className="flex flex-col gap-6 mt-24 px-6 text-lg">
          {navLinks.map(({ name, id }) => (
            <Link
              key={id}
              to={id}
              smooth={true}
              duration={500}
              offset={-100}
              className="cursor-pointer text-white hover:text-blue-300 transition"
              activeClass="text-blue-400 font-bold"
              spy={true}
              onClick={closeSidebar}
            >
              {name}
            </Link>
          ))}
          <hr className="border-gray-700" />
          <button
            onClick={handleSignIn}
            className="text-left hover:text-blue-300 transition"
          >
            Sign in
          </button>
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-[#776AFE] to-[#5045E6] p-2 rounded-3xl hover:opacity-90 transition text-center"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Dark overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={closeSidebar}
        />
      )}
    </>
  );
}

export default Navbar;
