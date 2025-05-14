import { Outlet } from "react-router-dom";
import Sidebar from "../../components/dashboard/Sidebar";
import Navbar from "../../components/dashboard/Navbar";

const Layout = ({ role, kycStatus }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} kycStatus={kycStatus} />
      <div className="flex-1">
        <Navbar role={role} kycStatus={kycStatus} />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
