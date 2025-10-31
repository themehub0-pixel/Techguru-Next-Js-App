"use client";

import { useEffect } from "react";
import "animate.css/animate.min.css";

/**
 * Robust WOW initializer for Next.js (Turbopack/SSR-friendly).
 * - Tries several dynamic import paths and export shapes
 * - Falls back to injecting CDN script if imports fail
 * - Use once per page/layout
 */
export default function WowInit(): null {
  useEffect(() => {
    let mounted = true;
    let instance: any = null;

    (async () => {
      if (!mounted) return;

      // Helper to instantiate and init the WOW constructor
      const initCtor = (Ctor: any) => {
        try {
          if (!Ctor) return null;
          const RealCtor = typeof Ctor === "function" ? Ctor : Ctor.WOW || Ctor.default || Ctor;
          if (typeof RealCtor !== "function") return null;
          const wow = new RealCtor({
            boxClass: "wow",
            animateClass: "animate__animated",
            offset: 100,
            mobile: true,
            live: true,
          });
          wow.init();
          return wow;
        } catch (err) {
          console.error("WOW ctor init error:", err);
          return null;
        }
      };

      // Try multiple import strategies
      const tryImports = async () => {
        const importCandidates = [
          // some environments expose dist built file
          "wowjs/dist/wow.js",
          // main package entry
          "wowjs",
        ];

        for (const path of importCandidates) {
          try {
            // dynamic import
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const mod = await import(path);
            // mod may be: { WOW }, or { default: { WOW } }, or default ctor, or function
            // try several shapes
            const possibleCtors = [
              mod?.WOW,
              mod?.default?.WOW,
              mod?.default,
              mod, // sometimes the module itself is constructor
            ];
            for (const c of possibleCtors) {
              const inst = initCtor(c);
              if (inst) return inst;
            }
          } catch (err) {
            // ignore and try next candidate
            // console.debug(`Import ${path} failed:`, err);
          }
        }
        return null;
      };

      try {
        // First attempt via imports
        instance = await tryImports();

        // If imports failed, try to use global window.WOW (maybe loaded by other scripts)
        if (!instance && typeof window !== "undefined" && (window as any).WOW) {
          instance = initCtor((window as any).WOW);
        }

        // Last resort: inject CDN script (official wow 1.1.2)
        if (!instance && typeof document !== "undefined") {
          await new Promise<void>((resolve, reject) => {
            // Avoid adding twice
            if (document.querySelector('script[data-wow-cdn]')) {
              // if already present wait a bit for it to load
              setTimeout(() => {
                const W = (window as any).WOW;
                if (W) {
                  instance = initCtor(W);
                }
                resolve();
              }, 300);
              return;
            }

            const s = document.createElement("script");
            s.src = "https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js";
            s.setAttribute("data-wow-cdn", "1");
            s.async = true;
            s.onload = () => {
              // window.WOW should now exist
              const W = (window as any).WOW || (window as any).wow;
              instance = initCtor(W);
              resolve();
            };
            s.onerror = (e) => {
              console.error("Failed to load WOW CDN script", e);
              reject(e);
            };
            document.body.appendChild(s);
          });
        }
      } catch (err) {
        console.error("Unexpected error initializing WOW:", err);
      }
    })();

    return () => {
      mounted = false;
      // optional: attempt to cleanup if WOW instance exposes something (usually not)
      try {
        if (instance && typeof instance.destroy === "function") {
          instance.destroy();
        }
      } catch (e) {
        // ignore
      }
    };
  }, []);

  return null;
}
