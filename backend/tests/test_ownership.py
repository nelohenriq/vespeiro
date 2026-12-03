from src.config.ownership import load_ownership, get_owner, get_group_outlets


def _nif_check_digit_ok(nif: str) -> bool:
    if len(nif) != 9 or not nif.isdigit():
        return False
    rest = sum(int(d) * w for d, w in zip(nif, range(9, 1, -1))) % 11
    return int(nif[8]) == (0 if rest < 2 else 11 - rest)


def test_companies_are_sourced_and_nifs_valid():
    companies = load_ownership().companies
    nifs = [c.nif for c in companies if c.nif]
    assert len(nifs) == len(set(nifs))
    assert all(_nif_check_digit_ok(n) for n in nifs)
    # Media owners link to the ERC. Ad-sales and event companies have no ERC record.
    not_erc = {c.id for c in companies if not c.source.startswith("https://portaltransparencia.erc.pt/")}
    assert not_erc == {"intervoz", "genius_meios", "mc_entertainment", "plural_entertainment", "emav", "pcj", "gmts"}
    # Madeira's Diário de Notícias is a different company from the Lisbon one.
    assert "511000235" not in nifs


def test_load_ownership():
    config = load_ownership()
    assert len(config.outlets) > 0
    assert any(o.type == "newspaper" for o in config.outlets)


def test_get_owner_found():
    outlet = get_owner("publico")
    assert outlet is not None
    assert outlet.owner == "SONAECOM, SGPS, SA"
    assert outlet.owner_group == "Grupo Sonae"


def test_get_owner_not_found():
    assert get_owner("nonexistent") is None


def test_lusa_ownership():
    outlet = get_owner("lusa")
    assert outlet is not None
    assert "Estado" in outlet.owner


def test_impresa_group_concentration():
    """Verify that SIC and Expresso share the same owner group."""
    sic = get_owner("sic_noticias")
    expresso = get_owner("expresso")
    assert sic is not None and expresso is not None
    assert sic.owner_group == expresso.owner_group == "Grupo Impresa"


def test_get_group_outlets():
    assert {o.id for o in get_group_outlets("Global Media Group")} == {"dn"}
    assert {o.id for o in get_group_outlets("Notícias Ilimitadas")} == {"jn", "tsf"}


def test_all_outlets_have_ids():
    config = load_ownership()
    for outlet in config.outlets:
        assert outlet.id, f"Missing id for {outlet.name}"
        assert outlet.owner, f"Missing owner for {outlet.name}"
        assert outlet.type.value, f"Missing type for {outlet.name}"
