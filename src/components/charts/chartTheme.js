/**
 * Tema dos gráficos.
 *
 * As cores de série vêm de uma paleta categórica validada para
 * deficiência de visão de cores (separação suficiente entre pares
 * adjacentes em deuteranopia, protanopia e tritanopia).
 * Séries únicas usam o verde institucional do portal.
 */
export const chartColors = {
  brand: '#2a6b43',
  brandSoft: '#7aa98a',
  series1: '#2a78d6', // azul
  series2: '#eb6834', // laranja
  series3: '#1baf7a', // aqua
  grid: '#e4ece1',
  axis: '#b9cdb3',
  ink: '#5c6f63',
  inkStrong: '#12251a',
  surface: '#ffffff',
}

/** Propriedades comuns dos eixos. */
export const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fontSize: 11, fill: chartColors.ink },
}

/** Grade recessiva: só linhas horizontais. */
export const gridProps = {
  stroke: chartColors.grid,
  strokeDasharray: '0',
  vertical: false,
}
