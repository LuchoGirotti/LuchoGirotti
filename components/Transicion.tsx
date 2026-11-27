"use client";

import { useEffect, useRef } from "react";
import Vinilo from "./Vinilo";
import { transicion } from "@/content";

// Animación ligada al scroll: el vinilo gira y se da vuelta, el nombre cambia de
// "Luciano" a "Lucho" y el fondo va hacia el tono del Lado B.
// Todo depende del scroll: si el usuario no se mueve, nada se mueve.

const A = [0x23, 0x1f, 0x20];
const B = [0x2c, 0x27, 0x28];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
// Misma curva que el resto del sitio: cubic-bezier(0.22, 1, 0.36, 1) ≈ easeOutQuint.
const ease = (t: number) => 1 - Math.pow(1 - t, 5);

export default function Transicion() {
  const section = useRef<HTMLElement>(null);
  const disco = useRef<HTMLDivElement>(null);
  const antes = useRef<HTMLSpanElement>(null);
  const despues = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const render = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const recorrido = r.height - window.innerHeight;
      const p = clamp(-r.top / recorrido);

      // Giro: dos vueltas a lo largo de toda la sección. Vuelta de cara: entre 35% y 65%.
      const giro = reduce ? 0 : p * 720;
      const flip = ease(clamp((p - 0.35) / 0.3)) * 180;
      if (disco.current) {
        disco.current.style.transform = `rotateY(${flip}deg) rotateZ(${giro}deg)`;
      }

      // Nombres: Luciano se apaga, Lucho se enciende.
      const n = clamp((p - 0.4) / 0.25);
      if (antes.current) antes.current.style.color = `rgba(168,165,166,${1 - 0.55 * n})`;
      if (despues.current) despues.current.style.color = `rgba(255,255,255,${0.35 + 0.65 * n})`;

      // Fondo: del tono del Lado A al del Lado B, en la segunda mitad.
      const f = clamp((p - 0.5) / 0.5);
      const c = A.map((a, i) => Math.round(a + (B[i] - a) * f));
      el.style.backgroundColor = `rgb(${c[0]},${c[1]},${c[2]})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={section} id="transicion" className="transicion" aria-label="Dar vuelta el disco">
      <div className="transicion__sticky">
        <p className="eyebrow">{transicion.etiqueta}</p>
        <div className="transicion__escena">
          <div ref={disco} className="transicion__disco">
            <div className="transicion__cara">
              <Vinilo />
            </div>
            <div className="transicion__cara transicion__cara--b">
              <Vinilo />
            </div>
          </div>
        </div>
        <p className="transicion__nombres">
          <span ref={antes} style={{ color: "rgb(168,165,166)" }}>{transicion.antes}</span>
          <span className="flecha" aria-hidden>→</span>
          <span ref={despues} style={{ color: "rgba(255,255,255,0.35)" }}>{transicion.despues}</span>
        </p>
      </div>
    </section>
  );
}
