import { NavLink } from "react-router-dom";
import { FaFileAlt, FaLock } from "react-icons/fa";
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

const Sidebar = ({ role, kycStatus }) => {
  const sections = [];

  if (role === "seller" && kycStatus !== "verified") {
    sections.push({
      title: "KYC",
      links: [
        {
          name: "Complete KYC",
          path: "/dashboard/kyc",
          icon: <BsShieldCheck className="w-5 h-5" />,
        },
      ],
    });
  }

  sections.push({
    title: "General",
    links: [
      {
        name: "Home",
        path: "/dashboard",
        icon: <TiHomeOutline className="w-6 h-6" />,
      },
    ],
  });

  if (role === "seller") {
    sections.push({
      title: "Receipts",
      links: [
        {
          name: "Create Receipt",
          path: "create-receipt",
          icon: <BiBookmarkAltPlus className="w-6 h-6" />,
        },
        {
          name: "View all Receipts",
          path: "view-receipts",
          icon: <BiBookmarkAltMinus className="w-6 h-6" />,
        },
        {
          name: "Manage Receipts",
          path: "manage-receipts",
          icon: <BiBookmarkAlt className="w-6 h-6" />,
        },
      ],
    });

    sections.push({
      title: "Buyers",
      links: [
        {
          name: "Invite Buyer",
          path: "invite-buyer",
          icon: <PiUserCirclePlus className="w-6 h-6" />,
        },
        {
          name: "Buyer List",
          path: "buyer-list",
          icon: <TbUsersGroup className="w-6 h-6" />,
        },
        {
          name: "Upload Buyer Activity",
          path: "buyer-activity",
          icon: <CgArrowsExchangeAltV className="w-6 h-6" />,
        },
      ],
    });
  } else if (role === "buyer") {
    sections.push({
      title: "Receipts",
      links: [
        {
          name: "View all Receipts",
          path: "view-receipts",
          icon: <FaFileAlt />,
        },
        {
          name: "Manage Receipts",
          path: "manage-receipts",
          icon: <FaFileAlt />,
        },
      ],
    });
  }

  sections.push({
    title: "Settings",
    links: [
      {
        name: "Profile",
        path: "profile",
        icon: <FaRegUser className="w-4 h-4" />,
      },
      {
        name: "Change Password",
        path: "change-password",
        icon: <PiLock className="w-5 h-5" />,
      },
      {
        name: "Subscription Plan",
        path: "subscription",
        icon: <MdOutlineUnsubscribe className="w-5 h-5" />,
      },
      {
        name: "Security",
        path: "security",
        icon: <BsShieldLock className="w-5 h-5" />,
      },
    ],
  });

  return (
    <div className="w-64 min-h-screen bg-black text-white p-4 hidden md:block">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>
      <div className="space-y-8">
        {sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-sm font-semibold text-gray-400 uppercase mb-2">
              {section.title}
            </h3>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 hover:text-purple-400 p-2 ${
                        isActive ? "text-purple-400 font-semibold" : ""
                      }`
                    }
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
