import React from "react";
import "./App.css";
import "./index.css";

import UserPage from "./pages/user-page";
import Login from "./pages/login-admin";
import Dashboard from "./pages/admin/dashboard";
import Seguimiento from "./pages/user/seguimiento";
import PrivateRoute from "./pages/components/privateRouter";
import NuevoRegistro from "./pages/admin/Registro/nuevo";
import HistorialRegistros from "./pages/admin/Registro/historial";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserPage />} />
        <Route path="/user" element={<UserPage />} />
        <Route path="/admin" element={<Login />} />
        <Route path="/seguimiento/:numero" element={<Seguimiento />} />

        {/* Rutas anidadas bajo el dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >
          <Route
            index
            element={
              <div className="flex flex-col justify-center items-center h-full text-center">
                <h1 className="text-3xl font-bold">Bienvenido al Dashboard</h1>
                <p className="mt-2 text-gray-600">Selecciona una opción del menú.</p>
              </div>
            }
          />
          <Route path="nuevo" element={<NuevoRegistro />} />
          <Route path="historial" element={<HistorialRegistros />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
