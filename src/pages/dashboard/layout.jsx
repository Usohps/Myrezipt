import { Outlet } from "react-router-dom";
import Sidebar from "../../components/dashboard/Sidebar";
import Navbar from "../../components/dashboard/Navbar";

const Layout = ({ role, kycStatus }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={role} kycStatus={kycStatus} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar role={role} kycStatus={kycStatus} />
        <main className="flex-1 p-4 md:p-6 pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;

