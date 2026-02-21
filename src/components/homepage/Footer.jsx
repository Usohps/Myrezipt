import { Link } from "react-scroll";
import navLinks from "../../mockdata/navLinks";

const socialLinks = [
  { href: "#", src: "/item.svg", label: "Twitter" },
  { href: "#", src: "/item1.svg", label: "Facebook" },
  { href: "#", src: "/item2.svg", label: "Instagram" },
  { href: "#", src: "/item3.svg", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-[#0f0123] to-[#1d0538] border-t border-gray-700 text-white px-4 lg:px-24 pt-12 pb-6">
      <div className="container mx-auto flex flex-col lg:flex-row gap-12 justify-between mb-10">
        {/* Brand */}
        <div className="lg:max-w-xs space-y-4">
          <img src="/mylogo.svg" alt="MyRezipt Logo" />
          <p className="text-gray-300 leading-relaxed">
            MyRezipt is a secure platform where sellers can upload proof of
            ownership for gadgets, and buyers can access them anytime — no
            paper, no stress.
          </p>
        </div>

        {/* Links columns */}
        <div className="flex flex-col sm:flex-row gap-10 lg:gap-20">
          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            {navLinks.map(({ name, id }) => (
              <Link
                key={id}
                to={id}
                smooth
                duration={500}
                offset={-80}
                className="block cursor-pointer text-gray-400 hover:text-white transition-colors"
                spy
              >
                {name}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <p className="text-gray-400 text-sm">hello@myrezipt.com</p>
            <p className="text-gray-400 text-sm">Lagos, Nigeria</p>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <a href="/privacy-policy" className="block text-gray-400 hover:text-white transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="/terms" className="block text-gray-400 hover:text-white transition-colors text-sm">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, src, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <img src={src} alt={label} />
            </a>
          ))}
        </div>
        <p className="text-gray-400 text-sm text-center">
          © {new Date().getFullYear()} MyRezipt. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

