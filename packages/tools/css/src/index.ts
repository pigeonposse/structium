import {
	compile, serialize as serializeCSS, stringify, Element,
} from 'stylis'

export type CSSAST = Element[]

/**
 * Deserialize a CSS string into AST.
 *
 * @param   {string}          input - CSS source string
 * @returns {Promise<CSSAST>}       Parsed CSS AST
 */
export const deserialize = async ( input: string ): Promise<CSSAST> => {

	return compile( input )

}

/**
 * Serialize a AST back into a CSS string.
 *
 * @param   {CSSAST}          input - Parsed CSS AST
 * @returns {Promise<string>}       CSS string
 */
export const serialize = async ( input: CSSAST ): Promise<string> => {

	return serializeCSS( input, stringify )

}
