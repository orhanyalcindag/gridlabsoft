import fs from "fs";
import path from "path";

export interface BrandOverrides {
  logoPath: string | null;
  iconPath: string | null;
}

/**
 * Checks whether /public/logo.png or /public/icon.png exists so the UI
 * can seamlessly swap the default SVG emblem/logo without 404 requests.
 */
export function getBrandOverrides(): BrandOverrides {
  const publicDir = path.join(process.cwd(), "public");
  const logoExists = fs.existsSync(path.join(publicDir, "logo.png"));
  const iconExists = fs.existsSync(path.join(publicDir, "icon.png"));
  return {
    logoPath: logoExists ? "/logo.png" : null,
    iconPath: iconExists ? "/icon.png" : null,
  };
}
