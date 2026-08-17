import { Navigate, useLocation } from "react-router-dom";
import { getUser } from "../utils/auth";

export default function Protected({ children, roles }) {
  const location = useLocation();
  const token = localStorage.getItem("cybershield_token");
  const user = getUser();

  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles?.length && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
