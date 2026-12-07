import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import StartupErrorBoundary from "./components/StartupErrorBoundary";
import "./index.css";
import { initAdsTracking } from "./lib/adsTracking";
import { preloadCurrentPage } from "./routes";

initAdsTracking();

const rootElement = document.getElementById("root")!;
// The ready-made page, kept for the case where the page's code cannot run (see StartupErrorBoundary).
const staticHtml = rootElement.innerHTML;

preloadCurrentPage(window.location.pathname).then(() => {
  createRoot(rootElement).render(
    <StartupErrorBoundary staticHtml={staticHtml}>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </StartupErrorBoundary>
  );
});
