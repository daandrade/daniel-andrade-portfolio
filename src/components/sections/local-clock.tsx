"use client";

import { useLocale } from "next-intl";
import { useLocalTime } from "@/hooks/use-local-time";

export function LocalClock({ label }: { label: string }) {
  const locale = useLocale();
  const time = useLocalTime(locale);
  return (
    <span>
      {label} {time}
    </span>
  );
}
