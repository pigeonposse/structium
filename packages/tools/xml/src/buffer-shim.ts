/**
 * Browser polyfill for `Buffer`.
 *
 * `fast-xml-validator` uses `Buffer` for BOM detection. Injecting the browser
 * implementation keeps the XML tool usable outside Node.
 */
export {
	Buffer,
} from 'buffer'
