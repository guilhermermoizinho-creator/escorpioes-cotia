/* =========================================================
   Painel "Dados de Cotia" — Sprint 3 (Portal Beta 1.2).

   Os dados do painel ficam em src/data/painel.json: tabelas
   agregadas geradas a partir das planilhas da Equipe 2
   (casos_tratados.csv e clima.csv, base GOLD de 22/10/2026) por
   dashboard-streamlit/preparar_dados.py e exportar_portal.py.
   Nenhum dado individual vai para o portal.
   ========================================================= */

/** Formatação numérica pt-BR (usada pelo tooltip dos gráficos). */
export const fmt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
