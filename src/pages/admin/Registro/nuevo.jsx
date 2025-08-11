import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../../../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function NuevoRegistro() {
  const navigate = useNavigate();
  const [orden, setOrden] = useState(100000);
  const [placaError, setPlacaError] = useState("");
  const [registroGuardado, setRegistroGuardado] = useState(false);
  const [enviando, setEnviando] = useState(false);


  const [formData, setFormData] = useState({
    orden: 100000,
    cedula: "",
    nombre: "",
    telefono: "",
    referencia: "Eco deluxe",
    placa: "",
    ingreso: "",
    salida: "Pendiente",
    estado: "Espera para revisión",
    entrada: "",
    modificacion: "",
  });

  useEffect(() => {
    const fetchOrden = async () => {
      const querySnapshot = await getDocs(collection(db, "Guias"));
      const ordenes = querySnapshot.docs
        .map(doc => doc.data()["id-motos"])
        .filter(o => !isNaN(o));
      const maxOrden = ordenes.length ? Math.max(...ordenes) + 1 : 100000;
      setOrden(maxOrden);
      setFormData((prev) => ({ ...prev, orden: maxOrden }));
    };
    fetchOrden();
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "placa") {
      let input = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (input.length > 6) input = input.slice(0, 6);

      let placaFormateada = input;
      if (input.length > 3) {
        placaFormateada = input.slice(0, 3) + "-" + input.slice(3);
      }

      const isLengthValid = placaFormateada.length === 7;
      const esValida = /^[A-Z]{3}-\d{2}[A-Z]$/.test(placaFormateada);

      setFormData({ ...formData, placa: placaFormateada });

      if (isLengthValid && !esValida) {
        setPlacaError("Formato inválido. Usa AAA-12B");
      } else {
        setPlacaError("");
      }

      return;
    }

    setFormData({ ...formData, [name]: value });
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (placaError || enviando) return;

    setEnviando(true); // ⛔ Desactiva el botón inmediatamente

    try {
      await addDoc(collection(db, "Guias"), {
        "id-motos": formData.orden,
        "cedula": formData.cedula,
        "nombre": formData.nombre,
        "telefono": formData.telefono,
        "referencia": formData.referencia,
        "placa": formData.placa,
        "fecha-ingreso": formData.ingreso,
        "fecha-salida": formData.salida,
        "estado": formData.estado,
        "nota-entrada": formData.entrada,
        "nota-salida": formData.modificacion,
      });

      alert("✅ Registro guardado correctamente.");
      setRegistroGuardado(true);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      console.error("Error al guardar en Firebase:", error);
    } finally {
      setTimeout(() => {
        setEnviando(false); // ✅ Reactiva el botón después de 5 segundos
      }, 5000);
    }
  };


  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Nuevo Registro</h1>

      {registroGuardado && (
        <div className="bg-green-200 text-green-800 px-4 py-2 rounded mb-4">
          Registro guardado correctamente.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold">Número de orden</label>
          <input
            type="text"
            name="orden"
            value={formData.orden}
            readOnly
            className="w-full border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-semibold">Cédula</label>
          <input
            type="text"
            name="cedula"
            value={formData.cedula}
            onChange={handleChange}
            required
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Nombre</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Teléfono</label>
          <input
            type="text"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            required
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Referencia moto</label>
          <select
            name="referencia"
            value={formData.referencia}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          >
            {["Eco deluxe", "Eco 100", "Hunk 125", "Hunk 150", "Hunk 160", "Hunk 160 4v", "Ignitor", "Xpulse"].map((ref) => (
              <option key={ref} value={ref}>{ref}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Placa</label>
          <input
            type="text"
            name="placa"
            value={formData.placa}
            onChange={handleChange}
            required
            className={`w-full border px-4 py-2 rounded ${placaError ? 'border-red-500' : ''}`}
          />
          {placaError && <p className="text-red-500 text-sm mt-1">{placaError}</p>}
        </div>

        <div>
          <label className="block font-semibold">Fecha de ingreso</label>
          <input
            type="date"
            name="ingreso"
            value={formData.ingreso}
            onChange={handleChange}
            required
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Fecha de salida</label>
          <input
            type="text"
            value="fecha-salida"
            readOnly
            className="w-full border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-semibold">Estado</label>
          <select
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          >
            {["Espera para revisión", "En revisión", "Diagnostico", "Pendiente por repuestos", "Reparación", "En prueba", "Lista para entrega"].map((estado) => (
              <option key={estado} value={estado}>{estado}</option>
            ))}
          </select>
        </div>

        <div>
          <textarea
            name="entrada"
            value={formData.entrada}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
            rows={4}
          />
        </div>

        <div>
          <label className="block font-semibold">Descripción de modificación (por ahora vacía)</label>
          <input
            type="text"
            name="nota-salida"
            value=""
            readOnly
            className="w-full border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <button
          type="submit"
          className={`bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 ${
            placaError || formData.placa.length !== 7 || enviando ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          disabled={!!placaError || formData.placa.length !== 7 || enviando}
        >
          {enviando ? "Guardando..." : "Guardar registro"}
        </button>


      </form>
    </div>
  );
}
