import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/homepage/Navbar";
import Hero from "./components/homepage/Hero";
import WhyRezipt from "./components/homepage/WhyRezipt";
import HowItWorks from "./components/homepage/HowItWorks";
import FeaturesSection from "./components/homepage/Features";
import Pricing from "./components/homepage/Pricing";
import CallToAction from "./components/homepage/CallToAction";
import Faq from "./components/homepage/Faq";
import Footer from "./components/homepage/Footer";
import AuthPage from "./pages/auth/AuthPage";
import Layout from "./pages/dashboard/layout.jsx";
import KYCpage from "./pages/dashboard/Kyc";

// Dummy component
const DummyPage = ({ title }) => <div className="text-xl">{title}</div>;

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
  const userRole = "seller"; // could be 'buyer'
  const kycStatus = "pending"; // 'verified', 'unverified', etc.

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/forgot-password" element={<AuthPage />} />

        <Route path="/dashboard" element={<Layout role={userRole} kycStatus={kycStatus} />}>
          <Route
            index
            element={
              userRole === "seller" && kycStatus !== "verified" ? (
                <KYCpage />
              ) : (
                <DummyPage title="Dashboard Home" />
              )
            }
          />
          {userRole === "seller" && kycStatus !== "verified" && (
            <Route path="kyc" element={<KYCpage />} />
          )}
          <Route path="create-receipt" element={<DummyPage title="Create Receipt" />} />
          <Route path="view-receipts" element={<DummyPage title="View All Receipts" />} />
          <Route path="manage-receipts" element={<DummyPage title="Manage Receipts" />} />
          <Route path="invite-buyer" element={<DummyPage title="Invite Buyer" />} />
          <Route path="buyer-list" element={<DummyPage title="Buyer List" />} />
          <Route path="buyer-activity" element={<DummyPage title="Upload Buyer Activity" />} />
          <Route path="profile" element={<DummyPage title="Profile" />} />
          <Route path="change-password" element={<DummyPage title="Change Password" />} />
          <Route path="subscription" element={<DummyPage title="Subscription Plan" />} />
          <Route path="security" element={<DummyPage title="Security Settings" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
