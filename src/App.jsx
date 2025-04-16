import React from "react";
import { Link } from "react-scroll";
import navLinks from "../src/mockdata/navLinks";
import PricingSection from "./components/Pricing";
import Navbar from "./components/Navbar";
import InteractiveCard from "./components/Features";
import Button from "./components/ui/Button";
function App() {
  return (
    <>
      <Navbar />
      <div
        id="home"
        className=" md:p-0 lg:px-24 flex flex-col items-center justify-center bg-herobg min-h-screen w-full bg-cover bg-center pt-12 md:pt-0"
      >
        <div className="container mt-12 lg:mt-0 lg:pt-16   relative flex flex-col md:flex-row justify-between items-center  p-4 md:p-0 gap-4  ">
          <div className=" w-full md:w-[60%] text-center md:text-left space-y-6">
            <div className="border border-[#FFFFFF ] m-auto md:m-0 rounded-lg w-[280px] text-[#FFFFFF] p-2">
              <p>#1 RECIEPT MANAGEMENT TOOL</p>
            </div>
            <h1 className="text-[#FFFFFF] text-3xl lg:text-6xl font-medium">
              Never Lose a Receipt Again, Secure Your Purchase Proof Digitally!
            </h1>
            <p className="text-[#FFFFFF] text-xl lg:w-[500px]">
              Store, access, and retrieve your your proof of ownership anytime,
              anywhere. Hassle free & secure.
            </p>
            <div className=" flex items-center flex-col-reverse lg:flex-row md:justify-start gap-4">
              <Button
                label="Try Myrezipt for free"
                className="outline-none bg-gradient-to-r  md:w-[300px]  from-[#776AFE] to-[#5045E6] p-2 rounded-xl text-white hover:opacity-90 transition duration-200"
              />

              <img src="/users.svg" className="w-32" alt="users face display" />
            </div>
          </div>
          <div className=" md:w-[40%] flex justify-center lg:justify-end animate-pulse translate-x-1 transition-all ease-in-out">
            <img src="/hero_image.svg" alt="" />
          </div>
        </div>
      </div>
      <section
        id="how_it_works"
        className="min-h-screen bg-white flex flex-col justify-between"
      >
        <div className="container flex flex-col md:flex-row items-start md:items-center justify-evenly gap-10 m-auto">
          <div>
            <img src="/receipt-text.svg" alt="" />
            <div>
              <h1>Easy to Use</h1>
              <p>
                We provide you with a easy and seamless application for you to
                safe keep your receipts.
              </p>
            </div>
          </div>
          <div>
            <img src="frame.svg" alt="" />
            <div>
              <h1>Safe and Reliable</h1>
              <p>
                Myrezipt provides you with a safe and trustworthy platform to
                keep your receipts securely.
              </p>
            </div>
          </div>
          <div>
            <img src="/profile-2user.svg" alt="" />
            <div>
              <h1>Multiple Users</h1>
              <p>
                Myrezipt is available for both product sellers and buyers giving
                everyone an opportunity.
              </p>
            </div>
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-4xl"> Why Myrezipt?</h1>
          <p>
            provide secure proof of ownership and build trust with buyers when
            you use myrezipt.
          </p>
        </div>
        <div className="container m-auto flex flex-col lg:flex-row justify-between ">
          <div className="lg:w-1/2 w-full flex flex-col items-center justify-center ">
            <img src="/whyreziptImg.svg" alt="" />
            <button className=" outline-none bg-gradient-to-r md:w-1/2  from-[#776AFE] to-[#5045E6] p-2 rounded-3xl">
              Get started as Seller
            </button>
          </div>
          <div className="lg:w-1/2 w-full  space-y-6 ">
            <div>
              <h1 className="text-5xl">
                Preview, Download and Save your Receipts with myrezipt.
              </h1>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-1">
                <img src="/checkedIcon.svg" alt="" />
                <p>Lifetime access to your products receipts.</p>
              </div>
              <div className="flex items-center gap-1">
                <img src="/checkedIcon.svg" alt="" />
                <p>Easy to find during warranty, resale or police checks.</p>
              </div>
              <div className="flex items-center gap-1">
                <img src="/checkedIcon.svg" alt="" />
                <p>Peace of mind in one click.</p>
              </div>
              <div className="flex items-center gap-1">
                <img src="/checkedIcon.svg" alt="" />
                <p>Retrieve proof of ownership.</p>
              </div>
              <div className="flex items-center gap-1">
                <img src="/checkedIcon.svg" alt="" />
                <p>Access it anytime, download when needed.</p>
              </div>
            </div>
            <button className=" outline-none bg-gradient-to-r md:w-1/2  from-[#776AFE] to-[#5045E6] p-2 rounded-3xl">
              Try Myrezipt fro fee
            </button>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="min-h-screen relative bg-gradient-to-tr from-[#150B31] to-[#5045E6] flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[#150B31] to-[#5045E6] min-w-full min-h-full"></div>
        <PricingSection />
      </section>

      <section
        id="features"
        className="min-h-screen bg-gradient-to-tr from-[#150B31] to-[#5045E6]  flex items-center justify-center"
      >
        <InteractiveCard />
      </section>
      {/* Footer Section */}
      <footer className="bg-[#11112A] border-t-2  border-t-gray-400 pt-6 text-white">
        <div className="container m-auto space-y-6 flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-[500px] w-full space-y-4">
            <div>
              <img src="/mylogo.svg" alt="Company Logo" />
            </div>
            <p className="md:text-xl text-sm">
              MyRezipt is a secure platform where sellers can upload proof of
              ownership for gadgets, and buyers can access them anytime, no
              paper, no stress.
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
    </>
  );
}

export default App;
