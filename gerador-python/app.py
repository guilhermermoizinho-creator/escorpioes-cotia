"""
Dashboard — Escorpiões em Cotia (Projeto Integrador II, Equipe 4).
Versão Sprint 3 (Portal Beta 1.2): base GOLD de 22/10/2026 tratada pela Equipe 2,
recortes por município de residência e taxas por 100 mil habitantes.

Lê apenas as tabelas agregadas da pasta dados/ (geradas por preparar_dados.py).
Rodar:  streamlit run app.py
"""
import json
from pathlib import Path

import altair as alt
import pandas as pd
import streamlit as st
import streamlit.components.v1 as components

DADOS = Path(__file__).parent / "dados"
REVISAO = "16/11/2026"
RESPONSAVEL = "Equipe 4 (Produto, UX e Narrativa), com dados das Equipes 1 e 2"
# Identidade visual do portal (variáveis --green-600, --ink-*, --chart-*)
AZUL, LARANJA, CINZA = "#2a6b43", "#eb6834", "#b4bdb6"   # AZUL = cor da marca (verde)
TEXTO, TEXTO2, GRADE = "#12251a", "#5c6f63", "#e4ece1"
FONTE_UI = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
FAIXAS_TEMP = ["Até 16 °C", "16 a 19 °C", "19 a 22 °C", "22 a 25 °C", "Acima de 25 °C"]
SEM = "Sem informação"
ANO_PARCIAL = 2026

st.set_page_config(page_title="Dados de Cotia — Escorpiões", page_icon="📊", layout="wide")

# ?portal=1 → aberto dentro da página Dados de Cotia do portal (sem cabeçalho próprio).
PORTAL = st.query_params.get("portal") == "1"

st.markdown("""<style>
:root { --green-50:#eff6ed; --green-100:#e2eede; --green-600:#2a6b43; --green-700:#1f5232;
  --ink:#1f3327; --ink-strong:#12251a; --ink-muted:#5c6f63; --ink-soft:#7d8d83;
  --line:#e0ebdd; --line-strong:#cddec8; --surface-card:#f3f8f2; --surface-sunken:#f7faf6;
  --info:#1d5aa8; --info-bg:#eef4fc; --warning:#9a6200; --warning-bg:#fdf6e8;
  --shadow-sm:0 1px 3px rgba(18,37,26,.06),0 1px 2px rgba(18,37,26,.04);
  --font-sans: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
html, body, .stApp, .stApp *:not([data-testid="stIconMaterial"]):not([class*="material-symbols"]):not(text):not(tspan) { font-family: var(--font-sans); }
.stApp { background:#ffffff; color: var(--ink); }
header[data-testid="stHeader"], [data-testid="stToolbar"], [data-testid="stDecoration"], footer { display:none !important; }
[data-testid="stMainBlockContainer"] { padding-top: 2.5rem; padding-bottom: 3rem; max-width: 1080px; }
.pf-portal [data-testid="stMainBlockContainer"], body.pf-portal [data-testid="stMainBlockContainer"] { padding: 4px 4px 24px; max-width: none; }
h1, h2, h3, h4 { color: var(--ink-strong) !important; letter-spacing: -0.017em; }
.pf-eyebrow { display:inline-flex; padding:4px 11px; background:var(--green-50); border:1px solid var(--green-100);
  border-radius:999px; color:var(--green-700); font-size:.6875rem; font-weight:650; letter-spacing:.05em; text-transform:uppercase; }
.stApp h1.pf-h1 { font-size: 2.5rem !important; font-weight:700 !important; margin:.5rem 0 0 !important; padding:0 !important; color:var(--ink-strong); }
.stApp .pf-lead { max-width:68ch; color:var(--ink-muted); font-size:1.0625rem !important; line-height:1.65; }
.stApp h2.pf-h2 { font-size:1.45rem !important; font-weight:700 !important; color:var(--ink-strong); margin:1.75rem 0 0 !important; padding:0 !important; letter-spacing:-0.017em; line-height:1.22; }
.stApp .pf-hint { color:var(--ink-soft); font-size:.8125rem !important; margin:2px 0 .25rem !important; }
.stApp .pf-t { font-size:.9375rem !important; font-weight:650; color:var(--ink-strong); margin:0 !important; }
.stApp .pf-s { font-size:.78rem !important; color:var(--ink-soft); margin:3px 0 .5rem !important; line-height:1.5; }
.pf-alerta { display:flex; flex-direction:column; gap:4px; padding:20px; border-left:4px solid; border-radius:12px; margin:.25rem 0 .75rem; }
.pf-alerta b.pf-at { font-size:.9375rem; color:var(--ink-strong); }
.pf-alerta span { font-size:.84rem !important; line-height:1.6; color:var(--ink-muted); }
.pf-alerta--info { background:var(--info-bg); border-color:var(--info); }
.pf-alerta--aviso { background:var(--warning-bg); border-color:var(--warning); }
.pf-nota { color:var(--ink-muted); font-size:.875rem; line-height:1.6; }
.pf-rodape { margin-top:1.5rem; padding-top:1rem; border-top:1px solid var(--line); color:var(--ink-soft); font-size:.75rem; line-height:1.6; }
/* cards de gráfico = .chart-card do portal */
[data-testid="stVerticalBlockBorderWrapper"]:has(> div > [data-testid="stVerticalBlock"]) ,
div[class*="st-key-card"] { background:#fff; border:1px solid var(--line) !important; border-radius:16px !important;
  box-shadow:var(--shadow-sm); padding:20px !important; }
div[class*="st-key-filtros"] { background:var(--surface-card); border:1px solid var(--line) !important; border-radius:16px !important;
  box-shadow:var(--shadow-sm); padding:20px !important; }
/* indicadores = .stat-card do portal */
[data-testid="stMetric"] { background:var(--surface-card); border:1px solid var(--line); border-radius:16px; padding:20px; box-shadow:var(--shadow-sm); height:100%; }
[data-testid="stMetricLabel"] p { font-size:.75rem !important; font-weight:650; color:var(--ink-muted) !important; white-space:normal !important; }
[data-testid="stMetricLabel"] div { white-space:normal !important; overflow:visible !important; }
[data-testid="stMetricValue"] { font-size:2.1rem !important; font-weight:700; color:var(--ink-strong); letter-spacing:-0.03em; }
[data-testid="stCaptionContainer"], .stCaption, [data-testid="stCaptionContainer"] p { color:var(--ink-soft) !important; font-size:.75rem !important; line-height:1.5 !important; }
[data-testid="stExpander"] details { border:none !important; }
[data-testid="stExpander"] summary { padding-left:0 !important; }
[data-testid="stExpander"] summary p { color:var(--green-600) !important; font-weight:600; font-size:.8125rem; }
[data-testid="stWidgetLabel"] p { font-weight:600; font-size:.8125rem; color:var(--ink) !important; }
div[data-baseweb="select"] > div { background:#fff !important; border-color:var(--line-strong) !important; border-radius:8px !important; }
</style>""", unsafe_allow_html=True)
if PORTAL:
    st.markdown("<style>[data-testid='stMainBlockContainer']{padding:4px 4px 24px !important;max-width:none !important;}"
                ".stElementContainer:has(iframe[title='st.iframe']), .element-container:has(iframe[height='0']){display:none;}</style>",
                unsafe_allow_html=True)
    # Informa ao portal a altura do conteúdo, para o iframe crescer junto (sem barra de rolagem dupla).
    components.html("""<script>
    const doc = window.parent.document;
    let ultimo = 0;
    function enviar() {
      const el = doc.querySelector('[data-testid="stMainBlockContainer"]');
      if (!el) return;
      const h = Math.ceil(el.scrollHeight) + 8;
      if (Math.abs(h - ultimo) > 2) { ultimo = h; window.top.postMessage({tipo: "pf-altura", altura: h}, "*"); }
    }
    new ResizeObserver(enviar).observe(doc.body);
    new MutationObserver(enviar).observe(doc.body, {subtree: true, childList: true});
    setInterval(enviar, 700);
    enviar();
    </script>""", height=0)


