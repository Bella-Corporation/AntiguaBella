import { createRoot } from "react-dom/client";
import MarketingApp from "./MarketingApp";
import "./marketing.css";

createRoot(document.getElementById("root")!).render(
  <MarketingApp path={window.location.pathname} host={window.location.hostname} />,
);
