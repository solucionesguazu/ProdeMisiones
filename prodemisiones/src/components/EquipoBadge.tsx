"use client";

import { useState } from "react";
import { obtenerInfoEquipo } from "../lib/equipos";

interface EquipoBadgeProps {
  nombre: string;
  lado?: "local" | "visitante";
  soloSigla?: boolean;
}

export default function EquipoBadge({
  nombre,
  lado = "local",
  soloSigla = false,
}: EquipoBadgeProps) {
  const [errorCarga, setErrorCarga] = useState(false);
  const { sigla, escudo } = obtenerInfoEquipo(nombre);
  const mostrarSubtituloSigla =
    !soloSigla && nombre.trim().toUpperCase() !== sigla.toUpperCase();

  const visualEscudo =
    !escudo || errorCarga ? (
      <div
        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center shrink-0 text-[10px] font-extrabold text-emerald-400 select-none"
        title={nombre}
      >
        {sigla}
      </div>
    ) : (
      <img
        src={encodeURI(escudo)}
        alt={`Escudo ${nombre}`}
        onError={() => setErrorCarga(true)}
        className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0 select-none"
      />
    );

  const textoEquipo = (
    <div
      className={`flex flex-col leading-tight min-w-0 ${
        lado === "local" ? "items-end text-right" : "items-start text-left"
      }`}
    >
      <span className="font-extrabold text-xs sm:text-sm text-white tracking-wide truncate max-w-full">
        {soloSigla ? (
          sigla
        ) : (
          <>
            <span className="sm:hidden">{sigla}</span>
            <span className="hidden sm:inline">{nombre}</span>
          </>
        )}
      </span>
      {mostrarSubtituloSigla && (
        <span className="hidden sm:inline text-[10px] font-bold text-slate-400 tracking-widest">
          {sigla}
        </span>
      )}
    </div>
  );

  if (lado === "visitante") {
    return (
      <div
        className="flex items-center justify-start gap-2 min-w-0"
        title={nombre}
      >
        {visualEscudo}
        {textoEquipo}
      </div>
    );
  }

  return (
    <div
      className="flex items-center justify-end gap-2 min-w-0"
      title={nombre}
    >
      {textoEquipo}
      {visualEscudo}
    </div>
  );
}