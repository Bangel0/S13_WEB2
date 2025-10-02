"use client";
import { useEffect, useState } from "react";


type Factura = {
  id: string;
  pedido_id: number;
  fecha_emision: string;
  total: number;
  estado: "pendiente" | "pagada";
};

const FacturaForm = ({
  factura,
  onSubmit,
  onCancel,
  isEditing,
}: {
  factura: Partial<Factura>;
  onSubmit: (factura: Omit<Factura, "id">) => Promise<void>;
  onCancel: () => void;
  isEditing: boolean;
}) => {
  const [pedidoId, setPedidoId] = useState(factura.pedido_id?.toString() || "");
  const [fechaEmision, setFechaEmision] = useState(factura.fecha_emision || "");
  const [total, setTotal] = useState(factura.total?.toString() || "");
  const [estado, setEstado] = useState(factura.estado || "pendiente");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!pedidoId || !fechaEmision || !total) {
      setError("Todos los campos son obligatorios");
      return;
    }

    if (isNaN(Number(pedidoId)) || isNaN(Number(total))) {
      setError("El ID del pedido y el total deben ser números válidos");
      return;
    }

    const facturaData: Omit<Factura, "id"> = {
      pedido_id: Number(pedidoId),
      fecha_emision: fechaEmision,
      total: Number(total),
      estado: estado as "pendiente" | "pagada",
    };

    await onSubmit(facturaData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-sky-700 p-4 rounded shadow-md mb-6">
      <h2 className="text-lg font-semibold mb-3 text-white">
        {isEditing ? "✏️ Editar Factura" : "➕ Nueva Factura"}
      </h2>
      {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-2">{error}</p>}
      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          placeholder="Pedido ID"
          value={pedidoId}
          onChange={(e) => setPedidoId(e.target.value)}
          required
          className="border p-2 rounded bg-white text-black"
        />
        <input
          type="date"
          value={fechaEmision}
          onChange={(e) => setFechaEmision(e.target.value)}
          required
          className="border p-2 rounded bg-white text-black"
        />
        <input
          type="number"
          placeholder="Total"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
          required
          className="border p-2 rounded bg-white text-black"
        />
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value as "pendiente" | "pagada")}
          className="border p-2 rounded bg-white text-black"
        >
          <option value="pendiente">Pendiente</option>
          <option value="pagada">Pagada</option>
        </select>
      </div>
      <div className="flex space-x-2 mt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {isEditing ? "Actualizar" : "Crear"}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

const FacturaList = ({
  facturas,
  onEdit,
  onDelete,
}: {
  facturas: Factura[];
  onEdit: (factura: Factura) => void;
  onDelete: (id: string) => void;
}) => (
  <ul className="space-y-3">
    {facturas.map((f) => (
      <li
        key={f.id}
        className="p-3 border rounded flex justify-between items-center bg-cyan-800 shadow-sm text-white"
      >
        <div>
          <p>
            <strong>Pedido:</strong> {f.pedido_id} | <strong>Fecha:</strong>{" "}
            {new Date(f.fecha_emision).toLocaleDateString()} | <strong>Total:</strong> ${f.total} |{" "}
            <strong>Estado:</strong>{" "}
            <span
              className={`px-2 py-1 rounded text-sm ${
                f.estado === "pagada" ? "bg-green-300 text-green-700" : "bg-yellow-300 text-yellow-700"
              }`}
            >
              {f.estado}
            </span>
          </p>
        </div>
        <div className="space-x-2">
          <button
            onClick={() => onEdit(f)}
            className="bg-yellow-500 text-black px-3 py-1 rounded hover:bg-yellow-600"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(f.id)}
            className="bg-red-500 text-black px-3 py-1 rounded hover:bg-red-600"
          >
            Eliminar
          </button>
        </div>
      </li>
    ))}
  </ul>
);

export default function FacturasPage() {
  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editFactura, setEditFactura] = useState<Factura | null>(null);

  const fetchFacturas = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://68dc77bd7cd1948060aa6277.mockapi.io/api/facturas/facturas/");
      if (!res.ok) throw new Error("Error al cargar facturas");
      const data = await res.json();
      setFacturas(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacturas();
  }, []);


  const handleSubmit = async (factura: Omit<Factura, "id">) => {
    setError(null);
    setSuccess(null);

    try {
      if (editFactura) {
        const res = await fetch(`https://68dc77bd7cd1948060aa6277.mockapi.io/api/facturas/facturas/${editFactura.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(factura),
        });
        if (!res.ok) throw new Error("Error al actualizar la factura");
        setSuccess("Factura actualizada correctamente ✅");
        setEditFactura(null);
      } else {
        const res = await fetch("/api/facturas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(factura),
        });
        if (!res.ok) throw new Error("Error al crear la factura");
        setSuccess("Factura creada correctamente ✅");
      }
      fetchFacturas();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleEdit = (factura: Factura) => {
    setEditFactura(factura);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Seguro que deseas eliminar esta factura?")) return;

    try {
      const res = await fetch(`https://68dc77bd7cd1948060aa6277.mockapi.io/api/facturas/facturas/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error al eliminar la factura");
      setSuccess("Factura eliminada correctamente 🗑️");
      fetchFacturas();
    } catch (err: any) {
      setError(err.message);
    }
    console.log(handleDelete)
  };

  const handleCancelEdit = () => {
    setEditFactura(null);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-white">📑 Facturas</h1>

      {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-2">{error}</p>}
      {success && <p className="bg-green-100 text-green-700 p-2 rounded mb-2">{success}</p>}

      <FacturaForm
        factura={editFactura || {}}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
        isEditing={!!editFactura}
      />

      {loading ? (
        <p className="text-gray-500">Cargando facturas...</p>
      ) : facturas.length === 0 ? (
        <p className="text-gray-500">No hay facturas disponibles</p>
      ) : (
        <FacturaList facturas={facturas} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  );
}