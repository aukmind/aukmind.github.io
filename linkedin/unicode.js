// Start codepoints in Mathematical Alphanumeric Symbols: letters are A..Z then a..z, digits 0..9.
export const STYLES = {
  bold:               { label: "Serif",         letters: 0x1d400, digits: 0x1d7ce, isBold: true },
  "sans-bold":        { label: "Sans-serif",    letters: 0x1d5d4, digits: 0x1d7ec, isBold: true },
  italic:             { label: "Serif",         letters: 0x1d434, digits: 0x1d7ce, isItalic: true },
  "sans-italic":      { label: "Sans-serif",    letters: 0x1d608, digits: 0x1d7ec, isItalic: true },
  "bold-italic":      { label: "Serif",         letters: 0x1d468, digits: 0x1d7ce, isBold: true, isItalic: true },
  "sans-bold-italic": { label: "Sans-serif",    letters: 0x1d63c, digits: 0x1d7ec, isBold: true, isItalic: true },
  "bold-script":      { label: "Bold script",   letters: 0x1d4d0, digits: 0x1d7ce, isScript: true },
  script:             { label: "Script",        letters: 0x1d49c, digits: 0x1d7ce, isScript: true },
  "bold-fraktur":     { label: "Bold Fraktur",  letters: 0x1d56c, digits: 0x1d7ce, isScript: true },
  fraktur:            { label: "Fraktur",       letters: 0x1d504, digits: 0x1d7ce, isScript: true },
  "double-struck":    { label: "Double-struck", letters: 0x1d538, digits: 0x1d7d8, isScript: true },
  monospace:          { label: "Monospace",     letters: 0x1d670, digits: 0x1d7f6, isScript: true },
};

// These slots are reserved because Letterlike Symbols (U+2100) already had the glyph.
const HOLES = {
  0x1d455: 0x210e,
  0x1d49d: 0x212c, 0x1d4a0: 0x2130, 0x1d4a1: 0x2131, 0x1d4a3: 0x210b, 0x1d4a4: 0x2110, 0x1d4a7: 0x2112,
  0x1d4a8: 0x2133, 0x1d4ad: 0x211b, 0x1d4ba: 0x212f, 0x1d4bc: 0x210a, 0x1d4c4: 0x2134,
  0x1d506: 0x212d, 0x1d50b: 0x210c, 0x1d50c: 0x2111, 0x1d515: 0x211c, 0x1d51d: 0x2128,
  0x1d53a: 0x2102, 0x1d53f: 0x210d, 0x1d545: 0x2115, 0x1d547: 0x2119, 0x1d548: 0x211a, 0x1d549: 0x211d,
  0x1d551: 0x2124,
};

const PLAIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const STYLED = {};
const STYLE_OF = new Map();

for (const [key, { letters, digits }] of Object.entries(STYLES)) {
  STYLED[key] = new Map();
  [...PLAIN].forEach((plain, i) => {
    const code = i < 52 ? letters + i : digits + i - 52;
    const styled = String.fromCodePoint(HOLES[code] ?? code);
    STYLED[key].set(plain, styled);
    // Styles share digit blocks; the first style listed claims them.
    if (!STYLE_OF.has(styled)) STYLE_OF.set(styled, key);
  });
}

const MATH_CHAR = new RegExp(`[\\u{1D400}-\\u{1D7FF}${String.fromCodePoint(...Object.values(HOLES))}]`, "gu");

const MARKS = "\u0300-\u036f";
const LINES = { isUnderline: "\u0332", isStrike: "\u0336" };
const LINE_CHARS = /[\u0332\u0336]/g;
// A letter with everything stacked on it.
const LETTER = new RegExp(`[^\\s${MARKS}][${MARKS}]*`, "gu");

// "é" has no bold twin, but bold "e" + a combining accent does.
export function convert(text, styleKey) {
  const map = STYLED[styleKey];
  if (!map) return text;
  return Array.from(text, (c) => {
    if (map.has(c)) return map.get(c);
    const [base, ...accents] = c.normalize("NFD");
    return accents.length && map.has(base) ? map.get(base) + accents.join("") : c;
  }).join("");
}

// Underline and strikethrough are combining characters after each letter. Emoji are left alone: a mark breaks them apart.
export function addLines(text, state) {
  const marks = Object.entries(LINES).filter(([flag]) => state[flag]).map(([, mark]) => mark).join("");
  return marks ? text.replace(LETTER, (c) => (/[\p{Extended_Pictographic}\p{Regional_Indicator}\u200d\ufe0f\u{1f3fb}-\u{1f3ff}]/u.test(c) ? c : c + marks)) : text;
}

