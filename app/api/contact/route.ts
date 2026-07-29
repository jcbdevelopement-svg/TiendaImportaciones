import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, email, phone, message } = body;
    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: "Supabase no está configurado" }, { status: 503 });
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/contact_requests`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: String(name).slice(0, 120),
        company: String(company || "").slice(0, 160),
        email: String(email).slice(0, 180),
        phone: String(phone).slice(0, 80),
        message: String(message).slice(0, 2000),
        source: "jcb-development-web",
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Supabase contact error", response.status, detail);
      return NextResponse.json({ error: "No se pudo guardar la consulta" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }
}
