import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/SigninPage";
import Dashboard from "./pages/Dashboard";
import { useEffect } from "react";
import { getCurrentUser, logout } from "./services/authService";
import ProtectedRoute from "./components/ProtectedRoute";
import HootList from "./components/HootList/HootList";
import { useAuth } from "./context/AuthContext";
import { create, deleteHoot, index, update } from "./services/hootService";
import HootDetails from "./components/HootDetails/HootDetails";
import HootForm from "./components/HootForm/HootForm";
function App() {
  const { user, loading } = useAuth();
  const [hoots, setHoots] = useState([]);
  const navigate = useNavigate();

  const handleAddHoot = async (hootFormData) => {
    const newHoot = await create(hootFormData);
    setHoots([newHoot, ...hoots]);
    navigate("/hoots");
  };

  useEffect(() => {
    const fetchAllHoots = async () => {
      const hootsData = await index();
      setHoots(hootsData);

      // console log to verify
      console.log("hootsData:", hootsData);
    };
    if (user) fetchAllHoots();
  }, [user]);

  const handleDeleteHoot = async (hootId) => {
    const deletedHoot = await deleteHoot(hootId);
    // Filter state using deletedHoot._id:
    setHoots(hoots.filter((hoot) => hoot._id !== deletedHoot._id));
    navigate("/hoots");
  };

  const handleUpdateHoot = async (hootId, hootFormData) => {
    const updatedHoot = await update(hootId, hootFormData);
    setHoots(hoots.map((hoot) => (hootId === hoot._id ? updatedHoot : hoot)));
    navigate(`/hoots/${hootId}`);
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Dashboard /> : <Dashboard />} />
        {user ? (
          <>
            {/* Protected Routes (available only to signed-in users) */}
            <Route path="/hoots" element={<HootList hoots={hoots} />} />
            {/* Add this route! */}
            <Route
              path="/hoots/:hootId"
              element={<HootDetails handleDeleteHoot={handleDeleteHoot} />}
            />
            <Route
              path="/hoots/new"
              element={<HootForm handleAddHoot={handleAddHoot} />}
            />
            <Route
              path="/hoots/:hootId/edit"
              element={<HootForm handleUpdateHoot={handleUpdateHoot} />}
            />
          </>
        ) : (
          <>
            {/* Non-user Routes (available only to guests) */}
            <Route path="/sign-up" element={<SignupPage />} />
            <Route path="/sign-in" element={<SignInPage />} />
          </>
        )}
      </Routes>
    </>
  );
}

export default App;
