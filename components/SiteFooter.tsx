"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <span>{t("brandName")}</span>
      <span>{t("footerTradition")}</span>
    </footer>
  );
}
