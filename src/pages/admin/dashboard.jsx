import { Link, Outlet } from "react-router-dom";

export default function Dashboard() {
  
  
  const handleLogout = () => {
    sessionStorage.removeItem("isAdminLogged");
    window.location.href = "/admin"; // más confiable que navigate si ya no estás en un hook
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-red-800 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Panel de control</h2>
        <nav className="flex flex-col space-y-4">
          <Link to="nuevo" className="hover:underline">Crear nuevo registro</Link>
          <Link to="historial" className="hover:underline">Historial de registros</Link>
          <button
            onClick={handleLogout}
            className="mt-8 text-sm text-white  -400 hover:text-red-600"
          >
            Cerrar sesión
          </button>
        </nav>
      </aside>

      {/* Contenido dinámico */}
      <main className="flex-1 p-6 overflow-y-auto bg-white">
        <Outlet />
      </main>
    </div>
  );
}