# ---------------------------------------------------------------- dados
@st.cache_data
def carregar():
    ind = pd.read_csv(DADOS / "indicadores.csv")
    clima = pd.read_csv(DADOS / "clima_mensal.csv")
    faixas = pd.read_csv(DADOS / "faixa_temperatura.csv")
    faixas_dias = pd.read_csv(DADOS / "faixa_temperatura_dias.csv")
    correl = pd.read_csv(DADOS / "correlacoes.csv")
    taxas = pd.read_csv(DADOS / "incidencia.csv")
    meta = json.loads((DADOS / "metadados.json").read_text(encoding="utf-8"))
    return ind, clima, faixas, faixas_dias, correl, taxas, meta


ind, clima, faixas, faixas_dias, correl, taxas, meta = carregar()
MINIMO_CASOS = 20  # cruzamentos de sexo/idade com menos casos não são exibidos


def pct(parte, total, dec=0):
    return f"{100 * parte / total:.{dec}f}%".replace(".", ",") if total else "—"


def num(n, dec=0):
    """Número no formato brasileiro (1.234,5)."""
    return f"{n:,.{dec}f}".replace(",", "#").replace(".", ",").replace("#", ".")


# Rótulos de eixo no formato brasileiro (Vega usa o padrão americano).
EIXO_BR = ("replace(replace(replace(datum.label, regexp(',', 'g'), '#'), "
           "regexp('[.]', 'g'), ','), regexp('#', 'g'), '.')")


# ---------------------------------------------------------------- gráficos
def tema():
    return {
        "config": {
            "font": FONTE_UI,
            "view": {"stroke": None},
            "background": "#ffffff",
            "autosize": {"type": "fit", "contains": "padding"},
            "padding": {"left": 4, "right": 8, "top": 6, "bottom": 4},
            "axis": {"labelColor": TEXTO2, "titleColor": TEXTO2, "gridColor": GRADE,
                     "domainColor": "#b9cdb3", "tickColor": "#b9cdb3", "labelFontSize": 12,
                     "titleFontSize": 12, "titleFontWeight": "normal"},
            "legend": {"labelColor": TEXTO2, "titleColor": TEXTO2, "labelFontSize": 12,
                       "orient": "top", "title": None},
        }
    }


if hasattr(alt, "theme"):  # Altair 5.5+
    alt.theme.register("painel", enable=True)(lambda: alt.theme.ThemeConfig(tema()))
else:
    alt.themes.register("painel", tema)
    alt.themes.enable("painel")


def barras(df, cat, val="casos", horizontal=False, ordem=None, titulo_val="Pessoas picadas",
           formato=",.0f", altura=None, rotulos=True, cores=None, sufixo=""):
    """Barra de uma série. `cores`: dict categoria → cor (o resto fica na cor da marca).
    Usado para destacar Cotia, deixar "Sem informação" em cinza e 2026 (incompleto) em cinza."""
    ordem = ordem or list(df[cat])
    dec = int(formato[-2]) if formato.endswith("f") and formato[-2].isdigit() else 0
    df = df.assign(_txt=df[val].map(lambda v: num(v, dec) + sufixo),
                   _cor=df[cat].map(lambda c: (cores or {}).get(c, AZUL)))
    tip = [alt.Tooltip(f"{cat}:N", title=""), alt.Tooltip("_txt:N", title=titulo_val)]
    cor = alt.Color("_cor:N", scale=None, legend=None)
    if horizontal:
        base = alt.Chart(df).encode(
            y=alt.Y(f"{cat}:N", sort=ordem, title=None, axis=alt.Axis(labelLimit=200, labelOverlap=False)),
            x=alt.X(f"{val}:Q", title=titulo_val, axis=alt.Axis(grid=True, tickCount=4, labelExpr=EIXO_BR)),
            tooltip=tip)
        graf = base.mark_bar(cornerRadiusEnd=4, height={"band": 0.7}).encode(color=cor)
        if rotulos:
            graf += base.mark_text(align="left", dx=4, color=TEXTO2, fontSize=12).encode(text="_txt:N")
        h = altura or 34 * len(df) + 60
    else:
        base = alt.Chart(df).encode(
            x=alt.X(f"{cat}:N", sort=ordem, title=None, axis=alt.Axis(labelAngle=0)),
            y=alt.Y(f"{val}:Q", title=titulo_val, axis=alt.Axis(tickCount=4, labelExpr=EIXO_BR)),
            tooltip=tip)
        graf = base.mark_bar(cornerRadiusEnd=4, width={"band": 0.75}).encode(color=cor)
        if rotulos:
            graf += base.mark_text(dy=-7, color=TEXTO2, fontSize=11).encode(text="_txt:N")
        h = altura or 260
    return graf.properties(height=h)


