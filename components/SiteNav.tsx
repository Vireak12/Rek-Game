"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function SiteNav() {
  const { lang, toggleLang, t } = useLanguage();

  const links = [
    { href: "/", label: t("navHome") },
    { href: "/play/ai", label: t("navPlay") },
    { href: "/rules", label: t("navRules") },
    { href: "/settings", label: t("navSettings") },
    { href: "/stats", label: t("navStats") },
  ];

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Rek Khmer home">
        <span className="brand-mark">រ</span>
        <span>{t("brandName")} <small>{t("brandSub")}</small></span>
      </Link>
      <div className="nav-group">
        <nav aria-label="Main navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
        </nav>
        <button
          type="button"
          className="lang-toggle-btn"
          onClick={toggleLang}
          aria-label={lang === "km" ? "Switch to English" : "ប្តូរទៅភាសាខ្មែរ"}
          title={lang === "km" ? "Switch to English" : "ប្តូរទៅភាសាខ្មែរ"}
        >
          <span className="lang-icon" aria-hidden="true">🌐</span>
          <span className={`lang-label ${lang === "km" ? "active" : ""}`}>ខ្មែរ</span>
          <span className="lang-sep">|</span>
          <span className={`lang-label ${lang === "en" ? "active" : ""}`}>EN</span>
        </button>
      </div>
    </header>
  );
}
