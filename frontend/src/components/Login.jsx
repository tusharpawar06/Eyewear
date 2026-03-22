import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../componentsCSS/Login.css";
import appleIcon from "../assets/apple.png";
import googleIcon from "../assets/google.png";
import facebookIcon from "../assets/facebook.png";


const Login = ({ role }) => {
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // TEMP frontend logic
    localStorage.setItem("role", role);
    localStorage.setItem("token", "dummy-token");

    role === "vendor" ? navigate("/vendor") : navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{isSignup ? "Create account" : "Welcome back!"}</h2>

        <p>
          {isSignup
            ? "Sign up to start your journey"
            : "Please login to your account"}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <div className="name-row">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>
          )}

          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          {isSignup && (
            <div className="terms">
              <input type="checkbox" required />
              <span>
                I agree to the <b>Terms</b> & <b>Privacy Policy</b>
              </span>
            </div>
          )}

          <button className="auth-btn" type="submit">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        {/* SOCIAL LOGIN (INSIDE CARD) */}
        <div className="social-divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <button className="social-btn apple">
            <img src={appleIcon} alt="Apple" />
          </button>

          <button className="social-btn google">
            <img src={googleIcon} alt="Google" />
          </button>

          <button className="social-btn facebook">
            <img src={facebookIcon} alt="Facebook" />
          </button>
        </div>

        {/* TOGGLE */}
        <div className="auth-footer">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsSignup(false)}>Login</span>
            </>
          ) : (
            <>
              First time here?{" "}
              <span onClick={() => setIsSignup(true)}>Create account</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
