type Props = {
    id: number;
    pedido_id: number;
    fecha_emision: string;
    total: number;
    estado: string;
};

export default function FacturaItem({
    id,
    pedido_id,
    fecha_emision,
    total,
    estado,
}: Props) {
    return (
    <li>
      <strong>ID:</strong> {id} -{" "}
      <strong>Pedido:</strong> {pedido_id} -{" "}
      <strong>Fecha:</strong> {fecha_emision} -{" "}
      <strong>Total:</strong> ${total} -{" "}
      <strong>Estado:</strong> {estado}
    </li>
    );
}