def bloco(titulo, leitura, grafico, tabela, fonte, nota=None):
    """Título + frase de leitura + gráfico + fonte/período/unidade + tabela acessível."""
    global _n_card
    _n_card += 1
    with st.container(border=True, key=f"card{_n_card}"):
        st.markdown(f"<p class='pf-t'>{titulo}</p><p class='pf-s'>{leitura}</p>", unsafe_allow_html=True)
        st.altair_chart(grafico, width="stretch", theme=None)
        st.caption(fonte + (f" · {nota}" if nota else ""))
        with st.expander("Ver os dados em tabela"):
            st.dataframe(tabela, hide_index=True, width="stretch")


_n_card = 0


def secao(titulo, dica=None):
    st.markdown(f"<h2 class='pf-h2'>{titulo}</h2>" + (f"<p class='pf-hint'>{dica}</p>" if dica else ""),
                unsafe_allow_html=True)


def alerta(tipo, titulo, texto):
    st.markdown(f"<div class='pf-alerta pf-alerta--{tipo}'><b class='pf-at'>{titulo}</b><span>{texto}</span></div>",
                unsafe_allow_html=True)


# ---------------------------------------------------------------- cabeçalho
if not PORTAL:
    st.markdown(
        "<span class='pf-eyebrow'>Painel de acompanhamento</span><h1 class='pf-h1'>Dados de Cotia</h1>"
        "<p class='pf-lead'>Pessoas picadas por escorpião, contadas pelos casos registrados (notificados) no SINAN: a época do ano, "
        "o clima, as taxas por 100 mil habitantes, o tempo até o atendimento, o uso de soro e quem é picado. "
        "<b>Os números são de acidentes notificados</b>, não da quantidade de escorpiões na cidade.</p>",
        unsafe_allow_html=True)

# ---------------------------------------------------------------- filtros (uma linha, acima dos gráficos)
rot_rec = {
    "cotia": f"Moradores de Cotia ({num(meta['recortes']['cotia']['casos'])} casos)",
    "regiao": f"13 municípios, por residência ({num(meta['recortes']['regiao']['casos'])} casos)",
}
filtros = st.container(key="filtros")
f1, f2 = filtros.columns([3, 2])
with f1:
    rec = st.radio("Onde a pessoa picada mora", list(rot_rec), format_func=rot_rec.get, horizontal=True,
                   help="Moradores de Cotia: pessoas que moram em Cotia, picadas em Cotia ou fora. 13 municípios: "
                        "pessoas que moram em Cotia ou em um dos outros 12 municípios do recorte da Equipe 2 "
                        "(inclui a cidade de São Paulo).")
with f2:
    anos_disp = sorted(ind["ano"].unique())
    ult_completo = max(a for a in anos_disp if a < ANO_PARCIAL)
    a0, a1 = st.select_slider("Período (ano do acidente)", options=anos_disp,
                              value=(anos_disp[0], ult_completo),
                              help="Começa em 2016–2025, os anos completos. 2026 vai só até 01/09/2026, "
                                   "fica fora das médias por mês e por estação e aparece em cinza.")

f3, f4, _ = filtros.columns([1, 1, 1])
with f3:
    sexo = st.selectbox("Sexo da vítima", ["Todos", "Feminino", "Masculino"])
with f4:
    grupos = ["Todas", "Crianças (0 a 11)", "Adolescentes (12 a 17)", "Adultos (18 a 59)", "Idosos (60 ou mais)"]
    grupo = st.selectbox("Faixa etária", grupos)
FILTRADO = sexo != "Todos" or grupo != "Todas"

COTIA = rec == "cotia"
periodo = f"{a0}–{a1}" if a0 != a1 else str(a0)
parcial = " (2026 até 01/09)" if a1 == ANO_PARCIAL else ""
RECORTE = "moradores de Cotia" if COTIA else "13 municípios, por residência"


def T(titulo):
    """Título do gráfico com o recorte (pedido da Equipe 3 para os gráficos regionais)."""
    return titulo + ("" if COTIA else " · 13 municípios, por residência")


def filtrar(df):
    df = df[(df["recorte"] == rec) & df["ano"].between(a0, a1)]
    if sexo != "Todos":
        df = df[df["sexo"] == sexo]
    if grupo != "Todas":
        df = df[df["grupo_idade"] == grupo]
    return df


sel = filtrar(ind)
anos_comp = [a for a in range(a0, a1 + 1) if a < ANO_PARCIAL]
sel_comp = sel[sel["ano"].isin(anos_comp)]
quem = []
if sexo != "Todos":
    quem.append({"Feminino": "mulheres", "Masculino": "homens"}[sexo])
if grupo != "Todas":
    quem.append(grupo.split(" (")[0].lower() + " (" + grupo.split(" (")[1])
QUEM = (" · Vítimas: " + ", ".join(quem)) if quem else ""
FONTE = (f"Fonte: SINAN, base {meta['versao_base']} (Equipes 1 e 2) · Recorte: {RECORTE} · "
         f"Período: {periodo}{parcial}{QUEM} · Unidade: pessoas picadas (casos notificados)")
FONTE_COMP = FONTE.replace(f"Período: {periodo}{parcial}",
                           f"Período: {anos_comp[0]}–{anos_comp[-1]} (só anos completos)" if anos_comp else "")
FONTE_CLIMA = (f"Fonte: SINAN e INMET (estação A755, Barueri) · Recorte: {RECORTE} · Período: {periodo}"
               f"{' (clima até 31/08/2026)' if a1 == ANO_PARCIAL else ''}{QUEM}")


def serie(indicador, df=None):
    df = sel if df is None else df
    t = df[df["indicador"] == indicador].groupby(["categoria", "ordem"], as_index=False)["casos"].sum()
    return t.sort_values(["ordem", "casos"], ascending=[True, False]).drop(columns="ordem")


def cinza_sem(df, cat="categoria"):
    return {SEM: CINZA} if SEM in set(df[cat]) else None


total = int(serie("sexo")["casos"].sum())
if total == 0:
    alerta("aviso", "Sem casos", "Não há casos registrados com esses filtros.")
    st.stop()
