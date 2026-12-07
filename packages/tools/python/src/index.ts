import {
	parse, unparse, type ParseOptions, type ASTNodeUnion,
} from 'py-ast'

export type Value = ASTNodeUnion
export type DeserializeOptions = ParseOptions
export type SerializeOptions = Parameters<typeof unparse>[1]

/**
 * Deserialize a PYTHON string into a PYTHON AST.
 *
 * @param   {string}             input     - PYTHON source string
 * @param   {DeserializeOptions} [options] - Options
 * @returns {Promise<Value>}               Parsed PYTHON AST (PYTHON Root node)
 */
export const deserialize = async ( input: string, options?: DeserializeOptions ): Promise<Value> => {

	return await parse( input, options )

}

/**
 * Serialize a PYTHON AST back into a PYTHON string.
 *
 * @param   {Value}            input     - PYTHON Root node
 * @param   {SerializeOptions} [options] - Options
 * @returns {Promise<string>}            PYTHON string
 */
export const serialize = async ( input: Value, options?: SerializeOptions ): Promise<string> => {

	return unparse( input, options )

}
