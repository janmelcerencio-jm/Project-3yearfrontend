import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // Or wherever you store your session
  
  if (!token) {
    // If no token, send them back to login
    return <Navigate to="/login" replace />;
  }

  return children;
};
export default ProtectedRoute;