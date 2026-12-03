"use client";

import { useEffect } from "react";

let initialized = false;

export function ParallaxProvider() {
  useEffect(() => {
    if (initialized || typeof window === "undefined") return;
    initialized = true;

    Promise.all([
      import("img-auto-parallax/define"),
      import("img-auto-parallax"),
    ])
      .then(([, lib]) => {
        lib.configure({
          model: "depth-anything",
          cacheModel: "cache-api",
          cacheDepthMap: "indexeddb",
        });
      })
      .catch(() => {
        initialized = false;
      });
  }, []);

  return null;
}
