import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Landing page components — loaded eagerly (above-the-fold)
import Navbar from "./components/homepage/Navbar";
import Hero from "./components/homepage/Hero";

// Below-the-fold homepage sections — lazy loaded
const WhyRezipt = lazy(() => import("./components/homepage/WhyRezipt"));
const HowItWorks = lazy(() => import("./components/homepage/HowItWorks"));
const FeaturesSection = lazy(() => import("./components/homepage/Features"));
const Pricing = lazy(() => import("./components/homepage/Pricing"));
const CallToAction = lazy(() => import("./components/homepage/CallToAction"));
const Faq = lazy(() => import("./components/homepage/Faq"));
const Footer = lazy(() => import("./components/homepage/Footer"));

// Auth pages — lazy loaded
const Login = lazy(() => import("./pages/auth/Login.jsx"));
const SignupUser = lazy(() => import("./pages/auth/SignupUser.jsx"));
const SignupSeller = lazy(() => import("./pages/auth/SignupSeller.jsx"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword.jsx"));
const EmailVerification = lazy(() => import("./pages/auth/EmailVerification.jsx"));
const EmailConfirmation = lazy(() => import("./pages/auth/EmailConfirmation.jsx"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword.jsx"));

// Dashboard pages — lazy loaded
const Layout = lazy(() => import("./pages/dashboard/layout.jsx"));
const Dashboard = lazy(() => import("./pages/dashboard/index.jsx"));
const KYCpage = lazy(() => import("./pages/dashboard/kyc/Kyc.jsx"));
const KYCForm = lazy(() => import("./pages/dashboard/kyc/steps/KycForm.jsx"));
const CreateReciept = lazy(() => import("./pages/dashboard/createReciept/index.jsx"));
const ViewReciept = lazy(() => import("./pages/dashboard/viewReciept/index.jsx"));
const ManageReciept = lazy(() => import("./pages/dashboard/manageReciept/index.jsx"));
const InviteBuyer = lazy(() => import("./pages/dashboard/inviteBuyer/index.jsx"));
const BuyerList = lazy(() => import("./pages/dashboard/buyerList/index.jsx"));

// Placeholder for stub routes
const ComingSoon = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-center px-4">
    <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
    <p className="text-gray-500">This page is coming soon.</p>
  </div>
);

// Full-screen spinner shown during lazy load
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <span className="animate-spin h-10 w-10 border-4 border-purple-500 border-t-transparent rounded-full" />
  </div>
);

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <WhyRezipt />
        <HowItWorks />
        <FeaturesSection />
        <Pricing />
        <CallToAction />
        <Faq />
        <Footer />
      </Suspense>
    </>
  );
}

function App() {
  // TODO: replace with real auth/user state from your store
  const userRole = "seller"; // "seller" | "buyer"
  const kycStatus = "verified"; // "verified" | "unverified"

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/auth/signup-user" element={<SignupUser />} />
          <Route path="/auth/signup-seller" element={<SignupSeller />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/email-verification" element={<EmailVerification />} />
          <Route path="/auth/email-confirmation" element={<EmailConfirmation />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />

          {/* Dashboard Routes */}
          <Route
            path="/dashboard"
            element={<Layout role={userRole} kycStatus={kycStatus} />}
          >
            <Route index element={<Dashboard />} />
            <Route path="kyc" element={<KYCpage />} />
            <Route path="basic" element={<KYCForm />} />
            <Route path="create-receipt" element={<CreateReciept />} />
            <Route path="view-receipts" element={<ViewReciept />} />
            <Route path="manage-receipts" element={<ManageReciept />} />
            <Route path="invite-buyer" element={<InviteBuyer />} />
            <Route path="buyer-list" element={<BuyerList />} />
            <Route path="buyer-activity" element={<ComingSoon title="Buyer Activity" />} />
            <Route path="profile" element={<ComingSoon title="Profile" />} />
            <Route path="change-password" element={<ComingSoon title="Change Password" />} />
            <Route path="subscription" element={<ComingSoon title="Subscription Plan" />} />
            <Route path="security" element={<ComingSoon title="Security Settings" />} />
          </Route>

          {/* 404 catch-all */}
          <Route path="*" element={<ComingSoon title="Page Not Found" />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
