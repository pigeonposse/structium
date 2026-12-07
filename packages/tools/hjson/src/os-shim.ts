/**
 * Minimal `os` polyfill for HJSON in the browser.
 *
 * HJSON only uses `os.EOL`, so exposing a POSIX newline is enough.
 */
export const EOL = '\n'
export default { EOL }
