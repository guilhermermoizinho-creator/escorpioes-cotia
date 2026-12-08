"""
Gera as tabelas agregadas do Dashboard a partir da base da Sprint 3 (Equipe 2).

Uso:
    python preparar_dados.py caminho/casos_tratados.csv caminho/clima.csv

Entradas (NÃO subir para o GitHub nem publicar, são dados de nível do registro):
    casos_tratados.csv  base GOLD de 22/10/2026 (Equipe 1) tratada pela Equipe 2 na Sprint 3:
                        sem acidentes anteriores a 2016, sem duplicatas, "Sem informação" padronizado.
    clima.csv           série diária do INMET (estação A755, Barueri), 01/01/2016 a 31/08/2026.

Saída: pasta dados/ só com tabelas agregadas, lidas pelo app.py.

Recortes (os mesmos do relatório da Equipe 2, Sprint 3):
    cotia   pessoas que MORAM em Cotia (72 casos, 2016 a 01/09/2026)
    regiao  pessoas que moram em um dos 13 municípios do recorte, Cotia incluída (6.893 casos)
"""
import json
import sys
from datetime import date
from pathlib import Path

import numpy as np
import pandas as pd
from scipy import stats

VERSAO_BASE = "GOLD 22/10/2026 (Sprint 3)"
FIM_CLIMA = pd.Timestamp("2026-08-31")
SEM = "Sem informação"

# População do Censo 2022 (IBGE) usada pela Equipe 2 nas taxas (total e 0 a 9 anos).
POPULACAO = {
    "São Paulo": (11451245, 1282375), "Osasco": (728615, 89811), "Carapicuíba": (386984, 51020),
    "Barueri": (316473, 42442), "Cotia": (274413, 38011), "Taboão da Serra": (273542, 33730),
    "Embu das Artes": (250691, 34295), "Itapevi": (232297, 34450), "Itapecerica da Serra": (158522, 21588),
    "Jandira": (118045, 15577), "São Roque": (79484, 9509), "Ibiúna": (75605, 10001),
    "Vargem Grande Paulista": (50415, 6571),
}
MUNICIPIOS = list(POPULACAO)

MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
ORDEM = {
    "estacao": ["Verão", "Outono", "Inverno", "Primavera"],
    "tempo_atendimento": ["0 a 1h", "1 a 3h", "3 a 6h", "6 a 12h", "12 a 24h", "24h ou mais", SEM],
    "faixa_etaria": ["0 a 11 anos", "12 a 17 anos", "18 a 39 anos", "40 a 59 anos",
                     "60 anos ou mais", "Idade a confirmar"],
    "classificacao": ["Leve", "Moderado", "Grave", SEM],
    "raca_cor": ["Branca", "Parda", "Preta", "Amarela", "Indígena", SEM],
}
GRUPO_IDADE = {"0 a 11 anos": "Crianças (0 a 11)", "12 a 17 anos": "Adolescentes (12 a 17)",
               "18 a 39 anos": "Adultos (18 a 59)", "40 a 59 anos": "Adultos (18 a 59)",
               "60 anos ou mais": "Idosos (60 ou mais)", "Idade a confirmar": "Idade a confirmar"}
DIMS = ["ano", "sexo", "grupo_idade"]
FAIXAS_TEMP = [(-np.inf, 16, "Até 16 °C"), (16, 19, "16 a 19 °C"), (19, 22, "19 a 22 °C"),
               (22, 25, "22 a 25 °C"), (25, np.inf, "Acima de 25 °C")]


def faixa_etaria(idade_txt: str, anos: float) -> str:
    # "0 dias" aparece 22 vezes: tratado como idade a confirmar (provável dado ausente).
    if str(idade_txt).strip() == "0 dias" or pd.isna(anos):
        return "Idade a confirmar"
    # Marcos legais: criança até 11 anos e adolescente de 12 a 17 (ECA); idoso a partir de 60.
    if anos < 12:
        return "0 a 11 anos"
    if anos < 18:
        return "12 a 17 anos"
    if anos < 40:
        return "18 a 39 anos"
    if anos < 60:
        return "40 a 59 anos"
    return "60 anos ou mais"


