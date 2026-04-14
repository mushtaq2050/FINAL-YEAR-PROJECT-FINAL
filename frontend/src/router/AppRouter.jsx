import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import UploadGenome from "../pages/UploadGenome";
import AnalysisStatus from "../pages/AnalysisStatus";
import Results from "../pages/Results";
import Profile from "../pages/Profile";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<UploadGenome />} />
      <Route path="/status" element={<AnalysisStatus />} />
      <Route path="/results" element={<Results />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}