import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const Page = import.meta.env.DEV && location.pathname === "/admin"
  ? (await import("./admin/Admin")).default
  : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
