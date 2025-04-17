import authBg from "../../../../public/auth-bg.svg";

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="auth-container">
      {/* Left side with background image */}
      <div className="auth-left-side">
        <img
          src={authBg}
          alt="Authentication background"
          className="auth-bg-image"
        />
        <div className="auth-left-content">
          <h1 className="auth-title">{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
        </div>
      </div>

      {/* Right side with form */}
      <div className="auth-right-side">{children}</div>
    </div>
  );
};

export default AuthLayout;
