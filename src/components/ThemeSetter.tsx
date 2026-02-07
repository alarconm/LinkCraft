"use client";

import { useEffect } from "react";

export default function ThemeSetter({ theme }: { theme: "alliance" | "horde" }) {
  useEffect(() => {
    if (theme === "horde") {
      document.documentElement.dataset.theme = "horde";
    } else {
      delete document.documentElement.dataset.theme;
    }
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  return null;
}
