/**
 * Runs before first paint to set data-theme on <html>, so there is no flash
 * of the wrong theme. Uses the stored choice if any, otherwise the system.
 */
export const THEME_STORAGE_KEY = "ks-theme";

const script = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var m=window.matchMedia('(prefers-color-scheme: dark)');var t=(s==='light'||s==='dark')?s:(m.matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
