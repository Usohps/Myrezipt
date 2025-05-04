import { NavLink } from "react-router-dom";
import { FaFileAlt, FaUsers, FaLock, FaUserPlus } from "react-icons/fa";

const Sidebar = ({ role, kycStatus }) => {
  const links = [];

  if (role === "seller" && kycStatus !== "verified") {
    links.push({
      name: "Complete KYC",
      path: "/dashboard/kyc",
      icon: <FaFileAlt />,
    });
  }

  links.push({ name: "Home", path: "/dashboard", icon: <FaFileAlt /> });

  if (role === "seller") {
    links.push(
      { name: "Create Receipt", path: "/create-receipt", icon: <FaFileAlt /> },
      { name: "View all Receipts", path: "/view-receipts", icon: <FaFileAlt /> },
      { name: "Manage Receipts", path: "/manage-receipts", icon: <FaFileAlt /> },
      { name: "Invite Buyer", path: "/invite-buyer", icon: <FaUserPlus /> },
      { name: "Buyer List", path: "/buyer-list", icon: <FaUsers /> },
      { name: "Upload Buyer Activity", path: "/buyer-activity", icon: <FaUsers /> }
    );
  } else if (role === "buyer") {
    links.push(
      { name: "View all Receipts", path: "/view-receipts", icon: <FaFileAlt /> },
      { name: "Manage Receipts", path: "/manage-receipts", icon: <FaFileAlt /> },
    );
  }

  links.push(
    { name: "Profile", path: "/dashboard/profile", icon: <FaLock /> },
    { name: "Change Password", path: "/dashboard/change-password", icon: <FaLock /> },
    { name: "Subscription Plan", path: "/dashboard/subscription", icon: <FaLock /> },
    { name: "Security", path: "/dashboard/security", icon: <FaLock /> }
  );

  return (
    <div className="w-64 min-h-screen bg-black text-white p-4 hidden md:block">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 hover:text-purple-400 p-3 ${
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
  );
};

export default Sidebar;
