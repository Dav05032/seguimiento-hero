// Seguimiento.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";


export default function Seguimiento() {
  const { numero } = useParams(); // ID del documento
  const [guia, setGuia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  const fetchGuia = async () => {
    try {
      const q = query(collection(db, "Guias"), where("id-motos", "==", Number(numero)));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const data = querySnapshot.docs[0].data();
        setGuia(data);
      } else {
        setError("No se encontró información para esta guía.");
      }
    } catch (err) {
      console.error("Error obteniendo la guía:", err);
      setError("Hubo un error al obtener los datos.");
    } finally {
      setLoading(false);
    }
  };

  fetchGuia();
}, [numero]);

  if (loading) return <div className="p-8 text-center">Cargando...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  const Campo = ({ titulo, valor }) => (
  <div className="bg-gray-50 p-4 rounded-lg shadow-sm border border-gray-100">
    <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wide">{titulo}</p>
    <p className="text-sm font-semibold break-words">{valor ? String(valor) : "—"}</p>
  </div>
  );

  return (
<div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
  <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">Detalles de la Guía</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800">
    {/* Orden personalizado */}
    <Campo titulo="Número de guía" valor={guia["id-motos"]} />
    <Campo titulo="Nombre" valor={guia["nombre"]} />
    <Campo titulo="Cédula" valor={guia["cedula"]} />
    <Campo titulo="Teléfono" valor={guia["telefono"]} />
    <Campo titulo="Placa" valor={guia["placa"]} />
    <Campo titulo="Tipo de moto" valor={guia["referencia"]} />
    <Campo titulo="Estado" valor={guia["estado"]} />
    <Campo titulo="Fecha de entrada" valor={guia["fecha-ingreso"]} />
    <Campo titulo="Fecha de salida" valor={guia["fecha-salida"]} />
    <Campo titulo="Nota de entrada" valor={guia["nota-entrada"]} />
    <Campo titulo="Nota de salida" valor={guia["nota-salida"]} />
  </div>
</div>


  );
}
