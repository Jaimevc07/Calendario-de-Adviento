"use client";

import { useEffect } from "react";
import type { Dia } from "../data/dias";
import { Icon } from "./Icons";

const COLORES_CONFETI = ["#d1393f", "#e9b949", "#f6efdc", "#a9c2b3", "#ffffff"];

export function DayModal({ dia, onClose }: { dia: Dia; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const confeti = dia.especial > 0 ? (dia.especial === 2 ? 60 : 30) : 0;

  return (
    <div className="modal-fondo" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
      {confeti > 0 && (
        <div className="confeti" aria-hidden="true">
          {Array.from({ length: confeti }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                background: COLORES_CONFETI[i % COLORES_CONFETI.length],
                animationDelay: `${(i % 10) * 0.08}s`,
                animationDuration: `${2.2 + ((i * 13) % 10) / 6}s`,
                transform: `rotate(${i * 29}deg)`,
              }}
            />
          ))}
        </div>
      )}

      <div
        className={`modal fondo-${dia.fondo} patron-${dia.patron} especial-${dia.especial}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="puerta" aria-hidden="true">
          <span>{String(dia.dia).padStart(2, "0")}</span>
        </div>

        <button className="modal-cerrar" onClick={onClose} aria-label="Cerrar">
          ×
        </button>

        <div className="modal-media">
          {dia.imagen ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={dia.imagen} alt={dia.titulo} />
          ) : dia.icono ? (
            <Icon name={dia.icono} className="modal-icono" />
          ) : (
            <span className="modal-numero-grande">{dia.dia}</span>
          )}
        </div>

        <p className="modal-dia">
          {dia.especial === 2 ? "24 de diciembre" : `Día ${dia.dia}`}
          {dia.especial > 0 && <span className="modal-estrella"> ★</span>}
        </p>
        <h2 id="modal-titulo" className="modal-titulo">
          {dia.titulo}
        </h2>
        <p className="modal-mensaje">{dia.mensaje}</p>
      </div>
    </div>
  );
}
