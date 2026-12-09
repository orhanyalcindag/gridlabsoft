import React from "react";
import { getActiveTheme, SITE_THEMES } from "@/lib/theme";
import { ThemesManager } from "@/components/admin/ThemesManager";

export const dynamic = "force-dynamic";

export default async function AdminThemesPage() {
  const activeTheme = await getActiveTheme();

  return (
    <ThemesManager initialActiveTheme={activeTheme} themes={SITE_THEMES} />
  );
}
