import { useState } from "react";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/SigninPage";
import Dashboard from "./pages/Dashboard";
import { useEffect } from "react";
import { getCurrentUser, logout } from "./services/authService";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import MyEntries from "./pages/MyEntries";
import CreateEntry from "./pages/CreateEntry";
import Admin from "./pages/Admin";
import IsAdmin from "./components/IsAdmin";
function App() {
      const something = useAuth()
      console.log(something)
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/my-entries" element={<ProtectedRoute><MyEntries /></ProtectedRoute>} />
        <Route path="/entries/create" element={<ProtectedRoute><CreateEntry /></ProtectedRoute>} />
        <Route path="/entries" element={<MyEntries />} />
        <Route path="/admin" element={<IsAdmin><Admin /></IsAdmin>} />
      </Routes>
    </div>
  );
}

export default App;
