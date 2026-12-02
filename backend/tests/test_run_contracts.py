"""Tests for the Portal BASE contract import."""

import csv
import json
import zipfile

from run_contracts import main


def _row(cid, sellers, **extra):
    return {
        "idcontrato": cid,
        "Ano": 2025,
        "dataPublicacao": "2026-01-07",
        "dataCelebracaoContrato": "",
        "precoContratual": 1500.5,
        "tipoprocedimento": "Ajuste Direto Regime Geral",
        "objectoContrato": "Publicidade",
        "adjudicante": [{"nifEntContrato": "500051070", "descEntContrato": "Município de Lisboa"}],
        "adjudicatarios": sellers,
        "CPV": [{"cpvID": "79341000-6", "cpvdescricao": "Serviços de publicidade"}],
        **extra,
    }


def _seller(nif, name="x"):
    return {"nifEntContrato": nif, "descEntContrato": name}


def test_keeps_only_listed_sellers(tmp_path):
    rows = [
        _row("1", [_seller(" 502265094 ", "Público")]),
        _row("2", [_seller("999999990")]),
        _row("3", None),
        _row("4", [_seller("502265094"), _seller("999999990")], objectoContrato='=HYPERLINK("x")', CPV=None),
        _row("5", [_seller("999999990")], adjudicante=[_seller("502265094")]),
    ]
    with zipfile.ZipFile(tmp_path / "contratos2026.zip", "w") as z:
        z.writestr("Contratos2026.json", "\ufeff" + json.dumps(rows, ensure_ascii=False, indent=1))
    out = tmp_path / "contracts.csv"

    assert main([str(tmp_path), str(out)]) == 0

    with open(out, encoding="utf-8-sig", newline="") as f:
        got = {r["id"]: r for r in csv.DictReader(f)}
    assert set(got) == {"1", "4"}
    assert got["1"]["company"] == "publico_sa"
    assert got["1"]["year"] == "2025"
    assert got["1"]["value_eur"] == "1500.50"
    assert got["1"]["source"].endswith("type=contratos&id=1")
    assert got["1"]["sellers"] == "1" and got["4"]["sellers"] == "2"
    assert got["4"]["object"].startswith("'=")  # not a live spreadsheet formula


def test_fails_when_there_are_no_files(tmp_path):
    assert main([str(tmp_path), str(tmp_path / "o.csv")]) == 1
    assert not (tmp_path / "o.csv").exists()
