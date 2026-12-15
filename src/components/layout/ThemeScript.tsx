/**
 * Runs before first paint to set data-theme on <html>, so there is no flash
 * of the wrong theme. Uses the stored choice if any, otherwise dark (the site is designed
 * dark-first). Also arms the home-page intro, see bento/IntroLoader.
 */
export const THEME_STORAGE_KEY = "ks-theme";

const script = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:'dark';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export const INTRO_KEY = "ks-intro-seen";
const intro = `(function(){try{if(location.pathname==='/'&&!sessionStorage.getItem('${INTRO_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='on';}}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script + intro }} />;
}
