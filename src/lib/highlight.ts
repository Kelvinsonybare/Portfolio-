/**
 * A tiny TSX highlighter for showing source on the page. It only needs to be
 * readable, not exact: comments, strings, JSX tags, keywords and numbers.
 */
const RULES: [RegExp, string][] = [
  [/^\/\*[\s\S]*?\*\/|^\/\/[^\n]*/, "c"],
  [/^"(?:[^"\\]|\\.)*"|^'(?:[^'\\]|\\.)*'|^`(?:[^`\\]|\\.)*`/, "s"],
  [/^<\/?[A-Za-z][\w.]*|^\/?>/, "t"],
  [/^\b(?:import|from|export|function|return|const|let|if|else|map|default)\b/, "k"],
  [/^\b\d+(?:\.\d+)?\b/, "n"],
  [/^[A-Za-z_$][\w$]*(?==)/, "a"],
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function highlightTsx(src: string): string {
  let out = "";
  let i = 0;
  let plain = "";
  outer: while (i < src.length) {
    const rest = src.slice(i);
    for (const [re, cls] of RULES) {
      const m = re.exec(rest);
      if (m && m[0].length) {
        out += esc(plain);
        plain = "";
        out += `<span class="tk-${cls}">${esc(m[0])}</span>`;
        i += m[0].length;
        continue outer;
      }
    }
    // Skip whole identifiers so keywords inside names are not matched.
    const word = /^[A-Za-z_$][\w$]*/.exec(rest);
    const step = word ? word[0].length : 1;
    plain += src.slice(i, i + step);
    i += step;
  }
  return out + esc(plain);
}