def faixa_temp(t):
    if pd.isna(t):
        return None
    for lo, hi, nome in FAIXAS_TEMP:
        if lo < t <= hi:
            return nome
    return None


def main(casos_path: str, clima_path: str, saida: Path):
    saida.mkdir(parents=True, exist_ok=True)
    g = pd.read_csv(casos_path, sep=";", decimal=",", encoding="utf-8-sig", low_memory=False)
    clima = pd.read_csv(clima_path, sep=";", decimal=",", encoding="utf-8-sig", parse_dates=["Data"])
    clima = clima.rename(columns={"Data": "data", "Chuva_mm": "chuva", "Temp_media_C": "temp",
                                  "Umidade_pct": "umid"})

    g = g[g["Residência_no_recorte"] == True].copy()  # noqa: E712 (coluna booleana)
    g["data"] = pd.to_datetime(g["Data do Acidente"], errors="coerce")
    g["ano"] = g["data"].dt.year
    g["mes"] = g["data"].dt.month
    g["faixa"] = [faixa_etaria(t, a) for t, a in zip(g["Idade"], g["Idade_anos"])]
    g["grupo_idade"] = g["faixa"].map(GRUPO_IDADE)
    g["sexo"] = g["Sexo"]

    recortes = {
        "cotia": g[g["Município de Residência"] == "Cotia"],
        "regiao": g,
    }

    linhas = []

    def add(rec, df, indicador, serie, ordem=None):
        tab = df.assign(_cat=serie).groupby(DIMS + ["_cat"]).size().reset_index(name="casos")
        for _, r in tab.iterrows():
            pos = ordem.index(r["_cat"]) if ordem and r["_cat"] in ordem else 99
            linhas.append([rec, int(r["ano"]), r["sexo"], r["grupo_idade"], indicador, r["_cat"], pos,
                           int(r["casos"])])

    for rec, df in recortes.items():
        df = df.copy()
        add(rec, df, "mes", df["mes"].map(lambda m: MESES[m - 1]), MESES)
        add(rec, df, "estacao", df["Estacao"], ORDEM["estacao"])
        add(rec, df, "tempo_atendimento", df["Tempo entre Picada e Atendimento"], ORDEM["tempo_atendimento"])
        add(rec, df, "classificacao", df["Classificação do Caso"], ORDEM["classificacao"])
        add(rec, df, "classificacao_soro", df["Classificação do Caso"] + "|" + df["Soroterapia Aplicada"])
        add(rec, df, "local_picada", df["Local da Picada"])
        add(rec, df, "faixa_etaria", df["faixa"], ORDEM["faixa_etaria"])
        add(rec, df, "faixa_classificacao", df["faixa"] + "|" + df["Classificação do Caso"])
        add(rec, df, "sexo", df["Sexo"])
        add(rec, df, "raca_cor", df["Raça/Cor"], ORDEM["raca_cor"])
        add(rec, df, "escolaridade", df["Escolaridade"])
        add(rec, df, "evolucao", df["Evolução do Caso"])
        add(rec, df, "trabalho", df["Acidente Relacionado ao Trabalho"])
        mesmo = np.where(df["Município de Residência"] == df["Município de Ocorrência"],
                         "Picado no município onde mora", "Picado em outro município")
        add(rec, df, "residencia_ocorrencia",
            df["Município de Residência"] + "|" + pd.Series(mesmo, index=df.index))

    pd.DataFrame(linhas, columns=["recorte", "ano", "sexo", "grupo_idade", "indicador", "categoria",
                                  "ordem", "casos"]) \
        .to_csv(saida / "indicadores.csv", index=False)

    # ---- taxas por 100 mil habitantes (Censo 2022), anos completos 2016–2025
    comp = g[g["ano"].between(2016, 2025)]
    tx = []
    for mun, (pop, pop09) in POPULACAO.items():
        d = comp[comp["Município de Residência"] == mun]
        d25 = d[d["ano"] == 2025]
        crianca = d["Idade_anos"] < 10
        tx.append({
            "municipio": mun, "populacao": pop, "populacao_0_9": pop09,
            "casos_2016_2025": len(d), "taxa": round(len(d) / 10 / pop * 1e5, 2),
            "casos_2025": len(d25), "taxa_2025": round(len(d25) / pop * 1e5, 2),
            "casos_0_9": int(crianca.sum()), "taxa_0_9": round(crianca.sum() / 10 / pop09 * 1e5, 2),
        })
    tx = pd.DataFrame(tx).sort_values("taxa", ascending=False)
    conj = {"casos": int(tx["casos_2016_2025"].sum()), "pop": int(tx["populacao"].sum()),
            "casos_0_9": int(tx["casos_0_9"].sum()), "pop_0_9": int(tx["populacao_0_9"].sum())}
    conj["taxa"] = round(conj["casos"] / 10 / conj["pop"] * 1e5, 2)
    conj["taxa_0_9"] = round(conj["casos_0_9"] / 10 / conj["pop_0_9"] * 1e5, 2)
    tx.to_csv(saida / "incidencia.csv", index=False)

    # ---- clima (série diária só para calcular agregados; não é exportada)
    dias = clima[clima["data"] <= FIM_CLIMA].copy()
    mensal, faixas, correl = [], [], []
    dias["faixa_temp"] = dias["temp"].map(faixa_temp)
    dias["ano"] = dias["data"].dt.year
    dias.dropna(subset=["faixa_temp"]).groupby(["ano", "faixa_temp"]).size() \
        .reset_index(name="dias").to_csv(saida / "faixa_temperatura_dias.csv", index=False)
    for rec, df in recortes.items():
        x = df[df["data"] <= FIM_CLIMA].merge(dias[["data", "faixa_temp"]], on="data", how="inner")
        f = x.dropna(subset=["faixa_temp"]).groupby(DIMS + ["faixa_temp"]).size().reset_index(name="casos")
        f.insert(0, "recorte", rec)
        faixas.append(f)

        cont = df[df["data"] <= FIM_CLIMA].groupby("data").size()
        d = dias.assign(casos=dias["data"].map(cont).fillna(0))
        d["mes"] = d["data"].dt.month
        m = d.groupby(["ano", "mes"]).agg(
            casos=("casos", "sum"), temp_media=("temp", "mean"), umid_media=("umid", "mean"),
            chuva_mm=("chuva", lambda s: s.sum(min_count=1)), dias=("data", "size"),
            dias_chuva_valida=("chuva", "count")).reset_index()
        m.insert(0, "recorte", rec)
        mensal.append(m)

        for var, nome in [("temp", "Temperatura média"), ("chuva", "Precipitação"), ("umid", "Umidade relativa")]:
            v = d.dropna(subset=[var])
            rho, p = stats.spearmanr(v[var], v["casos"])
            correl.append([rec, nome, len(v), round(rho, 3), p])

    pd.concat(mensal).round(2).to_csv(saida / "clima_mensal.csv", index=False)
    pd.concat(faixas).to_csv(saida / "faixa_temperatura.csv", index=False)
    pd.DataFrame(correl, columns=["recorte", "variavel", "dias", "rho", "p"]) \
        .to_csv(saida / "correlacoes.csv", index=False)

    meta = {
        "versao_base": VERSAO_BASE,
        "gerado_em": date.today().isoformat(),
        "fim_clima": FIM_CLIMA.date().isoformat(),
        "dias_sem_chuva_medida": int(dias["chuva"].isna().sum()),
        "recortes": {
            rec: {"casos": int(len(df)), "inicio": df["data"].min().date().isoformat(),
                  "fim": df["data"].max().date().isoformat()}
            for rec, df in recortes.items()
        },
        "municipios_regiao": MUNICIPIOS,
        "incidencia_conjunto": conj,
    }
    (saida / "metadados.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({**meta["recortes"], "conjunto": conj}, ensure_ascii=False))
    print(tx[["municipio", "taxa", "taxa_0_9"]].to_string(index=False))
    print(pd.DataFrame(correl, columns=["recorte", "variavel", "dias", "rho", "p"]).to_string(index=False))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], Path(__file__).parent / "dados")
