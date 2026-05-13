import type { Identity } from "../../game/types";

interface SealProps {
  id: Identity["sealId"];
  size?: number;
  /** Render in monochrome ink for corner-of-document use. */
  mono?: boolean;
}

const ink = "#1a2b4a";
const red = "#7a2828";

export function Seal({ id, size = 88, mono = false }: SealProps) {
  const color = mono ? ink : ink;
  const accent = mono ? ink : red;
  switch (id) {
    case "heraldic":
      return <SealHeraldic size={size} color={color} accent={accent} />;
    case "modernist":
      return <SealModernist size={size} color={color} accent={accent} />;
    case "cipher":
      return <SealCipher size={size} color={color} accent={accent} />;
    case "crown":
      return <SealCrown size={size} color={color} accent={accent} />;
  }
}

interface S {
  size: number;
  color: string;
  accent: string;
}

function SealHeraldic({ size, color, accent }: S) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Heraldic seal"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
      />
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke={color}
        strokeWidth="0.6"
      />
      {/* shield */}
      <path
        d="M50 22 L72 28 L72 52 Q72 68 50 78 Q28 68 28 52 L28 28 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
      />
      {/* chevron */}
      <path
        d="M34 50 L50 38 L66 50"
        fill="none"
        stroke={accent}
        strokeWidth="2.2"
      />
      {/* three roundels */}
      <circle cx="38" cy="60" r="2.4" fill={accent} />
      <circle cx="50" cy="64" r="2.4" fill={accent} />
      <circle cx="62" cy="60" r="2.4" fill={accent} />
      <text
        x="50"
        y="93"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="6"
        textAnchor="middle"
        fill={color}
        letterSpacing="0.6"
      >
        SECURITAS
      </text>
    </svg>
  );
}

function SealModernist({ size, color, accent }: S) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Modernist seal"
    >
      <rect
        x="6"
        y="6"
        width="88"
        height="88"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
      />
      <rect
        x="10"
        y="10"
        width="80"
        height="80"
        fill="none"
        stroke={color}
        strokeWidth="0.4"
      />
      <path
        d="M22 78 L50 22 L78 78 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
      />
      <circle cx="50" cy="58" r="14" fill="none" stroke={accent} strokeWidth="2" />
      <line x1="50" y1="22" x2="50" y2="78" stroke={accent} strokeWidth="1" />
    </svg>
  );
}

function SealCipher({ size, color, accent }: S) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Cipher seal"
    >
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={color}
        strokeWidth="0.8"
      />
      <circle
        cx="50"
        cy="50"
        r="32"
        fill="none"
        stroke={color}
        strokeWidth="0.6"
      />
      <text
        x="50"
        y="63"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="36"
        fontWeight="600"
        textAnchor="middle"
        fill={accent}
        letterSpacing="-2"
      >
        SS
      </text>
      <text
        x="50"
        y="80"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="5"
        textAnchor="middle"
        fill={color}
        letterSpacing="0.8"
      >
        H.M.S.S.
      </text>
    </svg>
  );
}

function SealCrown({ size, color, accent }: S) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Crown seal"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke={color}
        strokeWidth="1.2"
      />
      {/* crown */}
      <path
        d="M30 46 L34 32 L42 40 L50 28 L58 40 L66 32 L70 46 Z"
        fill="none"
        stroke={accent}
        strokeWidth="1.6"
      />
      <circle cx="34" cy="30" r="1.6" fill={accent} />
      <circle cx="50" cy="26" r="1.6" fill={accent} />
      <circle cx="66" cy="30" r="1.6" fill={accent} />
      <rect
        x="30"
        y="46"
        width="40"
        height="3"
        fill="none"
        stroke={color}
        strokeWidth="0.8"
      />
      {/* crossed keys */}
      <line
        x1="34"
        y1="54"
        x2="66"
        y2="78"
        stroke={color}
        strokeWidth="1.4"
      />
      <line
        x1="66"
        y1="54"
        x2="34"
        y2="78"
        stroke={color}
        strokeWidth="1.4"
      />
      <circle cx="34" cy="54" r="3" fill="none" stroke={color} strokeWidth="1" />
      <circle cx="66" cy="54" r="3" fill="none" stroke={color} strokeWidth="1" />
    </svg>
  );
}
