import { BsBell } from "react-icons/bs";
import { FaRegCircleUser } from "react-icons/fa6";

const Navbar = () => {
  return (
    <>
      <div className="w-full flex justify-center items-center p-4 bg-[#f3e6e6] text-black">
        <div className="text-sm flex items-center gap-2">
          <span className="text-red-500">⚠</span> KYC verification pending (0/3)
        </div>
      </div>
      <div className="w-full flex justify-between items-center p-4 text-black">
        <div className="text-sm flex items-center gap-2">KYC verification</div>
        <div className="flex items-center gap-4">
          <button className="border border-gray-400 text-red-400 px-4 py-1 rounded-full text-xs">
            Inactive
          </button>
          {/* <div className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
            P
          </div> */}

          <BsBell className="h-6 w-6" />
          <FaRegCircleUser className="h-6 w-6" />
        </div>
      </div>
    </>
  );
};

export default Navbar;
