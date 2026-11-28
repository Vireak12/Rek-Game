"use client";

import { RekMiniBoard } from "@/components/RekBoard";
import { createCaptureExample } from "@/lib/game";
import { useLanguage } from "@/context/LanguageContext";

export default function RulesPage() {
  const { t } = useLanguage();

  return (
    <div className="page-wrap rules-page">
      <div className="rules-intro">
        <p className="eyebrow">{t("rulesEyebrow")}</p>
        <h1 className="page-title">{t("rulesTitle")}</h1>
        <p className="page-subtitle">{t("rulesSub")}</p>
      </div>
      <div className="rule-grid">
        <section className="card rule-card">
          <div className="rule-icon">↕ ↔</div>
          <h2>{t("rule1Title")}</h2>
          <p>{t("rule1Text1")}</p>
          <p>{t("rule1Text2")}</p>
        </section>
        <section className="card rule-card">
          <div className="rule-icon">⟷</div>
          <h2>{t("rule2Title")}</h2>
          <p>{t("rule2Text")}</p>
          <div className="rule-example">
            <RekMiniBoard board={createCaptureExample("custodian")} />
            <p>{t("rule2Example")}</p>
          </div>
        </section>
        <section className="card rule-card">
          <div className="rule-icon">⊣</div>
          <h2>{t("rule3Title")}</h2>
          <p>{t("rule3Text")}</p>
          <div className="rule-example">
            <RekMiniBoard board={createCaptureExample("no-capture")} />
            <p>{t("rule3Example")}</p>
          </div>
        </section>
        <section className="card rule-card">
          <div className="rule-icon">▦</div>
          <h2>{t("rule4Title")}</h2>
          <p>{t("rule4Text1")}</p>
          <p>{t("rule4Text2")}</p>
        </section>
      </div>
      <section className="card history-panel">
        <p className="eyebrow">{t("rulesHistoryEyebrow")}</p>
        <h2>{t("rulesHistoryTitle")}</h2>
        <p>{t("rulesHistoryText")}</p>
      </section>
    </div>
  );
}