if FILTRADO and total < MINIMO_CASOS:
    alerta("aviso", "Poucos casos para exibir",
           f"Esse cruzamento tem menos de {MINIMO_CASOS} casos. Para proteger a privacidade das vítimas "
           "e evitar conclusões a partir de pouquíssimos casos, os gráficos não são exibidos. Amplie o período, "
           "troque para <b>13 municípios, por residência</b> ou remova um dos filtros.")
    st.stop()

alerta("info", "Sobre os dados",
       "Os números são de <b>acidentes notificados</b> ao SINAN, e não da população de escorpiões. "
       "Período da base: de 2016 a 01/09/2026, com <b>2026 incompleto</b>. "
       + ("Aqui estão só as pessoas que <b>moram em Cotia</b>, picadas na cidade ou fora dela. Cotia tem "
          "<b>poucos casos por ano</b> (de 2 a 12), então pequenas variações mudam bastante os percentuais. "
          "Para ver o padrão com mais segurança, compare com <b>13 municípios, por residência</b>." if COTIA else
          "Aqui estão as pessoas que moram em Cotia ou em mais 12 municípios da região. A cidade de São Paulo "
          "reúne 71% dos casos e 80% da população, então o padrão regional reflete sobretudo a capital.")
       + f" Base {meta['versao_base']}: Equipe 1 (Engenharia de Dados) e Equipe 2 (Estatística).")

# ---------------------------------------------------------------- visão geral
est_c = serie("estacao", sel_comp).set_index("categoria")["casos"]
tot_comp = int(est_c.sum())
tempo = serie("tempo_atendimento").set_index("categoria")["casos"]
clas = serie("classificacao").set_index("categoria")["casos"]
quente = est_c.get("Primavera", 0) + est_c.get("Verão", 0)
com_tempo = total - int(tempo.get(SEM, 0))
ate3 = int(tempo.get("0 a 1h", 0) + tempo.get("1 a 3h", 0))
tx_cotia = taxas.set_index("municipio").loc["Cotia"]
pos_cotia = list(taxas.sort_values("taxa", ascending=False)["municipio"]).index("Cotia") + 1
conj = meta["incidencia_conjunto"]

secao("Visão geral")
k1, k2, k3, k4 = st.columns(4)
k1.metric("Pessoas picadas", num(total), help=f"Casos de picada notificados ao SINAN em {periodo}{parcial}.")
k2.metric("Na primavera e no verão", pct(quente, tot_comp, 1) if tot_comp else "—",
          help="Setembro a fevereiro, só nos anos completos do período escolhido.")
k3.metric("Atendidos em até 3 horas", pct(ate3, com_tempo, 1),
          help=f"Entre os casos com o tempo informado ({num(com_tempo)}). Sobre todos os casos: {pct(ate3, total, 1)}.")
k4.metric("Taxa por 100 mil hab. por ano",
          num(tx_cotia["taxa"], 1) if COTIA else num(conj["taxa"], 2),
          help=("Cotia, 2016–2025: " if COTIA else "Os 13 municípios juntos, 2016–2025: ")
               + "casos de moradores ÷ 10 anos ÷ população do Censo 2022 × 100 mil. Não muda com os filtros."
               + (f" Cotia é a {pos_cotia}ª de 13." if COTIA else ""))

# ---------------------------------------------------------------- sazonalidade
secao("Sazonalidade", "Época do ano, pela data do acidente · só anos completos (2026 fica fora)")
if not anos_comp:
    alerta("aviso", "Só 2026 selecionado",
           "2026 vai até 01/09 e não tem todos os meses: a sazonalidade usa apenas anos completos. Amplie o período.")
else:
    n_anos = len(anos_comp)
    c1, c2 = st.columns([3, 2])
    with c1:
        mes = serie("mes", sel_comp).set_index("categoria").reindex(MESES, fill_value=0).reset_index()
        mes["media"] = mes["casos"] / n_anos
        top = mes.loc[mes["media"].idxmax(), "categoria"]
        dec_m = 1 if mes["media"].max() >= 5 else 2
        bloco(T("Média de pessoas picadas por mês"),
              f"Média por ano de {anos_comp[0]} a {anos_comp[-1]}. O mês com a maior média é {top}.",
              barras(mes, "categoria", val="media", ordem=MESES, titulo_val="Média por mês",
                     formato=f".{dec_m}f", rotulos=not COTIA),
              mes.rename(columns={"categoria": "Mês", "casos": "Pessoas picadas (soma)",
                                  "media": "Média por ano"}).round(2), FONTE_COMP,
              "No estado, o pico é em novembro (CVE-SP); nesta base, a maior média é em outubro." if not COTIA else
              "Com poucos casos, a média de Cotia oscila muito de um mês para outro.")
    with c2:
        estd = serie("estacao", sel_comp)
        estd["pct"] = 100 * estd["casos"] / tot_comp
        bloco(T("Por estação do ano"),
              f"Primavera e verão (setembro a fevereiro) reúnem {pct(quente, tot_comp, 1)} dos casos.",
              barras(estd, "categoria", val="pct", horizontal=True, titulo_val="% dos casos",
                     formato=".1f", sufixo="%"),
              estd.rename(columns={"categoria": "Estação", "casos": "Pessoas picadas", "pct": "%"}).round(1),
              FONTE_COMP, "Verão: dez–fev; outono: mar–mai; inverno: jun–ago; primavera: set–nov.")

secao("Evolução ao longo dos anos", "Tendência · 2026 em cinza (ano incompleto)")
anos = sel[sel["indicador"] == "sexo"].groupby("ano", as_index=False)["casos"].sum()
anos_c = anos[anos["ano"] < ANO_PARCIAL]
pico = anos_c.loc[anos_c["casos"].idxmax()] if len(anos_c) else anos.iloc[0]
anos["ano"] = anos["ano"].astype(str)
leit_ano = f"O ano completo com mais casos foi {int(pico['ano'])} ({num(pico['casos'])})."
if len(anos_c) >= 2 and anos_c["casos"].iloc[0] > 0:
    ini, fim = anos_c.iloc[0], anos_c.iloc[-1]
    leit_ano = (f"De {int(ini['ano'])} a {int(fim['ano'])}, as notificações passaram de {num(ini['casos'])} para "
                f"{num(fim['casos'])}. " + leit_ano +
                " Mais notificações podem refletir mudanças no registro e no acesso ao atendimento, "
                "não só mais escorpiões.")
