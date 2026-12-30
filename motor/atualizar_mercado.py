# -*- coding: utf-8 -*-
"""
Atualiza dados/mercado.js com o catálogo oficial do Warframe Market (API v2).

Recriado para substituir o motor/mercado.py antigo, que sumiu junto com a
pasta D:\\BuildsWarframes. Usa só a biblioteca padrão do Python 3.

Uso:
    python motor/atualizar_mercado.py            # grava dados/mercado.js
    python motor/atualizar_mercado.py --simular  # só mostra o resumo

Mantém os nomes em português que já estão no arquivo (campo 4 de cada linha),
pelo slug. Itens novos entram com o nome em inglês no campo 4 vazio.
"""
import datetime
import json
import os
import re
import sys
import urllib.request

API = "https://api.warframe.market/v2/items"
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQ = os.path.join(RAIZ, "dados", "mercado.js")


def tipo_de(tags):
    t = set(tags)
    if "relic" in t:
        return "rel"
    if "arcane_enhancement" in t:
        return "arc"
    if "set" in t:
        return "set"
    if "mod" in t:
        return "mod"
    if "component" in t or "blueprint" in t:
        return "pec"
    if t & {"primary", "secondary", "melee", "archwing"}:
        return "arm"
    return "out"


def ler_atual():
    """Lê o dados/mercado.js atual.
    Devolve (mapa slug->nome PT, mapa slug->tipo, lista de rivens).
    Os rivens não vêm da API de itens; são mantidos como estão no arquivo."""
    if not os.path.exists(ARQ):
        return {}, {}, []
    txt = open(ARQ, encoding="utf-8").read()
    corpo = txt[txt.index("{"):].rstrip().rstrip(";")
    dados = json.loads(corpo)
    pt, tipos = {}, {}
    for linha in dados.get("itens", []):
        nome_en, slug, tipo, nome_pt = linha[0], linha[1], linha[2], linha[3]
        if nome_pt:
            pt[slug] = nome_pt
        tipos[slug] = tipo
    return pt, tipos, dados.get("rivens", [])


def baixar():
    req = urllib.request.Request(API, headers={"Accept": "application/json", "Language": "en"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.loads(r.read().decode("utf-8"))["data"]


def main():
    simular = "--simular" in sys.argv
    pt, tipos_antigos, rivens = ler_atual()
    itens = baixar()

    linhas, iguais, comparados = [], 0, 0
    for it in itens:
        slug = it["slug"]
        nome_en = it["i18n"]["en"]["name"]
        tipo = tipo_de(it.get("tags", []))
        if slug in tipos_antigos:
            comparados += 1
            iguais += tipos_antigos[slug] == tipo
        linhas.append([nome_en, slug, tipo, pt.get(slug, "")])

    linhas.sort(key=lambda r: r[0].lower())
    agora = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
    saida = 'window.MERCADO=' + json.dumps({"gerado": agora, "itens": linhas, "rivens": rivens}, ensure_ascii=False) + ';\n'

    print(f"itens na API: {len(itens)}")
    print(f"nomes PT mantidos: {sum(1 for r in linhas if r[3])}")
    if comparados:
        print(f"tipo igual ao arquivo antigo: {iguais}/{comparados} ({100*iguais//comparados}%)")
    if simular:
        print("--simular: nada gravado.")
        return
    os.makedirs(os.path.dirname(ARQ), exist_ok=True)
    with open(ARQ, "w", encoding="utf-8", newline="\n") as f:
        f.write(saida)
    print(f"gravado: {ARQ}")


if __name__ == "__main__":
    main()
