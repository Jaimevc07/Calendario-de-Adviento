"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { DIAS, type Dia } from "../data/dias";
import { Icon } from "./Icons";
import { DayModal } from "./DayModal";

const STORAGE_KEY = "adviento-abiertos-v1";

/** Día de diciembre disponible (0 = ninguno, antes de diciembre). */
function diaDisponible(now: Date): number {
  if (now.getMonth() === 11) return now.getDate();
  return 0;
}

export function AdventCalendar() {
  const [hoy, setHoy] = useState<number>(0);
  const [modoPrueba, setModoPrueba] = useState(false);
  const [abiertos, setAbiertos] = useState<number[]>([]);
  const [seleccionado, setSeleccionado] = useState<Dia | null>(null);
  const [aviso, setAviso] = useState<{ dia: number; texto: string } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setModoPrueba(params.has("prueba"));
    setHoy(diaDisponible(new Date()));
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setAbiertos(JSON.parse(raw));
    } catch {
      /* ignorar */
    }
  }, []);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2200);
    return () => clearTimeout(t);
  }, [aviso]);

  const limite = modoPrueba ? 24 : hoy;

  const abrir = useCallback(
    (d: Dia) => {
      if (d.dia > limite) {
        const faltan = hoy === 0 ? null : d.dia - hoy;
        setAviso({
          dia: d.dia,
          texto:
            faltan === null
              ? "La magia empieza el 1 de diciembre ✨"
              : faltan === 1
                ? "¡Paciencia! Se abre mañana 🎁"
                : `¡Paciencia! Faltan ${faltan} días 🎁`,
        });
        return;
      }
      setSeleccionado(d);
      setAbiertos((prev) => {
        if (prev.includes(d.dia)) return prev;
        const next = [...prev, d.dia];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* ignorar */
        }
        return next;
      });
    },
    [limite, hoy],
  );

  const diasParaNavidad = hoy > 0 && hoy < 25 ? 25 - hoy : null;

  return (
    <>
      <header className="cabecera">
        <p className="cabecera-pre">Cuenta regresiva</p>
        <h1 className="cabecera-titulo">Calendario de Adviento</h1>
        <p className="cabecera-sub">
          {diasParaNavidad
            ? diasParaNavidad === 1
              ? "¡Mañana es Navidad!"
              : `Faltan ${diasParaNavidad} días para Navidad`
            : hoy >= 25
              ? "¡Feliz Navidad!"
              : "Abre una ventana cada día de diciembre"}
        </p>
        {modoPrueba && <span className="etiqueta-prueba">Modo prueba: todo desbloqueado</span>}
      </header>

      <main className="calendario" aria-label="Calendario de adviento">
        {DIAS.map((d) => {
          const bloqueado = d.dia > limite;
          const abierto = abiertos.includes(d.dia);
          const esHoy = !modoPrueba && d.dia === hoy;
          const style = {
            "--cm": d.movil[0],
            "--rm": d.movil[1],
            "--cw": d.web[0],
            "--rw": d.web[1],
            animationDelay: `${d.dia * 35}ms`,
          } as CSSProperties;

          return (
            <button
              key={d.dia}
              type="button"
              style={style}
              onClick={() => abrir(d)}
              className={[
                "carta",
                `fondo-${d.fondo}`,
                `patron-${d.patron}`,
                `diseno-${d.diseno}`,
                `especial-${d.especial}`,
                bloqueado && "bloqueada",
                abierto && "abierta",
                esHoy && "hoy",
                aviso?.dia === d.dia && "sacudir",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-label={`Día ${d.dia}${bloqueado ? " (bloqueado)" : abierto ? " (abierto)" : ""}`}
            >
              <CartaContenido d={d} />
              {abierto && <span className="sello" aria-hidden="true">✓</span>}
              {bloqueado && <span className="candado" aria-hidden="true">🔒</span>}
              {d.especial === 2 && <span className="brillos" aria-hidden="true" />}
            </button>
          );
        })}
      </main>

      <footer className="pie">
        <p>Toca una ventana para descubrir el mensaje del día</p>
      </footer>

      <div className={`aviso ${aviso ? "visible" : ""}`} role="status">
        {aviso?.texto}
      </div>

      {seleccionado && <DayModal dia={seleccionado} onClose={() => setSeleccionado(null)} />}
    </>
  );
}

function num(n: number) {
  return String(n).padStart(2, "0");
}

function CartaContenido({ d }: { d: Dia }) {
  switch (d.diseno) {
    case "numero":
      return <span className="numero numero-xl">{d.dia}</span>;
    case "letras":
      return (
        <>
          <span className="numero numero-esquina">{num(d.dia)}</span>
          {d.icono && <Icon name={d.icono} className="icono icono-fondo" />}
          <span className="letras">{d.letras}</span>
        </>
      );
    case "ilustracion":
      return (
        <>
          {d.icono && <Icon name={d.icono} className="icono icono-grande" />}
          <span className="numero numero-sobre">{num(d.dia)}</span>
          {d.letras && <span className="letras letras-pie">{d.letras}</span>}
        </>
      );
    case "esquina":
    default:
      return (
        <>
          <span className="numero numero-esquina">{num(d.dia)}</span>
          {d.icono && <Icon name={d.icono} className="icono icono-esquina" />}
        </>
      );
  }
}
