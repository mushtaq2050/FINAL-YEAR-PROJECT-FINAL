import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login444">
      <div className="login-box">
        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">Access your GAP dashboard</p>

        <form className="login-form">
          <div className="login-form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="login-form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="login-footer-text">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}