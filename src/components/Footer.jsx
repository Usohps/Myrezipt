import { Link } from "react-scroll";
import navLinks from "../mockdata/navLinks";

export default function Footer() {
  return (
    <footer className="bg-[#11112A] border-t-2  border-t-gray-400 pt-6 text-white">
      <div className="container m-auto space-y-6 flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-[500px] w-full space-y-4">
          <div>
            <img src="/mylogo.svg" alt="Company Logo" />
          </div>
          <p className="md:text-xl text-sm">
            MyRezipt is a secure platform where sellers can upload proof of
            ownership for gadgets, and buyers can access them anytime, no paper,
            no stress.
          </p>
        </div>
        <div className=" lg:w-1/2 space-y-6 w-full flex flex-col md:flex-row justify-between">
          <div className="flex flex-col space-y-4">
            <h1>Quick Links</h1>
            {navLinks.map(({ name, id }) => (
              <Link
                key={id}
                to={id}
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer hover:text-blue-300  transition"
                activeClass="text-blue-400 font-bold"
                spy={true}
              >
                <p className="gap-4">{name}</p>
              </Link>
            ))}
          </div>
          <div>
            <h2>Contact US</h2>
            <p>+234-------</p>
            <p>hello@myrezipt.com</p>
            <div>
              <h2>Legal</h2>
              <p>Privacy Policy</p>
              <p>Terms and Conditions</p>
            </div>
          </div>

          <div>
            <h2>Location</h2>
            <p>+234-------</p>
            <p>hello@myrezipt.com</p>
          </div>
        </div>
      </div>
      <div className="container flex items-center justify-between p-6 flex-col md:flex-row">
        <div className="flex items-center justify-center  md:px-24 gap-4">
          <a href="">
            <img src="/item.svg" alt="" />
          </a>
          <a href="">
            <img src="/item1.svg" alt="" />
          </a>
          <a href="">
            <img src="/item2.svg" alt="" />
          </a>
          <a href="">
            <img src="/item3.svg" alt="" />
          </a>
        </div>
        <p>
          © 2025 — Copyright <br />
          All Rights reserved
        </p>
      </div>
    </footer>
  );
}
