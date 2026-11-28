"use client";

import { useEffect, useState } from "react";
import PieceArtwork from "@/components/PieceArtwork";
import { useTheme, type BackgroundTheme, type BoardTheme } from "@/context/ThemeContext";
import { useLanguage, type Language } from "@/context/LanguageContext";
import type { Player } from "@/lib/game";

export default function SettingsPage() {
  const { boardTheme, backgroundTheme, setBoardTheme, setBackgroundTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [musicPreferenceLoaded, setMusicPreferenceLoaded] = useState(false);
  const [musicPreferenceError, setMusicPreferenceError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rek-music-enabled");
      if (saved === "true" || saved === "false") setMusicEnabled(saved === "true");
    } catch {
      setMusicPreferenceError(t("musicPreferenceReadError"));
    } finally {
      setMusicPreferenceLoaded(true);
    }
  }, [t]);

  const boardThemes: { id: BoardTheme; label: string; english: string }[] = [
    { id: "wood", label: t("themeWood"), english: t("themeWoodEn") },
    { id: "stone", label: t("themeStone"), english: t("themeStoneEn") },
    { id: "emerald", label: t("themeEmerald"), english: t("themeEmeraldEn") },
    { id: "royal", label: t("themeRoyal"), english: t("themeRoyalEn") },
  ];

  const backgroundThemes: { id: BackgroundTheme; label: string; english: string }[] = [
    { id: "cream", label: t("bgCream"), english: t("bgCreamEn") },
    { id: "temple", label: t("bgTemple"), english: t("bgTempleEn") },
    { id: "dark", label: t("bgDark"), english: t("bgDarkEn") },
  ];

  const languages: { id: Language; label: string; sub: string; flag: string }[] = [
    { id: "km", label: "ភាសាខ្មែរ", sub: "Khmer", flag: "🇰🇭" },
    { id: "en", label: "English", sub: "អង់គ្លេស", flag: "🇬🇧" },
  ];

  return (
    <div className="page-wrap">
      <p className="eyebrow">{t("settingsEyebrow")}</p>
      <h1 className="page-title">{t("settingsTitle")}</h1>
      <p className="page-subtitle">{t("settingsSub")}</p>
      <div className="settings-grid">
        <div className="settings-options">
          {/* Language Selection */}
          <section className="card settings-section">
            <h2>{t("settingsLangTitle")} <small className="muted">· {t("settingsLangSub")}</small></h2>
            <p>{t("settingsLangDesc")}</p>
            <div className="theme-options">
              {languages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`theme-option${lang === item.id ? " active" : ""}`}
                  aria-pressed={lang === item.id}
                  onClick={() => setLang(item.id)}
                >
                  <span className="lang-flag" style={{ fontSize: "24px", lineHeight: "1.4" }}>{item.flag}</span>
                  <b>{item.label}</b>
                  <small>{item.sub}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="card settings-section">
            <h2>{t("musicSettingsTitle")}</h2>
            <p>{t("musicSettingsDesc")}</p>
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={musicEnabled}
                disabled={!musicPreferenceLoaded}
                onChange={(event) => {
                  const enabled = event.target.checked;
                  try {
                    localStorage.setItem("rek-music-enabled", String(enabled));
                    window.dispatchEvent(new Event("rek-music-preference-change"));
                    setMusicEnabled(enabled);
                    setMusicPreferenceError("");
                  } catch {
                    setMusicPreferenceError(t("musicPreferenceSaveError"));
                  }
                }}
              />
              <span>{t("musicSettingsLabel")} <small>{t("musicSettingsHelp")}</small></span>
            </label>
            {musicPreferenceError && <p className="status-note error" role="alert">{musicPreferenceError}</p>}
          </section>

          {/* Board Themes */}
          <section className="card settings-section">
            <h2>{t("settingsBoardThemeTitle")} <small className="muted">· {t("settingsBoardThemeSub")}</small></h2>
            <p>{t("settingsBoardThemeDesc")}</p>
            <div className="theme-options">
              {boardThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-option${boardTheme === theme.id ? " active" : ""}`}
                  aria-pressed={boardTheme === theme.id}
                  onClick={() => setBoardTheme(theme.id)}
                >
                  <span className={`swatch ${theme.id}`} />
                  <b>{theme.label}</b>
                  <small>{theme.english}</small>
                </button>
              ))}
            </div>
          </section>

          {/* Background Themes */}
          <section className="card settings-section">
            <h2>{t("settingsBgThemeTitle")} <small className="muted">· {t("settingsBgThemeSub")}</small></h2>
            <p>{t("settingsBgThemeDesc")}</p>
            <div className="theme-options">
              {backgroundThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-option${backgroundTheme === theme.id ? " active" : ""}`}
                  aria-pressed={backgroundTheme === theme.id}
                  onClick={() => setBackgroundTheme(theme.id)}
                >
                  <span className={`swatch ${theme.id}`} />
                  <b>{theme.label}</b>
                  <small>{theme.english}</small>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="card settings-preview">
          <h2>{t("previewTitle")}</h2>
          <p>{t("previewSub")}</p>
          <PreviewBoard boardTheme={boardTheme} />
          <p className="preview-note">{t("previewNote")}</p>
        </aside>
      </div>
    </div>
  );
}

function PreviewBoard({ boardTheme }: { boardTheme: BoardTheme }) {
  const ornate = boardTheme === "wood" || boardTheme === "stone";
  return (
    <div className={`preview-board${boardTheme === "wood" ? " wood-preview" : boardTheme === "stone" ? " stone-preview" : ""}`}>
      <div className={`preview-grid${ornate ? " ornate-preview-grid" : ""}`}>
        {Array.from({ length: 64 }, (_, index) => {
          const row = Math.floor(index / 8);
          const col = index % 8;
          const piece: { owner: Player; king: boolean } | null = row === 0 && col < 7
            ? { owner: "blue", king: false }
            : row === 1 && col === 7
              ? { owner: "blue", king: true }
              : row === 2
                ? { owner: "blue", king: false }
                : row === 5
                  ? { owner: "red", king: false }
                  : row === 6 && col === 0
                    ? { owner: "red", king: true }
                    : row === 7 && col > 0
                      ? { owner: "red", king: false }
                      : null;
          return (
            <div className={`preview-square ${(row + col) % 2 ? "shade" : ""}`} key={index}>
                        {piece && <span className={`piece ${piece.owner}${piece.king ? " king" : ""}`}><PieceArtwork owner={piece.owner} kind={piece.king ? "king" : "soldier"} /></span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