// Back to plain text. NFKC maps every math alphanumeric back, but only apply it there: it also rewrites … ™ ﬁ etc.
const STYLED_LETTER = new RegExp(`${MATH_CHAR.source}[${MARKS}]*`, "gu");
export function normalize(text) {
  return text.replace(LINE_CHARS, "").replace(STYLED_LETTER, (c) => c.normalize("NFKC"));
}

// Shared digits are ambiguous, so a letter decides when there is one.
export function getFormattingState(text) {
  text ||= "";
  const lines = { isUnderline: text.includes(LINES.isUnderline), isStrike: text.includes(LINES.isStrike) };
  let digitStyle;
  for (const c of text) {
    const key = STYLE_OF.get(c);
    if (key && /\d/.test(c.normalize("NFKC"))) digitStyle ??= key;
    else if (key) return { ...stateOf(key), ...lines };
  }
  return { ...stateOf(digitStyle), ...lines };
}

export function stateOf(styleKey) {
  const { isBold = false, isItalic = false, isScript = false } = STYLES[styleKey] || {};
  return { isBold, isItalic, isScript, isUnderline: false, isStrike: false };
}

// The last letter before the caret, with its marks: what new text should look like.
export function lastLetter(text) {
  return text.match(new RegExp(`([^\\s${MARKS}][${MARKS}]*)\\s*$`, "u"))?.[1] ?? "";
}

const BULLET = /^(\s*)[•▪-] /;
const NUMBER = /^(\s*)(\d+)[.)] /;

// Turns lines into a list, or back when they all are one already.
export function toggleList(text, ordered) {
  const lines = text.split("\n");
  const own = ordered ? NUMBER : BULLET;
  const filled = lines.filter((l) => l.trim());
  const strip = (l) => l.replace(BULLET, "$1").replace(NUMBER, "$1");
  if (filled.length && filled.every((l) => own.test(l))) return lines.map(strip).join("\n");
  let n = 0;
  return lines.map((l) => (l.trim() || lines.length === 1 ? (ordered ? `${++n}. ` : "• ") + strip(l) : l)).join("\n");
}

// What Enter should start the next line with: null outside a list, "" to end one (Enter on an empty item).
export function nextListItem(line) {
  const number = line.match(NUMBER);
  const prefix = number?.[0] ?? line.match(BULLET)?.[0];
  if (!prefix) return null;
  if (line === prefix) return "";
  return number ? `${number[1]}${Number(number[2]) + 1}. ` : prefix;
}

const MARKDOWN = /\*\*[^*\n]+\*\*|__[^_\n]+__|^#{1,6} |^[*+-] |~~[^~\n]+~~|\[[^\]\n]+\]\(https?:[^)\s]+\)/m;
export const looksLikeMarkdown = (text) => MARKDOWN.test(text);

// Markdown (what AI assistants and notes apps give) as styled Unicode. style(text, state) applies a look.
export function fromMarkdown(text, style) {
  const inline = (line) => line
    .replace(/\[([^\]\n]+)\]\((https?:[^)\s]+)\)/g, (m, label, url) => (label === url ? url : `${label} (${url})`))
    .replace(/(\*\*\*|___)(?=\S)(.+?)(?<=\S)\1/g, (m, _, t) => style(t, { isBold: true, isItalic: true }))
    .replace(/(\*\*|__)(?=\S)(.+?)(?<=\S)\1/g, (m, _, t) => style(t, { isBold: true }))
    .replace(/(?<![\w*])\*(?=[^\s*])([^*\n]+?)(?<=\S)\*(?![\w*])|(?<![\w_])_(?=[^\s_])([^_\n]+?)(?<=\S)_(?![\w_])/g, (m, a, b) => style(a ?? b, { isItalic: true }))
    .replace(/~~(?=\S)(.+?)(?<=\S)~~/g, (m, t) => style(t, { isStrike: true }))
    .replace(/`([^`\n]+)`/g, "$1");
  return text.split("\n").map((line) => {
    const heading = line.match(/^#{1,6} +(.*?)\s*#*$/);
    if (heading) return style(inline(heading[1].replace(/\*\*|__/g, "")), { isBold: true });
    return inline(line.replace(/^(\s*)[*+-] +/, "$1• "));
  }).join("\n");
}
