"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { t } = useLanguage();
  const [comingSoonModal, setComingSoonModal] = useState<string | null>(null);

  const playModes = [
    {
      title: t("modeOnline"),
      subtitle: t("modeOnlineSub"),
      description: t("modeOnlineDesc"),
      href: "/play/online",
      icon: "⌁",
      comingSoon: true,
    },
    {
      title: t("modeAi"),
      subtitle: t("modeAiSub"),
      description: t("modeAiDesc"),
      href: "/play/ai?selectLevel=1",
      icon: "✧",
      comingSoon: false,
    },
    {
      title: t("modeFriend"),
      subtitle: t("modeFriendSub"),
      description: t("modeFriendDesc"),
      href: "/play/friend",
      icon: "♟",
      comingSoon: false,
    },
  ];

  const cards = [
    {
      title: t("cardRulesTitle"),
      subtitle: t("cardRulesSub"),
      icon: "✦",
      text: t("cardRulesDesc"),
      href: "/rules",
    },
    {
      title: t("cardSettingsTitle"),
      subtitle: t("cardSettingsSub"),
      icon: "⚙",
      text: t("cardSettingsDesc"),
      href: "/settings",
    },
    {
      title: t("cardStatsTitle"),
      subtitle: t("cardStatsSub"),
      icon: "▥",
      text: t("cardStatsDesc"),
      href: "/stats",
    },
  ];

  return (
    <div className="page-wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t("heroEyebrow")}</p>
          <h1>{t("heroTitle1")} <span>{t("heroTitle2")}</span></h1>
          <p>{t("heroDesc")}</p>
          <div className="hero-actions">
            <Link href="/play/ai" className="button button-primary">
              {t("startPlaying")} <span aria-hidden="true">　→</span>
            </Link>
            <Link href="/rules" className="button button-outline">
              {t("learnRules")}
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-label="Traditional board and pieces illustration">
          <div className="hero-art-grid">
            {Array.from({ length: 16 }, (_, index) => (
              <div className="hero-art-square" key={index}>
                {[0, 3, 5, 10, 12, 15].includes(index) && <span className={`art-piece ${index % 2 ? "blue" : ""}`} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="lobby-heading">
        <div>
          <p className="eyebrow">{t("lobbyEyebrow")}</p>
          <h2>{t("lobbyTitle")}</h2>
        </div>
        <span className="muted">{t("lobbySub")}</span>
      </div>
      <section className="arena-panel card" aria-labelledby="arena-title">
        <div className="arena-heading">
          <div className="arena-icon" aria-hidden="true">♟</div>
          <div>
            <h2 id="arena-title">{t("arenaTitle")}</h2>
            <p>{t("arenaSub")}</p>
          </div>
        </div>
        <div className="play-modes">
          {playModes.map((mode) => (
            <Link
              className={`play-mode-card${mode.comingSoon ? " coming-soon" : ""}`}
              href={mode.href}
              key={mode.href}
              onClick={(e) => {
                if (mode.comingSoon) {
                  e.preventDefault();
                  setComingSoonModal(mode.title);
                }
              }}
            >
              <div className="play-mode-top">
                <span className="play-mode-icon" aria-hidden="true">{mode.icon}</span>
                {mode.comingSoon && (
                  <span className="coming-soon-badge">{t("comingSoonBadge")}</span>
                )}
              </div>
              <h3>{mode.title}</h3>
              <span className="play-mode-subtitle">{mode.subtitle}</span>
              <p>{mode.description}</p>
              <span className="play-mode-action">
                {mode.comingSoon ? (
                  <>
                    <span>{t("comingSoonBadge")}</span>
                    <span aria-hidden="true">⏳</span>
                  </>
                ) : (
                  <>
                    <span>{t("enterGame")}</span>
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="nav-cards" aria-label="More sections">
        {cards.map((card) => (
          <article className="nav-card" key={card.href}>
            <Link href={card.href}>
              <span className="card-icon" aria-hidden="true">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.subtitle} · {card.text}</p>
            </Link>
          </article>
        ))}
      </section>

      {comingSoonModal && (
        <div
          className="modal-backdrop"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="coming-soon-title"
          onClick={() => setComingSoonModal(null)}
        >
          <div className="game-over-modal card" onClick={(e) => e.stopPropagation()}>
            <span className="winner-crown" style={{ fontSize: "28px" }}>⏳</span>
            <p className="eyebrow">{comingSoonModal}</p>
            <h2 id="coming-soon-title">{t("comingSoonTitle")}</h2>
            <p className="muted" style={{ lineHeight: 1.8, marginBottom: "22px" }}>
              {t("comingSoonDesc")}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
              <Link
                href="/play/ai"
                className="button button-primary"
                onClick={() => setComingSoonModal(null)}
              >
                {t("playAiBtn")} <span aria-hidden="true">→</span>
              </Link>
              <button
                type="button"
                className="button button-outline"
                onClick={() => setComingSoonModal(null)}
              >
                {t("closeBtn")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
