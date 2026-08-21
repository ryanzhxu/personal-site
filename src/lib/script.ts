/**
 * True when a string contains no CJK characters — i.e. it is safe to set in
 * IBM Plex Mono, which has no CJK glyphs at all.
 *
 * Hong Kong copy code-switches: "Backend / Platform" stays English inside an
 * otherwise Chinese line. Those Latin runs should keep the monospace texture
 * that carries the Signal look, while the Chinese around them renders in
 * Chiron Hei HK. Mixing the two inside one string would put an unrelated
 * fallback face next to Plex Mono on the same line.
 */
export function isLatinOnly(value: string): boolean {
  // CJK Unified Ideographs, Extension A, and CJK punctuation.
  return !/[　-〿㐀-䶿一-鿿豈-﫿]/.test(value);
}
