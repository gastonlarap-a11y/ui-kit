/// <reference types="vite/client" />
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app.js";
import { BrowserRouter, preferredAddress } from "./lib/router.js";
import { applySettings, currentSettings, setSettings } from "./lib/settings.js";
import { legacyAppearance, legacyRedirect } from "./registry.js";
import "./site.css";

const base = import.meta.env.BASE_URL;

/* An address of the Storybook site this one replaced: land on the page it meant. */
const moved = legacyRedirect(window.location.search);
if (moved) {
  // Read before the address is rewritten: the old link may name a brand and a scheme.
  const appearance = legacyAppearance(window.location.search);
  window.history.replaceState(null, "", `${base.replace(/\/+$/, "")}${moved}/`);
  if (Object.keys(appearance).length > 0) setSettings(appearance);
}

/* An address that names no language leads to the one the reader prefers: the one they
   chose, or on a first visit the one their browser asks for. Before the first render,
   so nothing is drawn in the other language first. */
const preferred = preferredAddress(
  window.location.pathname,
  base,
  currentSettings().locale,
);
if (preferred) {
  window.history.replaceState(
    null,
    "",
    preferred + window.location.search + window.location.hash,
  );
}

applySettings();

const container = document.getElementById("root");
if (!container) throw new Error("index.html has no #root to render into");

createRoot(container).render(
  <StrictMode>
    <BrowserRouter base={base}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
