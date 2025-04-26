// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import WhyRezipt from "./components/WhyRezipt";
// import HowItWorks from "./components/HowItWorks";
// import FeaturesSection from "./components/Features";
// import Pricing from "./components/Pricing";
// import CallToAction from "./components/CallToAction";
// import Faq from "./components/Faq";
// import Footer from "./components/Footer";
// import LoginPage from "./pages/auth/LoginPage";
// import SignUpPage from "./pages/auth/SignUpPage";
// import ForgotPassword from "./pages/auth/ForgotPassword";

// function LandingPage() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <WhyRezipt />
//       <HowItWorks />
//       <FeaturesSection />
//       <Pricing />
//       <CallToAction />
//       <Faq />
//       <Footer />
//     </>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Main landing page route */}
//         <Route path="/" element={<LandingPage />} />

//         {/* Authentication routes */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignUpPage />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyRezipt from "./components/WhyRezipt"; //About
import HowItWorks from "./components/HowItWorks";
import FeaturesSection from "./components/Features";
import Pricing from "./components/Pricing";
import CallToAction from "./components/CallToAction";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import AuthPage from "./pages/auth/AuthPage";

function LandingPage() {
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main landing page route */}
        <Route path="/" element={<LandingPage />} />

        {/* Consolidated auth route */}
        <Route path="/auth" element={<AuthPage />} />

        {/* Redirect old auth routes to new single page */}
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/forgot-password" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
