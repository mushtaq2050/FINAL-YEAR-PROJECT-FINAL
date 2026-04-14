import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">Genome Annotation Portal</h2>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/upload">Upload</Link></li>
        <li><Link to="/results">Results</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}