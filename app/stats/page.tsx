"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type Stats = { wins: number; losses: number; captured: number };
const emptyStats: Stats = { wins: 0, losses: 0, captured: 0 };

export default function StatsPage() {
  const { t } = useLanguage();
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const games = stats.wins + stats.losses;
  const winRate = games ? Math.round((stats.wins / games) * 100) : 0;

  useEffect(() => {
    const stored = localStorage.getItem("rek-stats");
    if (stored) {
      try {
        const parsed: unknown = JSON.parse(stored);
        if (typeof parsed === "object" && parsed !== null && "wins" in parsed && "losses" in parsed && "captured" in parsed) {
          const record = parsed as Record<string, unknown>;
          if (["wins", "losses", "captured"].every((key) => Number.isInteger(record[key]) && Number(record[key]) >= 0)) {
            setStats({ wins: Number(record.wins), losses: Number(record.losses), captured: Number(record.captured) });
          } else {
            setError(t("statsCorruptError"));
          }
        } else {
          setError(t("statsCorruptError"));
        }
      } catch {
        setError(t("statsReadError"));
      }
    }
    setLoaded(true);
  }, [t]);

  function resetStats() {
    localStorage.removeItem("rek-stats");
    setStats(emptyStats);
    setError("");
  }

  return (
    <div className="page-wrap">
      <p className="eyebrow">{t("statsEyebrow")}</p>
      <h1 className="page-title">{t("statsTitle")}</h1>
      <p className="page-subtitle">{t("statsSub")}</p>
      <div className="stats-grid">
        <StatCard label={t("statWins")} value={loaded ? stats.wins : 0} />
        <StatCard label={t("statLosses")} value={loaded ? stats.losses : 0} />
        <StatCard label={t("statWinRate")} value={`${loaded ? winRate : 0}%`} />
        <StatCard label={t("statCaptured")} value={loaded ? stats.captured : 0} />
      </div>
      <div className="stats-bottom">
        <p>
          {t("statsTotalGames")} <strong>{loaded ? games : 0}</strong> · {t("statsNote")}
        </p>
        <button type="button" className="button button-outline" onClick={resetStats}>
          {t("resetStatsBtn")}
        </button>
      </div>
      {error && <div className="status-note error" role="alert">{error}</div>}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return <div className="card stat-card"><span>{label}</span><strong>{value}</strong></div>;
}
