/**
 * Cena ilustrativa dos abrigos mais comuns em áreas urbanas:
 * entulho, madeira empilhada, frestas em muros, ralos e calçados.
 */
export default function HabitatScene({ className = 'figure__media' }) {
  const wall = '#dfe9da'
  const wallLine = '#c6d8c0'
  const ground = '#cfe0c8'
  const brick = '#c8a887'
  const brickDark = '#b3906c'
  const wood = '#a8895f'
  const dark = '#3f5a47'
  const label = '#5c6f63'

  return (
    <svg
      className={className}
      viewBox="0 0 520 300"
      role="img"
      aria-labelledby="habitat-titulo habitat-desc"
    >
      <title id="habitat-titulo">Onde os escorpiões costumam se abrigar</title>
      <desc id="habitat-desc">
        Cena de quintal com pilha de tijolos e entulho, madeira empilhada, fresta em muro, ralo
        aberto e um calçado deixado no chão — abrigos frequentes em áreas urbanas.
      </desc>

      {/* Muro ao fundo */}
      <rect x="0" y="40" width="520" height="182" fill={wall} />
      <g stroke={wallLine} strokeWidth="1.5">
        <line x1="0" y1="80" x2="520" y2="80" />
        <line x1="0" y1="120" x2="520" y2="120" />
        <line x1="0" y1="160" x2="520" y2="160" />
        <line x1="0" y1="200" x2="520" y2="200" />
      </g>

      {/* Fresta no muro */}
      <path
        d="M392 82 l7 22 l-6 16 l9 24 l-5 18 l8 20"
        fill="none"
        stroke={dark}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Chão */}
      <rect x="0" y="222" width="520" height="78" fill={ground} />
      <rect x="0" y="222" width="520" height="4" fill="#b8cfb0" />

      {/* Pilha de tijolos / entulho */}
      <g>
        <rect x="34" y="188" width="54" height="17" rx="2" fill={brick} />
        <rect x="24" y="205" width="54" height="17" rx="2" fill={brickDark} />
        <rect x="80" y="205" width="40" height="17" rx="2" fill={brick} />
        <rect x="44" y="171" width="44" height="17" rx="2" fill={brickDark} />
        <rect x="58" y="154" width="40" height="17" rx="2" fill={brick} transform="rotate(-6 78 162)" />
        <path d="M108 222 l14-20 l16 20 Z" fill="#b8a48c" />
      </g>

      {/* Madeira empilhada */}
      <g>
        <rect x="176" y="196" width="88" height="13" rx="6" fill={wood} />
        <rect x="170" y="209" width="100" height="13" rx="6" fill="#95784f" />
        <rect x="186" y="183" width="70" height="13" rx="6" fill={wood} />
        <circle cx="176" cy="202" r="6.5" fill="#c4a97c" />
        <circle cx="264" cy="202" r="6.5" fill="#c4a97c" />
      </g>

      {/* Ralo */}
      <g>
        <rect x="312" y="238" width="62" height="34" rx="6" fill="#9db69a" />
        <rect x="318" y="244" width="50" height="22" rx="3" fill="#41584a" />
        <g stroke="#9db69a" strokeWidth="3">
          <line x1="318" y1="251" x2="368" y2="251" />
          <line x1="318" y1="259" x2="368" y2="259" />
        </g>
      </g>

      {/* Calçado */}
      <g>
        <path
          d="M420 268 q0-26 16-28 q12-2 16 8 q4 10 20 12 q18 2 18 10 v6 q0 4-6 4 h-58 q-6 0-6-6 Z"
          fill={dark}
        />
        <path d="M414 274 h76 q6 0 6 5 t-6 5 h-76 q-6 0-6-5 t6-5 Z" fill="#2c4433" />
      </g>

      {/* Escorpiões discretos nos abrigos */}
      <g fill="#24382b">
        <ScorpionGlyph x={62} y={196} scale={0.55} />
        <ScorpionGlyph x={214} y={190} scale={0.5} />
        <ScorpionGlyph x={343} y={255} scale={0.45} />
      </g>

      {/* Rótulos */}
      <g
        fill={label}
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontSize="12"
        fontWeight="600"
      >
        <text x="70" y="290" textAnchor="middle">
          Entulho e tijolos
        </text>
        <text x="220" y="290" textAnchor="middle">
          Madeira empilhada
        </text>
        <text x="343" y="290" textAnchor="middle">
          Ralos
        </text>
        <text x="452" y="296" textAnchor="middle">
          Calçados
        </text>
        <text x="404" y="70" textAnchor="middle">
          Frestas no muro
        </text>
      </g>
    </svg>
  )
}

/** Silhueta simplificada de escorpião, usada como marcador na cena. */
function ScorpionGlyph({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="13" ry="7" />
      <path d="M12 -2 q10 -2 14 -12 q3 -8 -3 -11 q-6 -2 -7 6 q-1 8 -6 10 Z" />
      <circle cx="24" cy="-22" r="4" />
      <g stroke="#24382b" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M-12 -3 l-10 -7 l-8 2" />
        <path d="M-12 3 l-10 7 l-8 -2" />
        <path d="M-5 -6 l-3 -8" />
        <path d="M2 -6 l1 -8" />
        <path d="M-5 6 l-3 8" />
        <path d="M2 6 l1 8" />
      </g>
    </g>
  )
}
