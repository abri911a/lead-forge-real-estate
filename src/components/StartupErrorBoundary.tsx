import { Component, type ReactNode } from "react";

// What a visitor sees when the page's code cannot run.
// Without this, one failed file left the whole page blank: React removes everything it drew.
// The usual cause is an old copy of the page after a deploy. It asks for code files that no longer exist.
// Now the visitor keeps the ready-made page (text and WhatsApp links work), and the page reloads once
// to pick up the current files.
const RELOAD_KEY = "wp_reloaded_at";
const RELOAD_GAP_MS = 5 * 60 * 1000;
const MISSING_FILE = /dynamically imported module|Importing a module script failed|module script|ChunkLoadError|Failed to fetch/i;

function reloadOnce() {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < RELOAD_GAP_MS) return; // already tried: stay on the ready-made page, no loop
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return; // storage blocked: a reload could loop, so do not reload
  }
  window.location.reload();
}

interface Props {
  // The ready-made HTML that was in the page before React started.
  staticHtml: string;
  children: ReactNode;
}

class StartupErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    // Keep the error visible to error tracking; a caught error would otherwise be silent.
    if (typeof window.reportError === "function") window.reportError(error);
    if (MISSING_FILE.test(String(error?.message))) reloadOnce();
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <div dangerouslySetInnerHTML={{ __html: this.props.staticHtml }} />;
  }
}

export default StartupErrorBoundary;
