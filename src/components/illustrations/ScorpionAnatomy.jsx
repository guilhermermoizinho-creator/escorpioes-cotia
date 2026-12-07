const BODY = '#3d5745'
const BODY_DARK = '#2b4232'
const LIMB = '#557b61'
const LIMB_DARK = '#456a51'
const ACCENT = '#b3261e'
const LABEL = '#5c6f63'
const LEADER = '#a8bfae'

/** Um pedipalpo (braço com pinça), desenhado apontando para a esquerda. */
function Pedipalp() {
  return (
    <g>
      <path
        d="M0 0 L-32 -4"
        stroke={LIMB_DARK}
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-33" cy="-4" r="7" fill={LIMB_DARK} />
      <ellipse cx="-57" cy="-10" rx="21" ry="12" transform="rotate(-12 -57 -10)" fill={LIMB} />
      {/* dedo fixo */}
      <path
        d="M-72 -19 C-85 -26 -99 -30 -112 -30 C-101 -23 -87 -17 -75 -14 Z"
        fill={LIMB}
      />
      {/* dedo móvel */}
      <path d="M-73 -3 C-86 -6 -99 -11 -110 -16 C-99 -7 -86 -1 -75 2 Z" fill={LIMB_DARK} />
    </g>
  )
}

/** Um conjunto de quatro pernas, desenhado para o lado de baixo do corpo. */
function Legs() {
  return (
    <g stroke={LIMB} strokeWidth="5" strokeLinecap="round" fill="none">
      <path d="M212 222 C196 240 178 252 157 258" />
      <path d="M228 226 C218 246 206 262 189 274" />
      <path d="M242 226 C238 248 232 266 221 280" />
      <path d="M254 224 C258 248 262 268 257 284" />
    </g>
  )
}

/**
 * Ilustração esquemática da anatomia externa de um escorpião (vista superior).
 * Desenho vetorial próprio — não depende de arquivos de imagem externos.
 */
export default function ScorpionAnatomy({ className = 'figure__media' }) {
  // Segmentos do abdome: sete anéis que vão estreitando em direção à cauda.
  const mesosoma = Array.from({ length: 7 }, (_, i) => {
    const altura = 70 - i * 4.2
    return {
      key: i,
      x: 262 + i * 13.6,
      y: 190 - altura / 2,
      height: altura,
    }
  })

  // Segmentos da cauda: centros e inclinações ao longo de um arco ascendente.
  const metasoma = [
    { cx: 372, cy: 181, a: -22 },
    { cx: 400, cy: 165, a: -34 },
    { cx: 426, cy: 143, a: -48 },
    { cx: 448, cy: 117, a: -60 },
    { cx: 464, cy: 89, a: -74 },
  ]

  return (
    <svg
      className={className}
      viewBox="0 0 560 360"
      role="img"
      aria-labelledby="anatomia-titulo anatomia-desc"
    >
      <title id="anatomia-titulo">Anatomia externa do escorpião</title>
      <desc id="anatomia-desc">
        Esquema em vista superior: dois pedipalpos com pinças à frente, quatro pares de pernas,
        cefalotórax, abdome de sete segmentos, cauda de cinco segmentos e télson com o ferrão na
        ponta.
      </desc>

      {/* Linhas de chamada dos rótulos */}
      <g fill="none" stroke={LEADER} strokeWidth="1" strokeDasharray="3 4">
        <line x1="228" y1="150" x2="212" y2="80" />
        <line x1="128" y1="216" x2="118" y2="294" />
        <line x1="232" y1="276" x2="246" y2="306" />
        <line x1="312" y1="222" x2="356" y2="282" />
        <line x1="404" y1="148" x2="354" y2="96" />
        <line x1="492" y1="46" x2="504" y2="34" />
      </g>

      {/* Pernas — o grupo de baixo é espelhado para formar o de cima */}
      <Legs />
      <g transform="translate(0 380) scale(1 -1)">
        <Legs />
      </g>

      {/* Pedipalpos */}
      <g transform="translate(200 172) rotate(-14)">
        <Pedipalp />
      </g>
      <g transform="translate(0 380) scale(1 -1)">
        <g transform="translate(200 172) rotate(-14)">
          <Pedipalp />
        </g>
      </g>

      {/* Abdome (mesossoma) */}
      {mesosoma.map((seg) => (
        <rect
          key={seg.key}
          x={seg.x}
          y={seg.y}
          width="12"
          height={seg.height}
          rx="5"
          fill={seg.key % 2 === 0 ? BODY : BODY_DARK}
        />
      ))}

      {/* Cauda (metassoma) */}
      {metasoma.map((seg) => (
        <rect
          key={seg.cx}
          x={seg.cx - 13}
          y={seg.cy - 11}
          width="26"
          height="22"
          rx="9"
          fill={BODY}
          stroke={BODY_DARK}
          strokeWidth="1.5"
          transform={`rotate(${seg.a} ${seg.cx} ${seg.cy})`}
        />
      ))}

      {/* Télson e ferrão */}
      <ellipse cx="476" cy="62" rx="15" ry="12" transform="rotate(-62 476 62)" fill={BODY} />
      <path d="M481 51 C494 45 500 34 502 24 C492 32 482 40 476 46 Z" fill={ACCENT} />

      {/* Cefalotórax */}
      <path
        d="M198 190 L206 160 Q208 152 216 152 L252 152 Q262 152 262 162 V218 Q262 228 252 228 L216 228 Q208 228 206 220 Z"
        fill={BODY_DARK}
      />
      <g fill="#dfeadb">
        <circle cx="234" cy="185" r="4" />
        <circle cx="234" cy="196" r="4" />
        <circle cx="215" cy="172" r="2.4" />
        <circle cx="213" cy="180" r="2.4" />
        <circle cx="215" cy="209" r="2.4" />
        <circle cx="213" cy="201" r="2.4" />
      </g>

      {/* Rótulos */}
      <g
        fill={LABEL}
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontSize="12.5"
        fontWeight="600"
      >
        <text x="206" y="68" textAnchor="middle">
          Cefalotórax
        </text>
        <text x="118" y="310" textAnchor="middle">
          Pedipalpos (pinças)
        </text>
        <text x="252" y="322" textAnchor="middle">
          4 pares de pernas
        </text>
        <text x="392" y="296" textAnchor="middle">
          Abdome segmentado
        </text>
        <text x="330" y="86" textAnchor="middle">
          Cauda (5 segmentos)
        </text>
        <text x="510" y="28" textAnchor="middle" fill={ACCENT}>
          Ferrão
        </text>
      </g>
    </svg>
  )
}
