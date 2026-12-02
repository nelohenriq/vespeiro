#!/usr/bin/env python3
"""Import public contracts won by the media companies in ownership.yaml.

Reads the yearly files IMPIC publishes from Portal BASE (contratosYYYY.zip):
https://dados.gov.pt/pt/datasets/contratos-publicos-portal-base-impic-contratos-de-2012-a-2026/

Only direct contracts appear: money that reaches a media company through an
advertising agency is recorded under the agency. Values are as declared.

Usage (from backend/):
    python run_contracts.py                         # data/base -> data/contracts.csv
    python run_contracts.py <zip folder> <out.csv>
"""
import csv
import json
import sys
import zipfile
from collections.abc import Iterator
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from src.config.ownership import load_ownership  # noqa: E402

FIELDS = [
    "id", "year", "published", "signed", "company", "seller_nif", "seller_name", "sellers",
    "buyer_nif", "buyer_name", "value_eur", "procedure", "cpv", "cpv_name", "object", "source",
]


def read_contracts(path: Path) -> Iterator[dict]:
    """Yield contracts one by one; a year expands to ~700 MB of JSON."""
    with zipfile.ZipFile(path) as z:
        text = z.read(z.namelist()[0]).decode("utf-8-sig")
    decoder = json.JSONDecoder()
    pos = text.index("[") + 1
    while True:
        while text[pos] in " \r\n\t,":
            pos += 1
        if text[pos] == "]":
            return
        row, pos = decoder.raw_decode(text, pos)
        yield row


def _cell(value: object) -> str:
    """One-line text that a spreadsheet will not run as a formula."""
    text = " ".join(str(value or "").split())
    return "'" + text if text[:1] in ("=", "+", "-", "@") else text


def to_row(contract: dict, companies: dict[str, str]) -> dict | None:
    """Return the CSV row if a listed company is a seller, else None."""
    sellers = contract.get("adjudicatarios") or []
    listed = [s for s in sellers if (s.get("nifEntContrato") or "").strip() in companies]
    if not listed:
        return None
    seller = listed[0]
    nif = seller["nifEntContrato"].strip()
    buyers = contract.get("adjudicante") or []
    cpv = (contract.get("CPV") or [{}])[0]
    return {
        "id": contract["idcontrato"],
        "year": contract["Ano"],  # signing year, which is also how the files are split
        "published": contract["dataPublicacao"],
        "signed": contract["dataCelebracaoContrato"],
        "company": companies[nif],
        "seller_nif": nif,
        "seller_name": _cell(seller["descEntContrato"]),
        "sellers": len(sellers),
        "buyer_nif": "; ".join((b.get("nifEntContrato") or "").strip() for b in buyers),
        "buyer_name": _cell("; ".join(b.get("descEntContrato") or "" for b in buyers)),
        "value_eur": f"{contract['precoContratual']:.2f}",
        "procedure": contract["tipoprocedimento"],
        "cpv": cpv.get("cpvID", ""),
        "cpv_name": _cell(cpv.get("cpvdescricao")),
        "object": _cell(contract["objectoContrato"]),
        "source": f"https://www.base.gov.pt/Base4/pt/detalhe/?type=contratos&id={contract['idcontrato']}",
    }


def main(argv: list[str]) -> int:
    folder = Path(argv[0] if argv else "data/base")
    out = Path(argv[1] if len(argv) > 1 else "data/contracts.csv")
    files = sorted(folder.glob("contratos*.zip"))
    if not files:
        print(f"No contratos*.zip files in {folder}")
        return 1

    companies = {c.nif: c.id for c in load_ownership().companies if c.nif}
    rows: dict[str, dict] = {}
    for path in files:
        before = len(rows)
        for contract in read_contracts(path):
            if row := to_row(contract, companies):
                rows[row["id"]] = row
        print(f"{path.name}: {len(rows) - before} contracts")

    with open(out, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, FIELDS)
        writer.writeheader()
        writer.writerows(sorted(rows.values(), key=lambda r: (r["published"], r["id"])))
    print(f"{len(rows)} contracts written to {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
