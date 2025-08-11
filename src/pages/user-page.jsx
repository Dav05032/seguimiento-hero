import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Tracking() {
  const [guideNumber, setGuideNumber] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const idMotos = guideNumber.trim();

    if (!idMotos) {
      setError("Por favor ingresa un número de guía.");
      return;
    }

    try {
      const guiasRef = collection(db, "Guias");
      const q = query(guiasRef, where("id-motos", "==", Number(idMotos)));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError("No se encontró información para esta guía.");
        return;
      }

      const guia = querySnapshot.docs[0].data();
      navigate(`/seguimiento/${guia["id-motos"]}`);
    } catch (error) {
      console.error("Error al buscar la guía:", error);
      setError("Ocurrió un error al buscar la guía.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <form
    onSubmit={handleSubmit}
    className="bg-white p-6 rounded-2xl shadow-md w-80"
  >
    <h2 className="text-xl font-semibold mb-4 text-center">
      Consulta tu número de guía
    </h2>

    <input
      type="text"
      placeholder="Número de guía"
      value={guideNumber}
      onChange={(e) => setGuideNumber(e.target.value)}
      className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
      type="submit"
      className="w-full bg-red-600 text-white py-2 rounded hover:bg-blue-700 transition"
    >
      Buscar
    </button>

    {error && (
      <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
    )}
  </form>
</div>

  );
}

export default Tracking;
