"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

function formatTime(locale: string) {
  return new Intl.DateTimeFormat(locale === "pt-br" ? "pt-BR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: siteConfig.timezone,
  }).format(new Date());
}

export function useLocalTime(locale: string) {
  const [value, setValue] = useState("--:--");

  useEffect(() => {
    const update = () => setValue(formatTime(locale));
    const timeout = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 30000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [locale]);

  return value;
}
