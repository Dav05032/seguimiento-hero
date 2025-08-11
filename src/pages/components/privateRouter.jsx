import { Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function PrivateRoute({ children }) {
  const [isChecking, setIsChecking] = useState(true);
  const [isLogged, setIsLogged] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const logged = sessionStorage.getItem("isAdminLogged") === "true";
    setIsLogged(logged);
    setIsChecking(false);
  }, []);

  if (isChecking) {
    return <div className="text-center mt-10">Verificando sesión...</div>;
  }

  if (!isLogged) {
    return <Navigate to="/admin" replace state={{ from: location }} />;
  }

  return children;
}
