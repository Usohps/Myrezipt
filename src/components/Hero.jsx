import Button from "./ui/Button";
export default function Hero() {
  return (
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
          <img src="/hero_image.svg" alt="hero-image" />
        </div>
      </div>
    </div>
  );
}
