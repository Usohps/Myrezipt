import { useState, useEffect, useCallback } from "react";
import { Link } from "react-scroll";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import navLinks from "../../mockdata/navLinks";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const navigate = useNavigate();

  // Hide on scroll-down, reveal on scroll-up
  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setHidden(currentY > lastY && currentY > 80);
    setLastY(currentY);
  }, [lastY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sidebarOpen]);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSignIn = () => { navigate("/login"); closeSidebar(); };
  const handleGetStarted = () => { navigate("/auth/signup-seller"); closeSidebar(); };

  return (
    <>
      <nav
        className={`lg:px-20 flex items-center justify-between md:px-6 p-4 bg-[#11112A] text-white fixed top-0 w-full z-50 transition-transform duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <RouterLink to="/" aria-label="MyRezipt Home">
          <img src="/mylogo.svg" className="md:w-[180px] w-[150px]" alt="MyRezipt Logo" width={180} height={40} />
        </RouterLink>

        {/* Desktop Nav Links */}
        <div className="w-1/2 hidden lg:flex items-center justify-center gap-6">
          {navLinks.map(({ name, id }) => (
            <Link
              key={id}
              to={id}
              smooth
              duration={500}
              offset={-80}
              className="cursor-pointer hover:text-blue-300 transition-colors"
              activeClass="text-blue-400 font-bold"
              spy
            >
              {name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <button onClick={handleSignIn} className="hover:text-blue-300 transition-colors">
            Sign in
          </button>
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-[#776AFE] to-[#5045E6] w-[150px] py-2 rounded-3xl hover:opacity-90 transition-opacity font-medium"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden p-1 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
          onClick={toggleSidebar}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={sidebarOpen}
        >
          {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-[#11112A] shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col gap-5 mt-24 px-6 text-lg">
          {navLinks.map(({ name, id }) => (
            <Link
              key={id}
              to={id}
              smooth
              duration={500}
              offset={-80}
              className="cursor-pointer text-white hover:text-blue-300 transition-colors py-1"
              activeClass="text-blue-400 font-bold"
              spy
              onClick={closeSidebar}
            >
              {name}
            </Link>
          ))}
          <hr className="border-gray-700 mt-2" />
          <button onClick={handleSignIn} className="text-left hover:text-blue-300 transition-colors py-1">
            Sign in
          </button>
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-[#776AFE] to-[#5045E6] py-2 px-4 rounded-3xl hover:opacity-90 transition-opacity font-medium"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Backdrop overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Navbar;