bloco(T("Pessoas picadas por ano"), leit_ano,
      barras(anos, "ano", ordem=list(anos["ano"]), cores={str(ANO_PARCIAL): CINZA}),
      anos.rename(columns={"ano": "Ano", "casos": "Pessoas picadas"}), FONTE,
      "2026 (cinza) vai até 01/09/2026 e está sujeito a notificações tardias." if a1 == ANO_PARCIAL else None)

# ---------------------------------------------------------------- clima
secao("Clima e ocorrência", "Estação automática A755 (Barueri/SP), usada como aproximação regional")
alerta("aviso", "Leitura com cuidado",
       "O clima vem de <b>uma única estação</b> (A755, em Barueri), com o dia contado em horário universal (UTC), "
       "e não reflete cada bairro. Os gráficos mostram <b>associação</b> entre calor e acidentes; "
       f"isso não prova que o clima cause os acidentes. A chuva não foi medida em {num(meta['dias_sem_chuva_medida'])} "
       "dias da série: ausência de medição não é ausência de chuva.")

fx = faixas_dias[faixas_dias["ano"].between(a0, a1)].groupby("faixa_temp")["dias"].sum().to_frame()
fx["casos"] = filtrar(faixas).groupby("faixa_temp")["casos"].sum()
fx = fx.fillna({"casos": 0}).reset_index()
fator = 100 if COTIA else 1
unid = "a cada 100 dias" if COTIA else "por dia"
fx["media"] = fator * fx["casos"] / fx["dias"]
fx = fx.set_index("faixa_temp").reindex(FAIXAS_TEMP).dropna().reset_index()
cr = correl[correl["recorte"] == rec].set_index("variavel")

c1, c2 = st.columns(2)
with c1:
    if len(fx):
        leitura = (f"Em dias até 16 °C a média é de {num(fx['media'].iloc[0], 2)} pessoa picada {unid}; "
                   f"acima de 25 °C, {num(fx['media'].iloc[-1], 2)}.")
        bloco(T(f"Média de pessoas picadas {unid}, por temperatura do dia"),
              leitura,
              barras(fx, "faixa_temp", val="media", ordem=FAIXAS_TEMP,
                     titulo_val=f"Pessoas picadas {unid}", formato=".2f"),
              fx.rename(columns={"faixa_temp": "Temperatura média do dia", "dias": "Dias",
                                 "casos": "Pessoas picadas", "media": f"Média {unid}"}).round(2),
              FONTE_CLIMA,
              "Com poucos casos por dia em Cotia, a diferença entre as faixas não é confiável." if COTIA
              else "A faixa acima de 25 °C tem poucos dias (cerca de 180).")
with c2:
    cm = clima[(clima["recorte"] == rec) & clima["ano"].between(a0, a1)] \
        .groupby("mes", as_index=False)["temp_media"].mean()
    cm["Mês"] = cm["mes"].map(lambda m: MESES[m - 1])
    cm["temp_txt"] = cm["temp_media"].map(lambda v: num(v, 1))
    n_c = len(anos_comp)
    pm = serie("mes", sel_comp).set_index("categoria")["casos"].reindex(MESES, fill_value=0)
    cm["picadas"] = cm["Mês"].map(lambda m: pm[m] / n_c if n_c else None)
    cm["pic_txt"] = cm["picadas"].map(lambda v: num(v, 2) if v is not None else "—")
    xm = alt.X("Mês:N", sort=MESES, title=None, axis=alt.Axis(labelAngle=0))
    tip = [alt.Tooltip("Mês:N"), alt.Tooltip("pic_txt:N", title="Pessoas picadas (média)"),
           alt.Tooltip("temp_txt:N", title="°C")]
    l_pic = alt.Chart(cm).mark_line(color=LARANJA, strokeWidth=2.5, point=alt.OverlayMarkDef(size=60, color=LARANJA)) \
        .encode(x=xm, y=alt.Y("picadas:Q", title="Pessoas picadas (média por mês)",
                              axis=alt.Axis(tickCount=4, labelExpr=EIXO_BR, titleColor=LARANJA)), tooltip=tip)
    l_tmp = alt.Chart(cm).mark_line(color=AZUL, strokeWidth=2, point=alt.OverlayMarkDef(size=60, color=AZUL)) \
        .encode(x=xm, y=alt.Y("temp_media:Q", title="Temperatura média (°C)", scale=alt.Scale(zero=False),
                              axis=alt.Axis(tickCount=4, labelExpr=EIXO_BR, orient="right", titleColor=AZUL)), tooltip=tip)
    linha = alt.layer(l_pic, l_tmp).resolve_scale(y="independent").properties(height=260)
    if n_c:
        p_top, p_min = pm.idxmax(), pm.idxmin()
        t = cm.set_index("Mês")["temp_media"]
        leit = (f"Linha laranja: média de pessoas picadas em cada mês ({anos_comp[0]}–{anos_comp[-1]}); linha verde: "
                f"temperatura média. Mais picadas em {p_top}, menos em {p_min}; o mês mais quente é {t.idxmax()} "
                f"e o mais frio, {t.idxmin()}.")
    else:
        leit = "Selecione ao menos um ano completo para ver as picadas por mês."
    bloco(T("Pessoas picadas e temperatura média, por mês"), leit, linha,
          cm[["Mês", "picadas", "temp_media"]].rename(columns={"picadas": "Pessoas picadas (média)",
                                                              "temp_media": "Temperatura média (°C)"}).round(2),
          FONTE_CLIMA, "Eixo da esquerda: pessoas picadas; eixo da direita: °C. Associação não indica causa.")

