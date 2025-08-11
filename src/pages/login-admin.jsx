import React, { useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();


  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const querySnapshot = await getDocs(collection(db, "Admin"));
      let encontrado = false;

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        console.log("Documento leído:", data);
        
        if (data.usuario === usuario.trim() && String(data.contraseña) === contraseña.trim()) {
          encontrado = true;
        }
      });

      if (encontrado) {
        sessionStorage.setItem("isAdminLogged", "true");
        navigate("/dashboard");
      } else {
        setError("Usuario o contraseña incorrectos");
        console.log(encontrado);
      }
    } catch (err) {
      console.error("Error al verificar el login:", err);
      setError("Hubo un problema al conectarse");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Iniciar sesión</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Ingresar
          </button>
        </form>
        {error && (
          <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
        )}
      </div>
    </div>
  );
}
