import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function IsAdmin({ children }) {
  const { loading, user } = useAuth();

  console.log('is admin component', user)

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return <Navigate to="/sign-in" />;
  }

  if (user.user.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default IsAdmin;
