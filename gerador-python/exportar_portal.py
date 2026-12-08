"""
Exporta as tabelas agregadas de dados/ para o portal (src/data/painel.json),
para o painel "Dados de Cotia" funcionar dentro do HTML, sem Python nem servidor.

Uso (depois de preparar_dados.py):  python exportar_portal.py
"""
import json
from pathlib import Path

import pandas as pd

AQUI = Path(__file__).parent
DADOS = AQUI / "dados"
# No repositório o gerador fica dentro do projeto do site; na pasta do trabalho, ao lado dele.
if (AQUI.parent / "src" / "data").is_dir():
    SAIDA = AQUI.parent / "src" / "data" / "painel.json"
else:
    SAIDA = AQUI.parent / "3-Site-HTML" / "codigo-fonte" / "src" / "data" / "painel.json"

ind = pd.read_csv(DADOS / "indicadores.csv")
listas = {c: sorted(ind[c].astype(str).unique()) for c in ["recorte", "sexo", "grupo_idade", "indicador", "categoria"]}
idx = {c: {v: i for i, v in enumerate(l)} for c, l in listas.items()}
linhas = [[idx["recorte"][r.recorte], int(r.ano), idx["sexo"][r.sexo], idx["grupo_idade"][r.grupo_idade],
           idx["indicador"][r.indicador], idx["categoria"][str(r.categoria)], int(r.ordem), int(r.casos)]
          for r in ind.itertuples()]

ft = pd.read_csv(DADOS / "faixa_temperatura.csv")
faixas = sorted(ft["faixa_temp"].unique())
fi = {v: i for i, v in enumerate(faixas)}
ft_l = [[idx["recorte"][r.recorte], int(r.ano), idx["sexo"][r.sexo], idx["grupo_idade"][r.grupo_idade],
         fi[r.faixa_temp], int(r.casos)] for r in ft.itertuples()]
fd = pd.read_csv(DADOS / "faixa_temperatura_dias.csv")
fd_l = [[int(r.ano), fi[r.faixa_temp], int(r.dias)] for r in fd.itertuples()]

cm = pd.read_csv(DADOS / "clima_mensal.csv")
cm_l = [[idx["recorte"][r.recorte], int(r.ano), int(r.mes), None if pd.isna(r.temp_media) else round(r.temp_media, 2)]
        for r in cm.itertuples() if r.recorte == "regiao"]  # o clima é o mesmo nos dois recortes

out = {
    "listas": listas,
    "linhas": linhas,
    "faixas_temp": faixas,
    "faixa_casos": ft_l,
    "faixa_dias": fd_l,
    "clima": cm_l,
    "correlacoes": pd.read_csv(DADOS / "correlacoes.csv").round({"rho": 3}).to_dict("records"),
    "taxas": pd.read_csv(DADOS / "incidencia.csv").to_dict("records"),
    "meta": json.loads((DADOS / "metadados.json").read_text(encoding="utf-8")),
}
SAIDA.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("Gerado:", SAIDA, f"{SAIDA.stat().st_size / 1024:.0f} KB", len(linhas), "linhas")
