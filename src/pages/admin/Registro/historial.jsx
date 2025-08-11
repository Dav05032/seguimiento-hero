import React, { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

export default function HistorialRegistros() {
  const [registros, setRegistros] = useState([]);
  const [registroSeleccionado, setRegistroSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const registrosPorPagina = 5;
  

  useEffect(() => {
    const fetchRegistros = async () => {
      const querySnapshot = await getDocs(collection(db, "Guias"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Ordenar por 'id-motos' de forma descendente
      data.sort((a, b) => {
        const idA = parseInt(a["id-motos"], 10);
        const idB = parseInt(b["id-motos"], 10);
        return idB - idA;
      });

      setRegistros(data);
      setLoading(false);
    };

    fetchRegistros();
  }, []);

  const handleChange = (e, field) => {
    setRegistroSeleccionado({
      ...registroSeleccionado,
      [field]: e.target.value,
    });
  };

  const handleGuardar = async () => {
    try {
      const ref = doc(db, "Guias", registroSeleccionado.id);
      await updateDoc(ref, {
        "cedula": registroSeleccionado["cedula"],
        "nombre": registroSeleccionado["nombre"],
        "telefono": registroSeleccionado["telefono"],
        "placa": registroSeleccionado["placa"],
        "referencia": registroSeleccionado["referencia"],
        "fecha-ingreso": registroSeleccionado["fecha-ingreso"],
        "fecha-salida": registroSeleccionado["fecha-salida"],
        "nota-salida": registroSeleccionado["nota-salida"] || "",
        "estado": registroSeleccionado["estado"],
      });

      setRegistros((prevRegistros) =>
        prevRegistros.map((r) =>
          r.id === registroSeleccionado.id ? registroSeleccionado : r
        )
      );

      alert("Registro actualizado");
      setRegistroSeleccionado(null);
    } catch (err) {
      console.error("Error actualizando:", err);
      alert("Error al guardar");
    }
  };

  const indiceUltimo = paginaActual * registrosPorPagina;
  const indicePrimero = indiceUltimo - registrosPorPagina;
  const registrosPagina = registros.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(registros.length / registrosPorPagina);

  const siguientePagina = () => {
    if (paginaActual < totalPaginas) setPaginaActual(paginaActual + 1);
  };

  const paginaAnterior = () => {
    if (paginaActual > 1) setPaginaActual(paginaActual - 1);
  };

  if (loading) return <p className="text-center mt-8">Cargando registros...</p>;

  return (
    <div className="max-w-6xl mx-auto p-2">
      <h1 className="text-3xl font-bold mb-9 text-center">Historial de registros</h1>

      {!registroSeleccionado && (
        <>
          <div className="space-y-1">
            {registrosPagina.map((registro) => (
              <div
                key={registro.id}
                onClick={() => setRegistroSeleccionado(registro)}
                className="cursor-pointer border border-gray-200 rounded-lg px-1 py-3 shadow hover:bg-gray-100 transition"
              >
                <p><strong>Orden:</strong> {registro["id-motos"]}</p>
                <p><strong>Nombre:</strong> {registro["nombre"]}</p>
                <p><strong>Placa:</strong> {registro["placa"]}</p>
                <p>
                  <strong>Estado:</strong>{" "}
                  <span className={`font-medium ${
                    registro["estado"] === "Espera para revisión"
                      ? "text-red-600"
                      : registro["estado"] === "Entregada"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}>
                    {registro["estado"] || "—"}
                  </span>
                </p>
              </div>
            ))}
          </div>

          {totalPaginas > 1 && (
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={paginaAnterior}
                disabled={paginaActual === 1}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Anterior
              </button>
              <span className="text-sm mt-2">Página {paginaActual} de {totalPaginas}</span>
              <button
                onClick={siguientePagina}
                disabled={paginaActual === totalPaginas}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}

      {registroSeleccionado && (
        <div className="bg-white mt-8 p-6 rounded-xl border shadow space-y-4">
          <h2 className="text-xl font-semibold text-center mb-4">Editar Registro</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">

            {/* ID-motos (NO editable) */}
            <div>
              <label className="text-xs font-medium text-gray-500">Orden</label>
              <p className="text-sm font-semibold mt-1">{registroSeleccionado["id-motos"]}</p>
            </div>

            {/* Nombre */}
            <div>
              <label className="text-xs font-medium text-gray-500">Nombre</label>
              <input
                type="text"
                value={registroSeleccionado["nombre"]}
                onChange={(e) => handleChange(e, "nombre")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>

            {/* Cédula */}
            <div>
              <label className="text-xs font-medium text-gray-500">Cédula</label>
              <input
                type="text"
                value={registroSeleccionado["cedula"]}
                onChange={(e) => handleChange(e, "cedula")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>

            {/* Teléfono */}
            <div>
              <label className="text-xs font-medium text-gray-500">Teléfono</label>
              <input
                type="text"
                value={registroSeleccionado["telefono"]}
                onChange={(e) => handleChange(e, "telefono")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>

            {/* Placa */}
            <div>
              <label className="text-xs font-medium text-gray-500">Placa</label>
              <input
                type="text"
                value={registroSeleccionado["placa"]}
                onChange={(e) => handleChange(e, "placa")}
                className="mt-1 w-full border rounded px-3 py-2 uppercase"
              />
            </div>

            {/* Referencia */}
            <div>
              <label className="text-xs font-medium text-gray-500">Referencia moto</label>
              <select
                value={registroSeleccionado["referencia"]}
                onChange={(e) => handleChange(e, "referencia")}
                className="mt-1 w-full border rounded px-3 py-2"
              >
                {[
                  "Eco deluxe",
                  "Eco 100",
                  "Hunk 125",
                  "Hunk 150",
                  "Hunk 160",
                  "Hunk 160 4v",
                  "Ignitor",
                  "Xpulse"
                ].map((ref) => (
                  <option key={ref} value={ref}>{ref}</option>
                ))}
              </select>
            </div>

            {/* Fecha ingreso */}
            <div>
              <label className="text-xs font-medium text-gray-500">Fecha ingreso</label>
              <input
                type="date"
                value={registroSeleccionado["fecha-ingreso"]}
                onChange={(e) => handleChange(e, "fecha-ingreso")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>

            {/* Fecha salida */}
            <div>
              <label className="text-xs font-medium text-gray-500">Fecha salida</label>
              <input
                type="date"
                value={registroSeleccionado["fecha-salida"] === "Pendiente" ? "" : registroSeleccionado["fecha-salida"]}
                onChange={(e) => handleChange(e, "fecha-salida")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>

            {/* Estado */}
            <div>
              <label className="text-xs font-medium text-gray-500">Estado</label>
              <select
                value={registroSeleccionado["estado"]}
                onChange={(e) => handleChange(e, "estado")}
                className="mt-1 w-full border rounded px-3 py-2"
              >
                <option value="Espera para revisión">Espera para revisión</option>
                <option value="Reparación en curso">Reparación en curso</option>
                <option value="Lista para entrega">Lista para entrega</option>
                <option value="Entregada">Entregada</option>
              </select>
            </div>

            {/* Nota salida */}
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-gray-500">Nota de entrada</label>
              <textarea
                rows={3}
                value={registroSeleccionado["nota-entrada"] || ""}
                onChange={(e) => handleChange(e, "nota-entrada")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>

            {/* Nota salida */}
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-gray-500">Nota de salida</label>
              <textarea
                rows={3}
                value={registroSeleccionado["nota-salida"] || ""}
                onChange={(e) => handleChange(e, "nota-salida")}
                className="mt-1 w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <button
              onClick={() => setRegistroSeleccionado(null)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
            >
              Volver a la lista
            </button>
            <button
              onClick={handleGuardar}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Guardar cambios
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
