"use client";

import React, { createContext, useContext } from "react";
import type { BrandOverrides } from "@/lib/brand";

const BrandContext = createContext<BrandOverrides>({
  logoPath: null,
  iconPath: null,
});

export function BrandProvider({
  overrides,
  children,
}: {
  overrides: BrandOverrides;
  children: React.ReactNode;
}) {
  return (
    <BrandContext.Provider value={overrides}>{children}</BrandContext.Provider>
  );
}

export function useBrandOverrides() {
  return useContext(BrandContext);
}
