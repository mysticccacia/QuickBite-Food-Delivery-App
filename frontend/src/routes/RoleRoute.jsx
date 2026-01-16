import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const RoleRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();
  

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/" replace />;

  
  return allowedRoles.includes(user.role)
    ? <Outlet />
    : <Navigate to="/unauthorized" replace />;
};

export default RoleRoute;
