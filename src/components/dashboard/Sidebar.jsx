import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { TiHomeOutline } from "react-icons/ti";
import {
  BiBookmarkAltPlus,
  BiBookmarkAltMinus,
  BiBookmarkAlt,
} from "react-icons/bi";
import { PiUserCirclePlus, PiLock } from "react-icons/pi";
import { TbUsersGroup } from "react-icons/tb";
import { CgArrowsExchangeAltV } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa6";
import { BsShieldCheck, BsShieldLock } from "react-icons/bs";
import { MdOutlineUnsubscribe } from "react-icons/md";

const buildSections = (role, kycStatus) => {
  const sections = [];

  if (role === "seller" && kycStatus !== "verified") {
    sections.push({
      title: "KYC",
      links: [
        { name: "Complete KYC", path: "/dashboard/kyc", icon: <BsShieldCheck className="w-5 h-5" /> },
      ],
    });
  }

  sections.push({
    title: "General",
    links: [
      { name: "Home", path: "/dashboard", icon: <TiHomeOutline className="w-6 h-6" /> },
    ],
  });

  if (role === "seller") {
    sections.push({
      title: "Receipts",
      links: [
        { name: "Create Receipt",    path: "create-receipt",  icon: <BiBookmarkAltPlus className="w-6 h-6" /> },
        { name: "View all Receipts", path: "view-receipts",   icon: <BiBookmarkAltMinus className="w-6 h-6" /> },
        { name: "Manage Receipts",   path: "manage-receipts", icon: <BiBookmarkAlt className="w-6 h-6" /> },
      ],
    });
    sections.push({
      title: "Buyers",
      links: [
        { name: "Invite Buyer",           path: "invite-buyer",   icon: <PiUserCirclePlus className="w-6 h-6" /> },
        { name: "Buyer List",             path: "buyer-list",     icon: <TbUsersGroup className="w-6 h-6" /> },
        { name: "Upload Buyer Activity",  path: "buyer-activity", icon: <CgArrowsExchangeAltV className="w-6 h-6" /> },
      ],
    });
  } else if (role === "buyer") {
    sections.push({
      title: "Receipts",
      links: [
        { name: "View all Receipts", path: "view-receipts",   icon: <BiBookmarkAltMinus className="w-5 h-5" /> },
        { name: "Manage Receipts",   path: "manage-receipts", icon: <BiBookmarkAlt className="w-5 h-5" /> },
      ],
    });
  }

  sections.push({
    title: "Settings",
    links: [
      { name: "Profile",           path: "profile",          icon: <FaRegUser className="w-4 h-4" /> },
      { name: "Change Password",   path: "change-password",  icon: <PiLock className="w-5 h-5" /> },
      { name: "Subscription Plan", path: "subscription",     icon: <MdOutlineUnsubscribe className="w-5 h-5" /> },
      { name: "Security",          path: "security",         icon: <BsShieldLock className="w-5 h-5" /> },
    ],
  });

  return sections;
};

const SidebarContent = ({ sections, onClose }) => (
  <div className="flex flex-col h-full p-4">
    <div className="flex items-center justify-between mb-8">
      <h2 className="text-xl font-bold text-white">Dashboard</h2>
      {onClose && (
        <button onClick={onClose} className="text-gray-400 hover:text-white md:hidden" aria-label="Close sidebar">
          <X size={22} />
        </button>
      )}
    </div>
    <nav className="space-y-8 flex-1 overflow-y-auto" aria-label="Dashboard navigation">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">
            {section.title}
          </h3>
          <ul className="space-y-1">
            {section.links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  end={link.path === "/dashboard"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-purple-600/20 text-purple-400 font-semibold"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  {link.icon}
                  <span className="text-sm">{link.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  </div>
);

const Sidebar = ({ role, kycStatus }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sections = buildSections(role, kycStatus);

  return (
    <>
      {/* Mobile toggle button — shown in Navbar area on small screens */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-[#11112A] text-white rounded-lg shadow-lg"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
      >
        <Menu size={22} />
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen bg-black text-white flex-shrink-0">
        <SidebarContent sections={sections} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed top-0 left-0 h-full w-64 bg-black text-white z-50 md:hidden shadow-2xl">
            <SidebarContent sections={sections} onClose={() => setMobileOpen(false)} />
          </aside>
        </>
      )}
    </>
  );
};

export default Sidebar;

