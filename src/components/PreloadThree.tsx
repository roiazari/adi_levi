"use client";

import { useEffect } from "react";

/** Preloads the Three.js / 3D chunk on page load so the Canvas can initialize as soon as the 3D section is in the tree. */
export function PreloadThree() {
  useEffect(() => {
    import("@/components/ThreeScene");
  }, []);
  return null;
}
