import Image from "next/image";
import type { Link } from "@/content";

export function Boton({ link, primario = false }: { link: Link; primario?: boolean }) {
  const externo = link.href.startsWith("http");
  return (
    <a
      className={primario ? "btn btn--primary" : "btn"}
      href={link.href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.label}
    </a>
  );
}

export function EncabezadoTema({ meta, titulo }: { meta: string; titulo: string }) {
  return (
    <div className="tema-head">
      <p className="eyebrow">{meta}</p>
      <h2 className="t-h1">{titulo}</h2>
    </div>
  );
}

type MediaProps = {
  src?: string | null;
  alt?: string;
  vacio?: string;
  className?: string;
  sizes?: string;
  posicion?: string;
  priority?: boolean;
};

/** Imagen con marco. Si no hay imagen, muestra el lugar vacío con una etiqueta. */
export function Media({ src, alt = "", vacio = "Próximamente", className = "", sizes = "(max-width: 900px) 100vw, 60vw", posicion, priority }: MediaProps) {
  if (!src) {
    return <div className={`media media--empty ${className}`}>{vacio}</div>;
  }
  return (
    <div className={`media ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: posicion }} />
    </div>
  );
}
