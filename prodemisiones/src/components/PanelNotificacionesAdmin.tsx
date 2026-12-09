"use client";

import { useState } from "react";
import { Bell, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { supabase } from "../lib/supabase";

const PLANTILLAS = [
  {
    etiqueta: "⚽ Nuevos partidos",
    title: "¡Nuevos partidos cargados! ⚽",
    body: "Ya podés entrar a Prode Misiones y cargar tus pronósticos de la nueva fecha.",
    url: "/dashboard",
  },
  {
    etiqueta: "📊 Puntajes actualizados",
    title: "¡Tabla actualizada! 📊",
    body: "Ya cargamos los resultados oficiales. Entrá a mirar cómo quedaste en el ranking.",
    url: "/dashboard",
  },
  {
    etiqueta: "⏰ Cierre de fecha",
    title: "¡Última llamada para jugar! ⏰",
    body: "En minutos arranca el primer partido y se bloquean los pronósticos. ¡No te duermas!",
    url: "/dashboard",
  },
  {
    etiqueta: "🎁 Novedades / Sorteo",
    title: "¡Novedades en Prode Misiones! 🔥",
    body: "Tenemos anuncios nuevos en la plataforma. Entrá ahora a enterarte.",
    url: "/dashboard",
  },
];

export default function PanelNotificacionesAdmin() {
  const [title, setTitle] = useState(PLANTILLAS[0].title);
  const [body, setBody] = useState(PLANTILLAS[0].body);
  const [url, setUrl] = useState("/dashboard");
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const enviarNotificacion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const confirmar = window.confirm(
      `¿Enviar esta notificación push a todos los celulares suscriptos?\n\n"${title}"\n${body}`
    );
    if (!confirmar) return;

    setEnviando(true);
    setResultado(null);
    setError(null);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        setError("Sesión expirada. Volvé a iniciar sesión.");
        return;
      }

      const res = await fetch("/api/push/enviar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ title, body, url }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Error al enviar notificaciones");
        return;
      }

      setResultado(
        `Notificación enviada a ${data.enviados} de ${data.total} dispositivos activos.`
      );
    } catch {
      setError("Error de conexión al intentar enviar.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-8">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="bg-emerald-500/15 p-2 rounded-lg text-emerald-400">
          <Bell className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">
            Notificaciones Push al Celular
          </h2>
          <p className="text-xs text-slate-400">
            Avisá al instante a todos los jugadores que instalaron la app
          </p>
        </div>
      </div>

      {/* Botones rápidos de plantilla */}
      <div className="flex flex-wrap gap-2 mb-4">
        {PLANTILLAS.map((item) => (
          <button
            key={item.etiqueta}
            type="button"
            onClick={() => {
              setTitle(item.title);
              setBody(item.body);
              setUrl(item.url);
              setResultado(null);
              setError(null);
            }}
            className="text-xs bg-slate-900 hover:bg-slate-700 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            {item.etiqueta}
          </button>
        ))}
      </div>

      <form onSubmit={enviarNotificacion} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Título del aviso
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={65}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Pantalla al tocar
            </label>
            <select
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="/dashboard">Tablero (/dashboard)</option>
              <option value="/reglas">Reglas (/reglas)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Mensaje
          </label>
          <textarea
            rows={2}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={180}
            required
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {resultado && (
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{resultado}</span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3.5 py-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-sm px-5 py-2.5 rounded-lg transition-colors disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          {enviando
            ? "Enviando notificaciones..."
            : "Enviar notificación a todos"}
        </button>
      </form>
    </section>
  );
}