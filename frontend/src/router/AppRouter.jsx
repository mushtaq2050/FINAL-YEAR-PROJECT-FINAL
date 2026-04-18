import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import UploadGenome from "../pages/UploadGenome";
import AnalysisStatus from "../pages/AnalysisStatus";
import Results from "../pages/Results";
import Profile from "../pages/Profile";
import ProtectedRoute from "../components/ProtectedRoute";
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/upload"
  element={
    <ProtectedRoute>
      <UploadGenome />
    </ProtectedRoute>
  }
/>

<Route
  path="/status"
  element={
    <ProtectedRoute>
      <AnalysisStatus />
    </ProtectedRoute>
  }
/>

<Route
  path="/results"
  element={
    <ProtectedRoute>
      <Results />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}