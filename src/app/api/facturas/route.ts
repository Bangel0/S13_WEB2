export async function GET() {
  try {
    const res = await fetch("https://68dc77bd7cd1948060aa6277.mockapi.io/api/facturas/facturas");
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: "Error al obtener facturas" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const res = await fetch("https://68dc77bd7cd1948060aa6277.mockapi.io/api/facturas/facturas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return Response.json(data, { status: 201 });
  } catch (error) {
    return Response.json({ error: "Error al crear factura" }, { status: 500 });
  }
}


