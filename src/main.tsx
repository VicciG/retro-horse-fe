import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import RetroHorseRoutes from "./routes/routes.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RetroHorseRoutes />
  </StrictMode>,
);
