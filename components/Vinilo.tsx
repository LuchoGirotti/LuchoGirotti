// Vinilo dibujado en SVG, con las mismas proporciones que el del Figma (disco 520 → sello 208).
// No se mueve solo: si gira, es porque lo mueve el scroll (ver Transicion.tsx).

type Props = {
  className?: string;
  lado?: string;
  title?: string;
};

const SIZE = 520;
const C = SIZE / 2;
// 30 surcos desde el borde hasta cerca del sello, como en el diseño.
const SURCOS = Array.from({ length: 30 }, (_, i) => C - 10.4 - i * 4.457);
// 3 separaciones entre temas.
const SEPARACIONES = [216.9, 184.2, 151.5];

export default function Vinilo({ className, lado, title }: Props) {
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
      <circle cx={C} cy={C} r={104} fill="#ec1c24" />
      {lado ? (
        <text
          x={C}
          y={C - 40}
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight={500}
          fontSize={20}
          fill="#231f20"
        >
          {lado}
        </text>
      ) : null}
      <circle cx={C} cy={C} r={6.7} fill="#2e2a2b" />
    </svg>
  );
}