leit_corr = {
    "regiao": f"Na série diária completa, a temperatura tem correlação positiva fraca com o número de acidentes "
              f"(ρ = {num(cr.loc['Temperatura média', 'rho'], 2)}); chuva e umidade têm correlação muito fraca.",
    "cotia": "Em Cotia há poucos casos por dia para medir a relação dia a dia: a associação com a temperatura "
             "é muito fraca e a chuva e a umidade não mostraram relação. Use os 13 municípios como referência.",
}[rec]
with st.expander("Como a relação com o clima foi medida"):
    st.markdown(
        f"{leit_corr}\n\n"
        f"Correlação de Spearman entre o clima do dia e o número de notificações no dia, de 01/01/2016 a "
        f"31/08/2026, com todas as vítimas do recorte (sem os filtros de ano, sexo e idade). "
        f"Correlação não indica causa.")
    st.dataframe(cr.reset_index().rename(columns={"variavel": "Variável", "dias": "Dias com dado",
                                                  "rho": "ρ (Spearman)", "p": "p-valor"})
                 .drop(columns="recorte").round({"p-valor": 4}), hide_index=True, width="stretch")
    st.caption("Os testes usam só os dias com dado válido; a chuva ausente nunca vira zero.")

# ---------------------------------------------------------------- taxas
secao("Taxa por 100 mil habitantes", "Para comparar municípios de tamanhos diferentes · 2016–2025 · não muda com os filtros")
ordem_tx = list(taxas.sort_values("taxa", ascending=False)["municipio"])
destaque = {"Cotia": LARANJA}
c1, c2 = st.columns(2)
with c1:
    bloco("Taxa média anual por município · 13 municípios, por residência",
          f"Cotia (em laranja) teve {num(tx_cotia['taxa'], 1)} casos por 100 mil habitantes por ano, a {pos_cotia}ª de 13; "
          f"o conjunto dos 13 municípios teve {num(conj['taxa'], 2)}.",
          barras(taxas, "municipio", val="taxa", horizontal=True, ordem=ordem_tx,
                 titulo_val="Casos por 100 mil hab. por ano", formato=".1f", cores=destaque),
          taxas.rename(columns={"municipio": "Município", "populacao": "População (Censo 2022)",
                                "casos_2016_2025": "Casos 2016–2025", "taxa": "Taxa média anual",
                                "casos_2025": "Casos 2025", "taxa_2025": "Taxa 2025"})
          [["Município", "População (Censo 2022)", "Casos 2016–2025", "Taxa média anual", "Casos 2025", "Taxa 2025"]],
          f"Fonte: SINAN, base {meta['versao_base']}; população: IBGE, Censo 2022 · Período: 2016–2025",
          "População de 2022 usada em todos os anos. Municípios com poucos casos (Vargem Grande Paulista, "
          "Itapecerica da Serra, Ibiúna) têm taxas instáveis.")
with c2:
    bloco("Taxa em crianças de 0 a 9 anos · 13 municípios, por residência",
          f"Casos em crianças de 0 a 9 anos por 100 mil crianças dessa idade, por ano. Conjunto: "
          f"{num(conj['taxa_0_9'], 2)}; Cotia: {num(tx_cotia['taxa_0_9'], 2)}.",
          barras(taxas, "municipio", val="taxa_0_9", horizontal=True, ordem=ordem_tx,
                 titulo_val="Casos por 100 mil crianças por ano", formato=".1f", cores=destaque),
          taxas.rename(columns={"municipio": "Município", "populacao_0_9": "População 0 a 9 anos",
                                "casos_0_9": "Casos 0 a 9 anos (2016–2025)", "taxa_0_9": "Taxa 0 a 9 anos"})
          [["Município", "População 0 a 9 anos", "Casos 0 a 9 anos (2016–2025)", "Taxa 0 a 9 anos"]],
          f"Fonte: SINAN, base {meta['versao_base']}; população: IBGE, Censo 2022 · Período: 2016–2025",
          "Mesma ordem do gráfico ao lado. A população de 0 a 9 anos de Cotia (38.011) foi informada pela "
          "Equipe 2; fonte a confirmar. Taxas com poucos casos são instáveis.")

# ---------------------------------------------------------------- onde
secao("Onde ocorrem os acidentes", "Município onde mora × município onde foi picado")
ro = serie("residencia_ocorrencia")
ro[["grupo", "situacao"]] = ro["categoria"].str.split("|", expand=True)
ordem_cor = ["Picado no município onde mora", "Picado em outro município"]
tot_ro = ro.groupby("situacao")["casos"].sum()
if COTIA:
    fora = int(tot_ro.get(ordem_cor[1], 0))
    leitura = f"{num(fora)} dos {num(total)} moradores de Cotia notificados foram picados em outro município."
    dados_ro = ro
else:
    leitura = (f"{pct(tot_ro.get(ordem_cor[1], 0), total, 1)} das pessoas foram picadas fora do município onde moram. "
               "Contagens absolutas refletem o tamanho da população: para comparar, use as taxas acima.")
    g = ro.groupby("grupo")["casos"].sum().sort_values(ascending=False)
    dados_ro = ro[ro["grupo"].isin(g.head(8).index)]
ordem_g = list(dados_ro.groupby("grupo")["casos"].sum().sort_values(ascending=False).index)
graf = alt.Chart(dados_ro).mark_bar(cornerRadiusEnd=4, stroke="#ffffff", strokeWidth=2, height={"band": 0.7}).encode(
    y=alt.Y("grupo:N", sort=ordem_g, title=None, axis=alt.Axis(labelLimit=180)),
    x=alt.X("casos:Q", title="Pessoas picadas", axis=alt.Axis(tickCount=4, labelExpr=EIXO_BR)),
    color=alt.Color("situacao:N", scale=alt.Scale(domain=ordem_cor, range=[AZUL, LARANJA])),
    order=alt.Order("situacao:N", sort="descending"),
    tooltip=[alt.Tooltip("grupo:N", title="Mora em"), alt.Tooltip("situacao:N", title=""),
             alt.Tooltip("casos:Q", title="Pessoas picadas")],
).properties(height=44 * len(ordem_g) + 90)
tab = dados_ro.pivot_table(index="grupo", columns="situacao", values="casos", fill_value=0) \
    .reindex(ordem_g).reset_index().rename(columns={"grupo": "Município onde mora"})
bloco(T("A pessoa foi picada no município onde mora?"), leitura, graf, tab, FONTE,
      None if COTIA else "Mostra os 8 municípios com mais casos.")

# ---------------------------------------------------------------- atendimento e soro
secao("Atendimento e soro")
c1, c2 = st.columns(2)
with c1:
    tp = serie("tempo_atendimento")
    bloco(T("Tempo entre a picada e o atendimento"),
          f"{pct(ate3, com_tempo, 1)} dos casos com o tempo informado foram atendidos em até 3 horas "
          f"({pct(ate3, total, 1)} de todos os casos).",
          barras(tp, "categoria", horizontal=True, cores=cinza_sem(tp)),
          tp.rename(columns={"categoria": "Tempo até o atendimento", "casos": "Pessoas picadas"}), FONTE,
          "O campo vem em faixas de tempo. “Sem informação” (cinza) fica fora do percentual.")
