"use client";

import { useEffect, useState } from "react";
import { persona } from "@/content";

// Barra fija. El indicador pasa de "Lado A" a "Lado B" cuando el disco se da vuelta
// (la mitad de la sección de transición).
export default function Barra() {
  const [lado, setLado] = useState<"A" | "B">("A");
  const [enCreditos, setEnCreditos] = useState(false);

  useEffect(() => {
    const transicion = document.getElementById("transicion");
    const creditos = document.getElementById("creditos");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (transicion) {
        const r = transicion.getBoundingClientRect();
        const mitad = r.top + r.height / 2;
        setLado(mitad < window.innerHeight / 2 ? "B" : "A");
      }
      if (creditos) {
        setEnCreditos(creditos.getBoundingClientRect().top < window.innerHeight * 0.5);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const actual = enCreditos ? "creditos" : lado === "A" ? "lado-a" : "lado-b";

  return (
    <header className="barra" data-lado={lado}>
      <a href="#inicio" className="barra__logo" aria-label={`${persona.nombre}, inicio`}>
        {persona.iniciales}
      </a>
      <nav className="barra__nav" aria-label="Secciones">
        <a href="#lado-a" aria-current={actual === "lado-a"}>Lado A</a>
        <a href="#lado-b" aria-current={actual === "lado-b"}>Lado B</a>
        <a href="#creditos" aria-current={actual === "creditos"}>Créditos</a>
      </nav>
      <p className="barra__lado" aria-live="polite">
        <span>● Reproduciendo · lado {lado}</span>
      </p>
    </header>
  );
}
