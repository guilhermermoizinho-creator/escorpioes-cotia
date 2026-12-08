# Gerador de dados (Python)

Scripts que transformam as planilhas tratadas do SINAN e do INMET nas tabelas **agregadas** que
alimentam a página **Dados de Cotia** do portal.

> Os dados **não** estão neste repositório: nem as planilhas de origem (nível do registro), nem as
> tabelas geradas na pasta `dados/`. Só o código.

## Fluxo

```
casos_tratados.csv + clima.csv
        │
        ▼  preparar_dados.py   → calcula indicadores, taxas por 100 mil e correlações com o clima
  dados/ (tabelas agregadas)
        │
        ├─▶ exportar_portal.py → gera ../src/data/painel.json (lido pelo site em React)
        │
        └─▶ app.py             → versão do painel em Streamlit (protótipo / apoio)
```

## Como rodar

```bash
pip install -r requirements.txt

python preparar_dados.py caminho/casos_tratados.csv caminho/clima.csv
python exportar_portal.py      # atualiza ../src/data/painel.json
streamlit run app.py           # opcional: painel em http://localhost:8501
```

## O que cada script faz

| Script | Função |
| --- | --- |
| `preparar_dados.py` | Lê as bases tratadas e gera em `dados/`: casos por recorte, ano, sexo, faixa etária e categoria; taxas médias por 100 mil habitantes (Censo 2022); clima mensal; casos por faixa de temperatura; correlação de Spearman clima × casos |
| `exportar_portal.py` | Compacta as tabelas de `dados/` no `painel.json` usado pelo site |
| `app.py` | Painel em Streamlit com os mesmos filtros e gráficos do site |

## Fontes

- **SINAN**: notificações de acidente por escorpião (Ministério da Saúde)
- **INMET**: estação automática A755 (Barueri/SP)
- **IBGE**: Censo Demográfico 2022 ([Cidades e Estados](https://www.ibge.gov.br/cidades-e-estados) · [SIDRA tabela 9514](https://sidra.ibge.gov.br/tabela/9514))

## Privacidade

- Só tabelas agregadas saem do `preparar_dados.py`.
- O site não mostra cruzamentos com menos de 20 casos.
