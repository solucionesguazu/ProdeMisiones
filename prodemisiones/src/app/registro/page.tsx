"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function calcularEdad(fecha: string): number | null {
  if (!fecha) return null;
  const hoy = new Date();
  const nac = new Date(`${fecha}T00:00:00`);
  if (Number.isNaN(nac.getTime())) return null;
  let edad = hoy.getFullYear() - nac.getFullYear();
  const mes = hoy.getMonth() - nac.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nac.getDate())) {
    edad--;
  }
  return edad;
}

function traducirErrorRegistro(mensaje: string): string {
  const m = mensaje.toLowerCase();
  if (m.includes("user already registered")) {
    return "Ese correo electrónico ya está registrado. Probá iniciando sesión.";
  }
  if (m.includes("dni ya se encuentra registrado")) {
    return "Ese DNI ya está registrado en otra cuenta.";
  }
  if (m.includes("mayor de 18")) {
    return "Debés ser mayor de 18 años para participar en Prode Misiones.";
  }
  if (m.includes("password")) {
    return "La contraseña debe tener al menos 10 caracteres.";
  }
  if (m.includes("too many requests") || m.includes("rate limit")) {
    return "Demasiados intentos. Esperá unos minutos y volvé a probar.";
  }
  return "No se pudo completar el registro. Verificá los datos e intentá nuevamente.";
}

export default function Registro() {
  const [nombreApellido, setNombreApellido] = useState("");
  const [dni, setDni] = useState("");
  const [celular, setCelular] = useState("");
  const [localidad, setLocalidad] = useState("");
  const [direccion, setDireccion] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [aceptoReglas, setAceptoReglas] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRegistro = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombreApellido.trim();
    const dniLimpio = dni.replace(/\D/g, "");
    const celularLimpio = celular.trim();
    const localidadLimpia = localidad.trim();
    const direccionLimpia = direccion.trim();

    if (nombreLimpio.length < 3 || nombreLimpio.length > 60) {
      setError("Ingresá tu nombre y apellido completo (entre 3 y 60 caracteres).");
      return;
    }

    if (!/^\d{7,8}$/.test(dniLimpio)) {
      setError("Ingresá un DNI válido (7 u 8 números sin puntos).");
      return;
    }

    const soloDigitosCel = celularLimpio.replace(/\D/g, "");
    if (soloDigitosCel.length < 8 || soloDigitosCel.length > 15) {
      setError("Ingresá un número de celular válido (ej: 3764123456).");
      return;
    }

    if (localidadLimpia.length < 2 || localidadLimpia.length > 60) {
      setError("Ingresá tu localidad.");
      return;
    }

    if (direccionLimpia.length < 4 || direccionLimpia.length > 100) {
      setError("Ingresá tu dirección.");
      return;
    }

    const edad = calcularEdad(fechaNacimiento);
    if (edad === null || edad < 18 || edad > 110) {
      setError("Debés ser mayor de 18 años para participar en Prode Misiones.");
      return;
    }

    if (password.length < 10) {
      setError("La contraseña debe tener al menos 10 caracteres.");
      return;
    }

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (!aceptoReglas) {
      setError("Debés aceptar el Reglamento y confirmar que sos mayor de 18 años.");
      return;
    }

    setLoading(true);

    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
        data: {
          origen_registro: "web",
          nombre: nombreLimpio,
          dni: dniLimpio,
          celular: celularLimpio,
          localidad: localidadLimpia,
          direccion: direccionLimpia,
          fecha_nacimiento: fechaNacimiento,
        },
      },
    });

    if (signUpError) {
      setError(traducirErrorRegistro(signUpError.message));
    } else {
      setSuccess(true);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg">
        <Link
          href="/"
          className="inline-flex items-center text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver al inicio
        </Link>

        <div className="bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">
            Crear Cuenta
          </h2>
          <p className="text-slate-400 text-xs text-center mb-6">
            Completá tus datos reales para validar tu identidad y participación (+18).
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          {success ? (
            <div className="bg-emerald-500/10 border border-emerald-500 text-emerald-400 p-6 rounded-lg text-center space-y-3">
              <h3 className="font-bold text-lg">¡Cuenta creada con éxito!</h3>
              <p className="text-sm text-slate-300">
                Revisá tu bandeja de entrada (o carpeta de Spam) para confirmar tu correo electrónico y luego iniciá sesión.
              </p>
              <Link
                href="/login"
                className="inline-block bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-2.5 px-5 rounded-lg transition-colors text-sm"
              >
                Ir a Iniciar Sesión
              </Link>
            </div>
          ) : (
            <form onSubmit={handleRegistro} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Nombre y Apellido
                </label>
                <input
                  type="text"
                  maxLength={60}
                  value={nombreApellido}
                  onChange={(e) => setNombreApellido(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Ej: Juan Carlos Pérez"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    DNI (sin puntos)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={8}
                    value={dni}
                    onChange={(e) => setDni(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Ej: 35123456"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Fecha de Nacimiento (+18)
                  </label>
                  <input
                    type="date"
                    value={fechaNacimiento}
                    onChange={(e) => setFechaNacimiento(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors [color-scheme:dark]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Celular (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    maxLength={20}
                    value={celular}
                    onChange={(e) => setCelular(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Ej: 3764123456"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Localidad
                  </label>
                  <input
                    type="text"
                    maxLength={60}
                    value={localidad}
                    onChange={(e) => setLocalidad(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Ej: Posadas"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Dirección
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Ej: Av. Mitre 1234"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Contraseña (mín. 10)
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Mínimo 10 caracteres"
                    minLength={10}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Confirmar Contraseña
                  </label>
                  <input
                    type="password"
                    value={confirmarPassword}
                    onChange={(e) => setConfirmarPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Repetí tu contraseña"
                    minLength={10}
                    required
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={aceptoReglas}
                  onChange={(e) => setAceptoReglas(e.target.checked)}
                  className="mt-0.5 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                  required
                />
                <span>
                  Declaro bajo juramento ser mayor de 18 años y acepto el{" "}
                  <Link href="/reglas" target="_blank" className="text-emerald-400 underline">
                    Reglamento de Prode Misiones
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-3 px-4 rounded-lg transition-colors mt-4 disabled:opacity-50"
              >
                {loading ? "Registrando..." : "Registrarme"}
              </button>
            </form>
          )}

          {!success && (
            <p className="text-slate-400 text-center mt-6 text-sm">
              ¿Ya tenés cuenta?{" "}
              <Link href="/login" className="text-emerald-400 hover:underline">
                Iniciá sesión acá
              </Link>
            </p>
          )}
        </div>
      </div>
    </main>
  );
}