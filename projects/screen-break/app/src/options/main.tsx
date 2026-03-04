import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import Options from "./Options.tsx";

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <Options />
    </StrictMode>
  );
}
