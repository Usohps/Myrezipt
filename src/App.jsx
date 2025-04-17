import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyRezipt from "./components/WhyRezipt";
import HowItWorks from "./components/HowItWorks";
import FeaturesSection from "./components/Features";
import Pricing from "./components/Pricing";
import CallToAction from "./components/CallToAction";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyRezipt />
      <HowItWorks />
      <FeaturesSection />
      <Pricing />
      <CallToAction />
      <Faq />
      <Footer />
    </>
  );
}

export default App;
