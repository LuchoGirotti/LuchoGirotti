"use client";

import { useEffect, useRef, useState } from "react";

// Forma de onda del Figma. Si hay audio en content.ts, aparece el botón de play
// y la onda muestra el avance; si no, queda como ilustración.
export default function Piano({ audio }: { audio: string | null }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);
  const [avance, setAvance] = useState(0);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setAvance(a.duration ? a.currentTime / a.duration : 0);
    const onEnd = () => setSonando(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      void a.play();
      setSonando(true);
    } else {
      a.pause();
      setSonando(false);
    }
  };

  // eslint-disable-next-line @next/next/no-img-element
  const onda = <img src="/img/waveform.svg" alt="" width={584} height={57} />;

  if (!audio) return <div className="onda" aria-hidden>{onda}</div>;

  return (
    <div className="onda">
      <audio ref={ref} src={audio} preload="none" />
      <button type="button" className="onda__play" onClick={toggle} aria-label={sonando ? "Pausar" : "Escuchar"}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          {sonando ? (
            <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
          ) : (
            <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
          )}
        </svg>
      </button>
      <div className="onda__barra">
        {onda}
        <div className="onda__progreso" style={{ transform: `scaleX(${1 - avance})` }} />
      </div>
    </div>
  );
}
