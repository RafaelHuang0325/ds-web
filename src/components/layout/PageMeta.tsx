"use client";

import { useEffect } from "react";
import { useLocale } from "@/context/LocaleProvider";

interface PageMetaProps {
  title: string;
  description?: string;
}

export function PageMeta({ title, description }: PageMetaProps) {
  const { locale } = useLocale();

  useEffect(() => {
    document.title = title;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [title, description, locale]);

  return null;
}
