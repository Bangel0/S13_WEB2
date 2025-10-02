export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const res = await fetch(
      `https://<tu-subdominio>.mockapi.io/api/v1/facturas/${params.id}`
    );
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: "Error al obtener factura" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const res = await fetch(
      `https://<tu-subdominio>.mockapi.io/api/v1/facturas/${params.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: "Error al actualizar factura" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await fetch(
      `https://<tu-subdominio>.mockapi.io/api/v1/facturas/${params.id}`,
      { method: "DELETE" }
    );
    return Response.json({ message: "Factura eliminada" });
  } catch (error) {
    return Response.json({ error: "Error al eliminar factura" }, { status: 500 });
  }
}
