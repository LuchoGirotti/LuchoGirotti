"use client";

import { useState } from "react";

export default function CopiarMail({ email }: { email: string }) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" className="btn" onClick={copiar} aria-live="polite">
      {copiado ? "Copiado" : "Copiar"}
    </button>
  );
}
