import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { apiFetch } from "@/lib/api";
import toast from "react-hot-toast";

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await apiFetch("/me");

        if (!response.ok) {
          throw new Error("Unauthorized");
        }
        const result = await response.json();
        // console.log(result.user.name);
        sessionStorage.setItem('userLogin', result.user.name)

        setIsAuthenticated(true);
      } catch (error) {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuthenticated === null) {
    return <div>Memeriksa autentikasi...</div>;
  }

  if (!isAuthenticated) {
    toast.error("Tidak terautentikasi, redirect ke login");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
