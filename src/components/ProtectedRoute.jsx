import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  children,
  role,
}) {

  const token = localStorage.getItem(
    "token"
  );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // BELUM LOGIN
  if (!token) {

    return <Navigate to="/login" />;
  }

  // ROLE TIDAK SESUAI
  if (role && user.role !== role) {

    return <Navigate to="/" />;
  }

  return children;
}