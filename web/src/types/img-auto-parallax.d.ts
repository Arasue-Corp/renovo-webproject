import type * as React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "img-auto-parallax": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          alt?: string;
          crossorigin?: "" | "anonymous" | "use-credentials";
          loading?: "eager" | "lazy";
          decoding?: "sync" | "async" | "auto";
          disabled?: boolean | "";
          renderer?: "auto" | "webgpu" | "webgl" | "static";
          "src-depth"?: string;
          model?: string;
          strength?: number | string;
          "focus-depth"?: number | string;
          smoothing?: number | string;
          resolution?: number | string;
          trigger?: string;
          "trigger-target"?: string;
          "trigger-hover-target"?: string;
          "trigger-scroll-target"?: string;
          multiplier?: number | string;
          idle?: "none" | "sway";
          view?: "image" | "depth";
          "focus-blur"?: number | string;
          "focus-blur-on"?: "always" | "hover";
          layer?: "image" | "foreground" | "flat" | "background";
          cutoff?: number | string;
          "cache-model"?: "cache-api" | "indexeddb" | "none";
          "cache-depth-map"?: "session" | "indexeddb" | "none";
        },
        HTMLElement
      >;
    }
  }
}
