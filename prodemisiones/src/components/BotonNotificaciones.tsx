"use client";

import { useEffect, useState } from "react";
import { Bell, BellRing, CheckCircle2 } from "lucide-react";
import { supabase } from "../lib/supabase";

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default function BotonNotificaciones() {
  const [estado, setEstado] = useState<
    "cargando" | "no_soportado" | "ios_instalar" | "pendiente" | "activo" | "bloqueado"
  >("cargando");
  const [procesando, setProcesando] = useState(false);

  useEffect(() => {
    const verificarEstado = async () => {
      const esIOS =
        /iPad|iPhone|iPod/.test(navigator.userAgent) &&
        !(window as unknown as { MSStream?: unknown }).MSStream;
      const esStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as unknown as { standalone?: boolean }).standalone === true;

      if (esIOS && !esStandalone) {
        setEstado("ios_instalar");
        return;
      }

      if (
        typeof window === "undefined" ||
        !("serviceWorker" in navigator) ||
        !("PushManager" in window) ||
        !("Notification" in window)
      ) {
        setEstado("no_soportado");
        return;
      }

      if (Notification.permission === "denied") {
        setEstado("bloqueado");
        return;
      }

      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        if (sub && Notification.permission === "granted") {
          setEstado("activo");
        } else {
          setEstado("pendiente");
        }
      } catch {
        setEstado("pendiente");
      }
    };

    verificarEstado();
  }, []);

  const activarNotificaciones = async () => {
    setProcesando(true);
    try {
      const permiso = await Notification.requestPermission();
      if (permiso !== "granted") {
        setEstado(permiso === "denied" ? "bloqueado" : "pendiente");
        return;
      }

      const vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!vapidKey) {
        alert("Falta configurar la clave pública VAPID.");
        return;
      }

      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidKey),
      });

      const subJson = sub.toJSON();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user && subJson.endpoint && subJson.keys?.p256dh && subJson.keys?.auth) {
        await supabase.from("suscripciones_push").upsert(
          {
            usuario_id: user.id,
            endpoint: subJson.endpoint,
            p256dh: subJson.keys.p256dh,
            auth: subJson.keys.auth,
          },
          { onConflict: "endpoint" }
        );
      }

      setEstado("activo");
    } catch (error) {
      console.error("Error al suscribir notificaciones:", error);
      alert("No se pudieron activar las notificaciones en este dispositivo.");
    } finally {
      setProcesando(false);
    }
  };

  if (estado === "cargando" || estado === "no_soportado") return null;

  if (estado === "ios_instalar") {
    return (
      <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 flex items-center gap-2.5">
        <Bell className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>¿Usás iPhone?</strong> Tocá{" "}
          <strong>Compartir $\rightarrow$ Agregar a inicio</strong> y abrí la
          app desde el ícono para recibir alertas de partidos y puntajes.
        </span>
      </div>
    );
  }

  if (estado === "bloqueado") {
    return (
      <div className="mb-4 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-xs text-slate-400">
        🔕 Notificaciones bloqueadas en el navegador. Habilitalas desde el
        candado de la barra de direcciones para recibir alertas de fechas.
      </div>
    );
  }

  if (estado === "activo") {
    return (
      <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        Alertas activadas en este dispositivo
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-xl border border-emerald-500/40 bg-slate-800/90 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="bg-emerald-500/15 p-2 rounded-lg text-emerald-400 shrink-0">
          <BellRing className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">
            Activá las alertas de Prode Misiones
          </p>
          <p className="text-xs text-slate-400">
            Te avisamos al celu cuando cargamos nuevos partidos, cierran las
            fechas o se actualizan los puntajes.
          </p>
        </div>
      </div>
      <button
        onClick={activarNotificaciones}
        disabled={procesando}
        className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-xs px-4 py-2.5 rounded-lg transition-colors shrink-0 disabled:opacity-50"
      >
        {procesando ? "Activando..." : "Activar avisos"}
      </button>
    </div>
  );
}