with c2:
    if COTIA:
        with st.container(border=True, key="card_soro_cotia"):
            st.markdown("<p class='pf-t'>Soro por classificação do caso</p>", unsafe_allow_html=True)
            alerta("info", "Disponível só para os 13 municípios",
                   "Cotia tem poucos casos moderados e graves. Para não expor vítimas nem tirar conclusões de "
                   "pouquíssimos casos, a gravidade, o soro e o óbito não são mostrados só para Cotia. "
                   "Troque para <b>13 municípios, por residência</b>.")
    else:
        cs = serie("classificacao_soro")
        cs[["Classificação", "Soro"]] = cs["categoria"].str.split("|", expand=True)
        cs = cs[cs["Classificação"].isin(["Leve", "Moderado", "Grave"])]
        cs["pct"] = 100 * cs["casos"] / cs.groupby("Classificação")["casos"].transform("sum")
        sim = cs[cs["Soro"] == "Sim"].set_index("Classificação")["pct"]
        leitura = "Quanto mais grave o caso, maior o uso de soro: " + "; ".join(
            f"{c.lower()} {num(sim.get(c, 0), 1)}%" for c in ["Leve", "Moderado", "Grave"] if c in set(cs["Classificação"])
        ) + ". A decisão de aplicar soro é sempre da equipe de saúde."
        cs["pct_txt"] = cs["pct"].map(lambda v: num(v, 1) + "%")
        n_cls = cs.groupby("Classificação")["casos"].sum()
        cs["rotulo"] = cs["Classificação"].map(lambda c: f"{c} (n={num(n_cls[c])})")
        ordem_c = [f"{c} (n={num(n_cls[c])})" for c in ["Leve", "Moderado", "Grave"] if c in n_cls]
        graf = alt.Chart(cs).mark_bar(stroke="#ffffff", strokeWidth=2, height={"band": 0.7}).encode(
            y=alt.Y("rotulo:N", sort=ordem_c, title=None, axis=alt.Axis(labelOverlap=False)),
            x=alt.X("pct:Q", title="% dos casos da classificação", scale=alt.Scale(domain=[0, 100]),
                    axis=alt.Axis(tickCount=5)),
            color=alt.Color("Soro:N", scale=alt.Scale(domain=["Sim", "Não", SEM], range=[AZUL, LARANJA, CINZA]),
                            legend=alt.Legend(title="Recebeu soro?")),
            order=alt.Order("ordem_soro:Q"),
            tooltip=["Classificação:N", "Soro:N", alt.Tooltip("casos:Q", title="Pessoas picadas"),
                     alt.Tooltip("pct_txt:N", title="%")],
        ).transform_calculate(ordem_soro=f"indexof(['Sim','Não','{SEM}'], datum.Soro)") \
            .properties(height=48 * len(ordem_c) + 110)
        bloco(T("Soro por classificação do caso"), leitura, graf,
              cs.pivot_table(index="Classificação", columns="Soro", values="casos", fill_value=0)
              .reindex([c for c in ["Leve", "Moderado", "Grave"] if c in n_cls]).reset_index(),
              FONTE, "Registro administrativo: não avalia se o tratamento foi adequado. "
                     "Casos sem classificação não aparecem no gráfico.")

# ---------------------------------------------------------------- perfil
secao("Quem é picado e onde no corpo", "Descreve quem foi notificado, não o risco de cada grupo")
c1, c2 = st.columns(2)
with c1:
    fe = serie("faixa_etaria")
    criancas = int(fe.loc[fe["categoria"] == "0 a 11 anos", "casos"].sum())
    bloco(T("Faixa etária"),
          (f"Adultos são a maioria. Crianças de 0 a 11 anos somam {num(criancas)} casos "
           f"({pct(criancas, total)}) e pedem atenção pelo risco maior de gravidade.")
          if grupo == "Todas" else f"Filtro ativo: {grupo.lower()}.",
          barras(fe, "categoria", horizontal=True, ordem=list(fe["categoria"]), cores={"Idade a confirmar": CINZA}),
          fe.rename(columns={"categoria": "Faixa etária", "casos": "Pessoas picadas"}), FONTE,
          "“Idade a confirmar” (cinza): registros com idade “0 dias”, provável dado ausente."
          + (" Filtro de faixa etária ativo: só a faixa escolhida aparece." if grupo != "Todas" else ""))
with c2:
    lp = serie("local_picada").sort_values("casos", ascending=False)
    lp = pd.concat([lp[lp["categoria"] != SEM], lp[lp["categoria"] == SEM]])
    maos = lp.loc[lp["categoria"].isin(["Mão", "Dedo da mão"]), "casos"].sum()
    bloco(T("Parte do corpo atingida"),
          f"Mãos e dedos das mãos respondem por {pct(maos, total)} dos acidentes: "
          "cuidado ao mexer em entulho, roupas e calçados.",
          barras(lp, "categoria", horizontal=True, cores=cinza_sem(lp)),
          lp.rename(columns={"categoria": "Local da picada", "casos": "Pessoas picadas"}), FONTE)

