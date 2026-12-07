/**
 * Ilustração didática de uma espécie de escorpião (vista superior).
 * Mesmo desenho-base da ScorpionAnatomy, com a coloração e as marcas que
 * ajudam a diferenciar cada espécie. Desenho vetorial próprio, sem imagens
 * externas. Cores aproximadas: não serve para identificar o animal sozinho.
 */

/** Paletas e marcas de cada espécie, pelo nome científico. */
export const PALETAS = {
  'Tityus serrulatus': {
    tronco: '#7a5a22',
    troncoEscuro: '#5e4418',
    membro: '#e6c14a',
    membroEscuro: '#cfa833',
    cauda: '#e2bb3d',
    caudaBorda: '#b38f25',
    ferrao: '#2a1a0e',
    serrilha: true,
  },
  'Tityus bahiensis': {
    tronco: '#4a2c1d',
    troncoEscuro: '#371f14',
    membro: '#c9a25a',
    membroEscuro: '#b08946',
    cauda: '#5a3522',
    caudaBorda: '#3c2216',
    ferrao: '#1e120b',
    manchas: true,
  },
  'Tityus stigmurus': {
    tronco: '#d4ad48',
    troncoEscuro: '#c29c3c',
    membro: '#ead06e',
    membroEscuro: '#d9bb55',
    cauda: '#dcb748',
    caudaBorda: '#b8962f',
    ferrao: '#2a1a0e',
    faixa: true,
  },
}

function Pedipalp({ p }) {
  return (
    <g>
      <path d="M0 0 L-32 -4" stroke={p.membroEscuro} strokeWidth="11" strokeLinecap="round" fill="none" />
      {p.manchas && (
        <path
          d="M0 0 L-32 -4"
          stroke={p.tronco}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1 8"
          fill="none"
        />
      )}
      <circle cx="-33" cy="-4" r="7" fill={p.membroEscuro} />
      <ellipse cx="-57" cy="-10" rx="21" ry="12" transform="rotate(-12 -57 -10)" fill={p.membro} />
      {p.manchas && (
        <g fill={p.tronco} opacity="0.75">
          <circle cx="-50" cy="-12" r="2.6" />
          <circle cx="-62" cy="-6" r="2.2" />
          <circle cx="-66" cy="-15" r="2" />
        </g>
      )}
      <path d="M-72 -19 C-85 -26 -99 -30 -112 -30 C-101 -23 -87 -17 -75 -14 Z" fill={p.membro} />
      <path d="M-73 -3 C-86 -6 -99 -11 -110 -16 C-99 -7 -86 -1 -75 2 Z" fill={p.membroEscuro} />
    </g>
  )
}

const PERNAS = [
  'M212 222 C196 240 178 252 157 258',
  'M228 226 C218 246 206 262 189 274',
  'M242 226 C238 248 232 266 221 280',
  'M254 224 C258 248 262 268 257 284',
]

function Legs({ p }) {
  return (
    <g strokeLinecap="round" fill="none">
      <g stroke={p.membro} strokeWidth="5">
        {PERNAS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {p.manchas && (
        <g stroke={p.tronco} strokeWidth="3" strokeDasharray="1 9" opacity="0.8">
          {PERNAS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      )}
    </g>
  )
}

export default function ScorpionSpecies({ cientifico, nome, className = 'species-card__media' }) {
  const p = PALETAS[cientifico]
  if (!p) return null
  const id = cientifico.toLowerCase().replace(/[^a-z]+/g, '-')

  const mesosoma = Array.from({ length: 7 }, (_, i) => {
    const altura = 70 - i * 4.2
    return { key: i, x: 262 + i * 13.6, y: 190 - altura / 2, height: altura }
  })

  const metasoma = [
    { cx: 372, cy: 181, a: -22 },
    { cx: 400, cy: 165, a: -34 },
    { cx: 426, cy: 143, a: -48 },
    { cx: 448, cy: 117, a: -60 },
    { cx: 464, cy: 89, a: -74 },
  ]

  return (
    <svg className={className} viewBox="78 12 444 288" role="img" aria-labelledby={`${id}-t`}>
      <title id={`${id}-t`}>
        Ilustração didática do {nome} ({cientifico}), em vista superior
      </title>

      <Legs p={p} />
      <g transform="translate(0 380) scale(1 -1)">
        <Legs p={p} />
      </g>

      <g transform="translate(200 172) rotate(-14)">
        <Pedipalp p={p} />
      </g>
      <g transform="translate(0 380) scale(1 -1)">
        <g transform="translate(200 172) rotate(-14)">
          <Pedipalp p={p} />
        </g>
      </g>

      {mesosoma.map((seg) => (
        <rect
          key={seg.key}
          x={seg.x}
          y={seg.y}
          width="12"
          height={seg.height}
          rx="5"
          fill={seg.key % 2 === 0 ? p.tronco : p.troncoEscuro}
        />
      ))}
      {p.faixa && <path d="M262 186 H357 V194 H262 Z" fill="#2b1d10" opacity="0.85" />}

      {metasoma.map((seg, i) => (
        <g key={seg.cx} transform={`rotate(${seg.a} ${seg.cx} ${seg.cy})`}>
          <rect
            x={seg.cx - 13}
            y={seg.cy - 11}
            width="26"
            height="22"
            rx="9"
            fill={p.cauda}
            stroke={p.caudaBorda}
            strokeWidth="1.5"
          />
          {p.serrilha && (i === 2 || i === 3) && (
            <path
              d={`M${seg.cx - 10} ${seg.cy - 10} l3 -5 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5 l2 5 Z`}
              fill="#3a2a14"
            />
          )}
        </g>
      ))}

      <ellipse cx="476" cy="62" rx="15" ry="12" transform="rotate(-62 476 62)" fill={p.cauda} stroke={p.caudaBorda} strokeWidth="1.5" />
      <path d="M481 51 C494 45 500 34 502 24 C492 32 482 40 476 46 Z" fill={p.ferrao} />

      <path
        d="M198 190 L206 160 Q208 152 216 152 L252 152 Q262 152 262 162 V218 Q262 228 252 228 L216 228 Q208 228 206 220 Z"
        fill={p.troncoEscuro}
      />
      {p.faixa && <path d="M262 176 L214 190 L262 204 Z" fill="#2b1d10" opacity="0.85" />}
      <g fill="#f4ecd6">
        <circle cx="234" cy="185" r="4" />
        <circle cx="234" cy="196" r="4" />
        <circle cx="215" cy="172" r="2.4" />
        <circle cx="213" cy="180" r="2.4" />
        <circle cx="215" cy="209" r="2.4" />
        <circle cx="213" cy="201" r="2.4" />
      </g>
    </svg>
  )
}
