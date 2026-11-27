"use client";

import { useEffect, useState } from "react";

type Tema = { tema: string; artista: string; tapa: string | null; ahora: boolean; url: string | null };

// Pide el último tema a /api/now-playing (que consulta Last.fm del lado del servidor).
export default function EscuchandoAhora({ perfil }: { perfil: string }) {
  const [dato, setDato] = useState<Tema | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    fetch("/api/now-playing")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Tema & { disponible?: boolean }) => {
        if (!vivo) return;
        if (d.disponible === false) setError(true);
        else setDato(d);
      })
      .catch(() => vivo && setError(true));
    return () => {
      vivo = false;
    };
  }, []);

  const estado = dato ? (dato.ahora ? "● Escuchando ahora" : "Último tema escuchado") : error ? "Last.fm" : "Buscando en Last.fm…";
  const titulo = dato ? `${dato.tema} — ${dato.artista}` : error ? "Ver lo último en mi perfil ↗" : "Tema — Artista";

  return (
    <a className="card ahora" href={dato?.url ?? perfil} target="_blank" rel="noopener noreferrer">
      <div className="ahora__tapa">
        {dato?.tapa ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dato.tapa} alt="" width={80} height={80} />
        ) : null}
      </div>
      <div className="ahora__texto">
        <p className={dato?.ahora ? "ahora__estado" : "ahora__estado ahora__estado--quieto"}>{estado}</p>
        <p className="ahora__tema">{titulo}</p>
        <p className="ahora__fuente">Dato en vivo desde la API de Last.fm</p>
      </div>
    </a>
  );
}
