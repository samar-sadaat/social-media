import { Navigate } from "react-router-dom";

// import { getToken } from "../utills/auth";

const GuestRoute = ({ children }) => {
  const token = localStorage.getItem('id');
  if (token) {
    return <Navigate to="/userdashboard" replace />;
  }
  return children;
};
export default GuestRoute;