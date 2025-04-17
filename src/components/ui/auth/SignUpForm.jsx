const SignupForm = ({ onLoginClick }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle signup logic
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      {/* Similar fields for email, password, confirmPassword */}

      <button type="submit" className="auth-button primary">
        Create Account
      </button>

      <div className="auth-switch">
        Already have an account?{" "}
        <button type="button" onClick={onLoginClick} className="auth-link">
          Sign In
        </button>
      </div>
    </form>
  );
};

export default SignupForm;
