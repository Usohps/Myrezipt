import React from "react";
import { Link } from "react-scroll";
import navLinks from "../mockdata/navLinks";
function Navbar() {
  return (
    <>
      <nav className="flex items-center justify-between md:px-6  p-4 bg-[#11112A] text-white fixed top-0 w-full z-50">
        <div>
          <img
            src="/mylogo.svg"
            className=" md:w-[180px] w-[150px]"
            alt="Company Logo"
          />
        </div>
        <div className="w-1/2 hidden  lg:flex item-center justify-center gap-12 text-xl">
          {navLinks.map(({ name, id }) => (
            <Link
              key={id}
              to={id}
              smooth={true}
              duration={500}
              offset={-100} // adjust based on your navbar height
              className="cursor-pointer hover:text-blue-300  transition"
              activeClass="text-blue-400 font-bold"
              spy={true}
            >
              {name}
            </Link>
          ))}
        </div>
        <div className="hidden lg:flex item-center justify-center gap-8">
          <button>Sign in</button>
          <button className=" outline-none bg-gradient-to-r md:w-[150px]  from-[#776AFE] to-[#5045E6] p-2 rounded-3xl">
            Get Started
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
