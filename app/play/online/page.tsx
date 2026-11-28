"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function PlayOnlinePage() {
  const { t } = useLanguage();

  return (
    <div className="page-wrap" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "65vh" }}>
      <div className="card" style={{ maxWidth: "460px", width: "100%", padding: "36px 28px", textAlign: "center" }}>
        <span className="winner-crown" style={{ fontSize: "32px", margin: "0 auto 16px" }}>⏳</span>
        <p className="eyebrow">{t("modeOnline")}</p>
        <h1 style={{ fontSize: "28px", margin: "0 0 10px" }}>{t("comingSoonTitle")}</h1>
        <p className="muted" style={{ lineHeight: 1.8, marginBottom: "24px" }}>
          {t("comingSoonDesc")}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
          <Link href="/play/ai" className="button button-primary">
            {t("playAiBtn")} <span aria-hidden="true">→</span>
          </Link>
          <Link href="/" className="button button-outline">
            {t("backHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
