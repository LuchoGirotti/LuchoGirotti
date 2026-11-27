"use client";

import { useEffect, useRef } from "react";
import Vinilo from "./Vinilo";
import { transicion } from "@/content";

// Animación ligada al scroll:
// 1. El vinilo gira y se da vuelta en 3D (Cara A: "Luciano" → Cara B: "Lucho").
// 2. El nombre en el centro hace un morph de "Luciano" a "Lucho":
//    las letras L, U, C y O se desplazan hacia el centro y 'ian' se transforma en 'h'.
// 3. El fondo pasa del tono del Lado A al del Lado B.

const A = [0x23, 0x1f, 0x20];
const B = [0x2c, 0x27, 0x28];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 5);
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function Transicion() {
  const section = useRef<HTMLElement>(null);
  const disco = useRef<HTMLDivElement>(null);

  // Elementos del morph de texto
  const lucRef = useRef<HTMLSpanElement>(null);
  const midRef = useRef<HTMLSpanElement>(null);
  const ianRef = useRef<HTMLSpanElement>(null);
  const iRef = useRef<HTMLSpanElement>(null);
  const aRef = useRef<HTMLSpanElement>(null);
  const nRef = useRef<HTMLSpanElement>(null);
  const hRef = useRef<HTMLSpanElement>(null);
  const oRef = useRef<HTMLSpanElement>(null);
  const deltaRef = useRef<number>(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const measure = () => {
      if (!ianRef.current || !hRef.current) return;
      const prevTransformH = hRef.current.style.transform;
      hRef.current.style.transform = "none";
      const wIan = ianRef.current.getBoundingClientRect().width;
      const wH = hRef.current.getBoundingClientRect().width;
      hRef.current.style.transform = prevTransformH;
      if (wIan > 0 && wH > 0) {
        deltaRef.current = (wIan - wH) / 2;
      }
    };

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

      // Morph: sincronizado con el flip del vinilo (entre 32% y 68%).
      const morphRaw = clamp((p - 0.32) / 0.36);
      const delta = deltaRef.current;

      if (reduce) {
        const isB = morphRaw >= 0.5;
        if (lucRef.current) lucRef.current.style.transform = isB ? `translateX(${delta}px)` : "none";
        if (oRef.current) oRef.current.style.transform = isB ? `translateX(${-delta}px)` : "none";
        if (ianRef.current) ianRef.current.style.opacity = isB ? "0" : "1";
        if (hRef.current) {
          hRef.current.style.opacity = isB ? "1" : "0";
          hRef.current.style.transform = "translateX(-50%) scale(1)";
        }
      } else {
        const morphP = smooth(morphRaw);
        const xLuc = delta * morphP;
        const xO = -delta * morphP;

        if (lucRef.current) {
          lucRef.current.style.transform = `translateX(${xLuc}px)`;
        }
        if (oRef.current) {
          oRef.current.style.transform = `translateX(${xO}px)`;
        }

        // 'ian' desaparece gradualmente y se contrae sutilmente
        const ianOpacity = clamp((0.55 - morphP) / 0.2);
        if (ianRef.current) {
          ianRef.current.style.opacity = `${ianOpacity}`;
          ianRef.current.style.transform = `scale(${1 - 0.12 * morphP})`;
        }
        if (iRef.current) {
          iRef.current.style.transform = `translateX(${3 * morphP}px)`;
        }
        if (nRef.current) {
          nRef.current.style.transform = `translateX(${-3 * morphP}px)`;
        }

        // 'h' aparece en el centro y se escala suavemente
        const hOpacity = clamp((morphP - 0.45) / 0.2);
        if (hRef.current) {
          hRef.current.style.opacity = `${hOpacity}`;
          const hScale = 0.82 + 0.18 * morphP;
          hRef.current.style.transform = `translateX(-50%) scale(${hScale})`;
        }
      }

      // Fondo: del tono del Lado A al del Lado B, en la segunda mitad.
      const f = clamp((p - 0.5) / 0.5);
      const c = A.map((a, i) => Math.round(a + (B[i] - a) * f));
      el.style.backgroundColor = `rgb(${c[0]},${c[1]},${c[2]})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onResize = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(render);
    };

    measure();
    render();

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measure();
        render();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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
              <Vinilo subtexto="LADO A" nombre="Luciano" velocidad="33 ⅓ RPM" />
            </div>
            <div className="transicion__cara transicion__cara--b">
              <Vinilo subtexto="LADO B" nombre="Lucho" velocidad="33 ⅓ RPM" />
            </div>
          </div>
        </div>

        <div className="transicion__morph-wrap">
          <span className="sr-only">Luciano pasa a Lucho</span>
          <p className="transicion__morph" aria-hidden="true">
            <span ref={lucRef} className="transicion__morph-luc">
              <span className="transicion__morph-char">L</span>
              <span className="transicion__morph-char">u</span>
              <span className="transicion__morph-char">c</span>
            </span>
            <span ref={midRef} className="transicion__morph-mid">
              <span ref={ianRef} className="transicion__morph-ian">
                <span ref={iRef} className="transicion__morph-char">i</span>
                <span ref={aRef} className="transicion__morph-char">a</span>
                <span ref={nRef} className="transicion__morph-char">n</span>
              </span>
              <span ref={hRef} className="transicion__morph-h">
                h
              </span>
            </span>
            <span ref={oRef} className="transicion__morph-o">
              <span className="transicion__morph-char">o</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
