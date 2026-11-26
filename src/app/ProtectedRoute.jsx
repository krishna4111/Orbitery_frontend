import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";

const ProtectedRoute = () => {
  const authData = useSelector((state) => state.auth);

  if (!authData.isInitialized) {
    return <p>Loading....</p>;
  }

  if (authData.isAuthenticated) {
    return <Outlet />;
  } else {
    return <Navigate to="/auth/login" />;
  }
};

export default ProtectedRoute;