if not COTIA:
    c1, c2 = st.columns(2)
    with c1:
        rc = serie("raca_cor")
        rc["pct"] = 100 * rc["casos"] / total
        bloco(T("Raça/cor"),
              f"{pct(rc.loc[rc['categoria'] == SEM, 'casos'].sum(), total, 1)} dos casos estão sem informação de raça/cor.",
              barras(rc, "categoria", val="pct", horizontal=True, titulo_val="% dos casos", formato=".1f",
                     sufixo="%", cores=cinza_sem(rc)),
              rc.rename(columns={"categoria": "Raça/cor", "casos": "Pessoas picadas", "pct": "%"}).round(1), FONTE,
              "Sem a população de cada grupo, não dá para dizer que um grupo tem mais risco.")
    with c2:
        es = serie("escolaridade").sort_values("casos", ascending=False)
        es = pd.concat([es[es["categoria"] != SEM], es[es["categoria"] == SEM]])
        es["pct"] = 100 * es["casos"] / total
        bloco(T("Escolaridade"),
              f"{pct(es.loc[es['categoria'] == SEM, 'casos'].sum(), total, 1)} dos casos estão sem informação "
              "de escolaridade, o que limita qualquer comparação.",
              barras(es, "categoria", val="pct", horizontal=True, titulo_val="% dos casos", formato=".1f",
                     sufixo="%", cores=cinza_sem(es)),
              es.rename(columns={"categoria": "Escolaridade", "casos": "Pessoas picadas", "pct": "%"}).round(1), FONTE,
              "“Não se aplica”: crianças em idade pré-escolar.")

    fc = serie("faixa_classificacao")
    fc[["faixa", "cls"]] = fc["categoria"].str.split("|", expand=True)
    fg = fc.groupby("faixa").apply(
        lambda d: pd.Series({"casos": d["casos"].sum(),
                             "mod_grave": d.loc[d["cls"].isin(["Moderado", "Grave"]), "casos"].sum()}),
        include_groups=False).reset_index()
    ordem_f = [f for f in ["0 a 11 anos", "12 a 17 anos", "18 a 39 anos", "40 a 59 anos", "60 anos ou mais"]
               if f in set(fg["faixa"])]
    fg = fg.set_index("faixa").reindex(ordem_f).reset_index()
    fg = fg[fg["casos"] >= MINIMO_CASOS]
    if len(fg):
        fg["pct"] = 100 * fg["mod_grave"] / fg["casos"]
        topf = fg.loc[fg["pct"].idxmax()]
        bloco(T("Casos moderados ou graves por faixa etária"),
              f"A proporção de casos moderados ou graves é maior em {topf['faixa']} ({num(topf['pct'], 1)}%). "
              "Por isso a orientação é levar crianças picadas ao atendimento imediatamente.",
              barras(fg, "faixa", val="pct", ordem=ordem_f, titulo_val="% moderados ou graves", formato=".1f",
                     sufixo="%"),
              fg.rename(columns={"faixa": "Faixa etária", "casos": "Pessoas picadas",
                                 "mod_grave": "Moderados ou graves", "pct": "%"}).round(1), FONTE,
              "Denominador: todos os casos da faixa, inclusive sem classificação. Faixas com menos de 20 casos não aparecem.")

sx = serie("sexo").set_index("categoria")["casos"]
trab = int(serie("trabalho").set_index("categoria")["casos"].get("Sim", 0))
frase = (f"Sexo: {num(sx.get('Masculino', 0))} masculino ({pct(sx.get('Masculino', 0), total, 1)}) e "
         f"{num(sx.get('Feminino', 0))} feminino. {num(trab)} acidentes foram relacionados ao trabalho.")
if not COTIA:
    ev = serie("evolucao").set_index("categoria")["casos"]
    obitos = int(ev[[c for c in ev.index if c.startswith("Óbito")]].sum())
    frase += (f" {num(ev.get('Cura', 0))} casos evoluíram para cura e {num(ev.get(SEM, 0))} estão sem informação"
              f"{f'; {obitos} óbito(s) registrado(s)' if obitos else ''}.")
st.markdown(f"<p class='pf-nota'>{frase}</p>", unsafe_allow_html=True)

# ---------------------------------------------------------------- como ler
secao("Como ler esses dados")
st.markdown(f"""
- Os números são **acidentes notificados** no SINAN, não a quantidade de escorpiões na cidade nem as vezes em que um escorpião foi apenas visto.
- Período da base: de 2016 a **01/09/2026**. 2026 está incompleto, aparece em cinza e fica fora das médias e das taxas.
- **Contagem ou taxa?** A contagem mostra quantas pessoas foram picadas; a **taxa por 100 mil habitantes** permite comparar municípios de tamanhos diferentes.
- O clima vem de **uma única estação** (A755, Barueri), com o dia em horário universal (UTC), usada como aproximação regional. Ele mostra **associação** com os acidentes, não causa.
- Campos sem resposta aparecem como **“Sem informação”** e ficam visíveis nos gráficos (em cinza).
- {"Cotia tem poucos casos por ano: percentuais mudam muito com poucos casos. Gravidade, soro e óbito não são mostrados só para Cotia." if COTIA else "A cidade de São Paulo concentra a maior parte das notificações e da população, então o padrão regional reflete sobretudo a capital."}
- A atenção maior com crianças se deve ao risco de gravidade, não a uma preferência do escorpião por picar crianças.
""")

with st.expander("Fontes, período e versão dos dados"):
    r = meta["recortes"][rec]
    st.markdown(f"""
**Notificações:** SINAN — fichas de acidentes por animais peçonhentos, tipo escorpião. Base GOLD de 22/10/2026 (Equipe 1, Engenharia de Dados), tratada pela Equipe 2 (Estatística) na Sprint 3: acidentes de 2016 em diante, 10 duplicatas removidas, “Ignorado” e “Não informado” unidos em “Sem informação”. Data de referência: data do acidente. Neste recorte: acidentes de {r['inicio']} a {r['fim']}.

**Clima:** INMET — estação automática A755 (Barueri/SP), série diária de 01/01/2016 a {meta['fim_clima']}.

**População:** IBGE, Censo 2022 (total e de 0 a 9 anos), a mesma usada pela Equipe 2.

**Recortes:**
- *Moradores de Cotia:* pessoas que moram em Cotia ({num(meta['recortes']['cotia']['casos'])} casos).
- *13 municípios, por residência:* pessoas que moram em {", ".join(meta['municipios_regiao'])} ({num(meta['recortes']['regiao']['casos'])} casos).

**Análise:** indicadores I01 a I13 e testes definidos pela Equipe 2 (Plano de Análise, Sprint 3).

Tabelas geradas em {meta['gerado_em']}. O painel usa apenas tabelas agregadas, sem dados individuais.
""")
st.markdown(
    f"<div class='pf-rodape'><b>Fonte:</b> SINAN (base {meta['versao_base']}), INMET e IBGE · "
    f"<b>Revisão:</b> {REVISAO} · <b>Responsável:</b> {RESPONSAVEL}.<br>"
    "Material educativo. Não substitui a avaliação de profissionais de saúde. "
    "Em caso de picada, procure atendimento imediatamente ou ligue SAMU 192.</div>",
    unsafe_allow_html=True)
