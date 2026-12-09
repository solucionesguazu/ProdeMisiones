import { NextResponse } from "next/server";
import { setVapidDetails, sendNotification } from "web-push";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!;
    const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY!;
    const vapidSubject =
      process.env.VAPID_SUBJECT || "mailto:prodemisiones@gmail.com";

    // 1. Verificar que quien llama es el administrador
    const supabaseUsuario = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: esAdmin, error: errorAdmin } =
      await supabaseUsuario.rpc("es_admin");

    if (errorAdmin || !esAdmin) {
      return NextResponse.json(
        { error: "Acceso exclusivo para administradores" },
        { status: 403 }
      );
    }

    const { title, body, url } = await request.json();
    if (!title || !body) {
      return NextResponse.json(
        { error: "Completá el título y el mensaje" },
        { status: 400 }
      );
    }

    setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);

    // 2. Obtener todos los dispositivos suscriptos
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
    const { data: suscripciones, error: errorFetch } = await supabaseAdmin
      .from("suscripciones_push")
      .select("id, endpoint, p256dh, auth");

    if (errorFetch) {
      return NextResponse.json({ error: errorFetch.message }, { status: 500 });
    }

    if (!suscripciones || suscripciones.length === 0) {
      return NextResponse.json({ enviados: 0, eliminados: 0, total: 0 });
    }

    const payload = JSON.stringify({
      title,
      body,
      url: url || "/dashboard",
    });

    let enviados = 0;
    const idsVencidos: string[] = [];

    await Promise.allSettled(
      suscripciones.map(async (sub) => {
        try {
          await sendNotification(
            {
              endpoint: sub.endpoint,
              keys: {
                p256dh: sub.p256dh,
                auth: sub.auth,
              },
            },
            payload
          );
          enviados++;
        } catch (err: unknown) {
          const statusCode = (err as { statusCode?: number })?.statusCode;
          // Si el usuario desinstaló la app o revocó permisos, limpiamos el token
          if (statusCode === 404 || statusCode === 410) {
            idsVencidos.push(sub.id);
          }
        }
      })
    );

    if (idsVencidos.length > 0) {
      await supabaseAdmin
        .from("suscripciones_push")
        .delete()
        .in("id", idsVencidos);
    }

    return NextResponse.json({
      enviados,
      eliminados: idsVencidos.length,
      total: suscripciones.length,
    });
  } catch (error) {
    console.error("Error enviando push:", error);
    return NextResponse.json(
      { error: "Error interno al enviar notificaciones" },
      { status: 500 }
    );
  }
}