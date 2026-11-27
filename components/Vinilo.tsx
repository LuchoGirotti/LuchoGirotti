// Vinilo dibujado en SVG, con las mismas proporciones que el del Figma (disco 520 → sello 208).
// No se mueve solo: si gira, es porque lo mueve el scroll (ver Transicion.tsx).

type Props = {
  className?: string;
  lado?: string;
  nombre?: string;
  subtexto?: string;
  velocidad?: string;
  title?: string;
};

const SIZE = 520;
const C = SIZE / 2;
// 30 surcos desde el borde hasta cerca del sello, como en el diseño.
const SURCOS = Array.from({ length: 30 }, (_, i) => C - 10.4 - i * 4.457);
// 3 separaciones entre temas.
const SEPARACIONES = [216.9, 184.2, 151.5];

export default function Vinilo({ className, lado, nombre, subtexto, velocidad, title }: Props) {
  const isSimpleSide = lado === "A" || lado === "B";
  const mainNombre = nombre ?? (isSimpleSide ? undefined : lado);
  const sub = subtexto ?? (isSimpleSide ? `LADO ${lado}` : undefined);
  const rpm = velocidad ?? (mainNombre ? "33 ⅓ RPM" : undefined);

  return (
    <svg
      className={className}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      width="100%"
      height="100%"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx={C} cy={C} r={C - 0.4} fill="#231f20" stroke="#4a4546" strokeWidth={0.75} />
      {SURCOS.map((r, i) => (
        <circle key={i} cx={C} cy={C} r={r} fill="none" stroke="#4a4546" strokeWidth={0.56} />
      ))}
      {SEPARACIONES.map((r, i) => (
        <circle key={`s${i}`} cx={C} cy={C} r={r} fill="none" stroke="#2e2a2b" strokeWidth={4.46} />
      ))}

      {/* Sello central rojo */}
      <circle cx={C} cy={C} r={104} fill="#ec1c24" />
      {/* Anillos concéntricos sutiles del sello */}
      <circle cx={C} cy={C} r={96} fill="none" stroke="#231f20" strokeWidth={0.75} opacity={0.3} />
      <circle cx={C} cy={C} r={32} fill="none" stroke="#231f20" strokeWidth={0.5} opacity={0.2} />

      {/* Indicador de lado (ej: LADO A / LADO B) */}
      {sub ? (
        <text
          x={C}
          y={C - 44}
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight={500}
          fontSize={10.5}
          letterSpacing="0.22em"
          fill="#231f20"
          opacity={0.8}
        >
          {sub}
        </text>
      ) : null}

      {/* Nombre en el sello (Luciano / Lucho) */}
      {mainNombre ? (
        <text
          x={C}
          y={sub ? C - 16 : C - 25}
          textAnchor="middle"
          fontFamily="Libre Baskerville, Georgia, serif"
          fontStyle="italic"
          fontWeight={700}
          fontSize={22}
          fill="#231f20"
        >
          {mainNombre}
        </text>
      ) : null}

      {/* Detalle inferior de velocidad */}
      {rpm ? (
        <text
          x={C}
          y={C + 38}
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight={400}
          fontSize={9.5}
          letterSpacing="0.15em"
          fill="#231f20"
          opacity={0.65}
        >
          {rpm}
        </text>
      ) : null}

      {/* Anillo del centro y orificio para el eje */}
      <circle cx={C} cy={C} r={9} fill="none" stroke="#231f20" strokeWidth={0.75} opacity={0.35} />
      <circle cx={C} cy={C} r={6.7} fill="#2e2a2b" />
    </svg>
  );
}
