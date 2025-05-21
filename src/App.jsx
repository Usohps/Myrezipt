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
import Layout from "./pages/dashboard/layout.jsx";
import KYCpage from "./pages/dashboard/kyc/Kyc.jsx";
import Dashboard from "./pages/dashboard/index.jsx";
import CreateReciept from "./pages/dashboard/createReciept/index.jsx";
import ViewReciept from "./pages/dashboard/viewReciept/index.jsx";
import ManageReciept from "./pages/dashboard/manageReciept/index.jsx";
import InviteBuyer from "./pages/dashboard/inviteBuyer/index.jsx";
import BuyerList from "./pages/dashboard/buyerList/index.jsx";
import KYCForm from "./pages/dashboard/kyc/steps/KycForm.jsx";
import Login from "./pages/auth/Login.jsx";
import SignupUser from "./pages/auth/SignupUser.jsx";
import SignupSeller from "./pages/auth/SignupSeller.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import EmailVerification from "./pages/auth/EmailVerification.jsx";
import EmailConfirmation from "./pages/auth/EmailConfirmation.jsx";
import ResetPassword from "./pages/auth/ResetPassword.jsx";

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
  const kycStatus = "verifed"; // 'verified', 'unverified', etc.

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/auth/signup-user" element={<SignupUser />} />
        <Route path="/auth/signup-seller" element={<SignupSeller />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/auth/email-verification"
          element={<EmailVerification />}
        />
        <Route
          path="/auth/email-confirmation"
          element={<EmailConfirmation />}
        />
        <Route path="/auth/reset-password" element={<ResetPassword />} />
        <Route path="/" element={<Login />} />

        {/* Dashboard Routes */}
        <Route
          path="/dashboard"
          element={<Layout role={userRole} kycStatus={kycStatus} />}
        >
          {/* Home (Dashboard) */}
          <Route index element={<Dashboard />} />

          {/* KYC Route */}
          <Route path="kyc" element={<KYCpage />} />
          <Route path="basic" element={<KYCForm />} />
          {/* Other Dashboard Pages */}
          <Route path="create-receipt" element={<CreateReciept />} />
          <Route path="view-receipts" element={<ViewReciept />} />
          <Route path="manage-receipts" element={<ManageReciept />} />
          <Route path="invite-buyer" element={<InviteBuyer />} />
          <Route path="buyer-list" element={<BuyerList />} />
          <Route
            path="buyer-activity"
            element={<DummyPage title="Upload Buyer Activity" />}
          />
          <Route path="profile" element={<DummyPage title="Profile" />} />
          <Route
            path="change-password"
            element={<DummyPage title="Change Password" />}
          />
          <Route
            path="subscription"
            element={<DummyPage title="Subscription Plan" />}
          />
          <Route
            path="security"
            element={<DummyPage title="Security Settings" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
