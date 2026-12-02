"""Unvalidated metrics must never reach stats.json."""

import shutil
from pathlib import Path

from src.alerts.telegram import TelegramBot
from src.db.models import Article, Source
from src.db.session import Base, create_engine_and_session
from src.stats.generator import StatsGenerator
from src.stats.models import (
    CorrelationMetrics,
    DivergenceMetrics,
    InfluenceMapMetrics,
    LusaDependencyMetrics,
    ParliamentGapMetrics,
    PersonnelNetworkMetrics,
    SilenceMetrics,
)


async def test_collect_publishes_counts_but_no_unvalidated_metrics(tmp_path):
    report = Path(__file__).parent / "fixtures" / "divergence_report.json"
    shutil.copy(report, tmp_path / "report.json")
    engine, session_factory = create_engine_and_session("sqlite+aiosqlite:///:memory:")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    async with session_factory() as session:
        session.add(Source(id="publico", name="Público", category="mainstream", language="pt"))
        session.add(Article(source_id="publico", url="https://example.test/1", title="Título"))
        await session.commit()
        stats = await StatsGenerator(db_session=session, reports_dir=tmp_path).collect()
    await engine.dispose()

    assert "withdrawn" in stats.notice
    assert stats.sources.articles_total == 1
    assert sum(stats.timelines.articles_daily_7d) == 1
    assert stats.system.last_scrape is not None
    assert stats.system.uptime_pct is None

    assert stats.lusa_dependency == LusaDependencyMetrics()
    assert stats.divergence == DivergenceMetrics()
    assert stats.silence == SilenceMetrics()
    assert stats.personnel == PersonnelNetworkMetrics()
    assert stats.parliament_gap == ParliamentGapMetrics()
    assert stats.ad_correlation == CorrelationMetrics()
    assert stats.influence == InfluenceMapMetrics()
    assert stats.timelines.lusa_dependency_7d == []
    assert stats.timelines.divergence_avg_7d == []
    assert stats.timelines.silence_daily_7d == []

    briefing = "\n".join(TelegramBot("t", "c")._build_daily_report(stats))
    for claim in ("Dependência", "Divergência", "Silêncio", "saudáveis"):
        assert claim not in briefing
