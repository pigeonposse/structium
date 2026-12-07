// `php-unparser` only understands the AST produced by `php-parser` 2.x.
// Keeping both versions aligned avoids the "Undefined node" / "Unhandled node
// type" errors and makes `serialize` work with code that includes `<?php`.
//
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Value = any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DeserializeOptions = any

export const deserialize = async ( input: string, options?: DeserializeOptions ): Promise<Value> => {

	const { default: Engine } = await import( 'php-parser' )
	const parser              = new Engine( options )

	return await parser.parseCode( input, '' )

}

export type SerializeOptions = {
	/**
	 * The indentation size, default is four white spaces.
	 *
	 * @default '    '
	 */
	indent?             : string
	/**
	 * If enabled removes all the whitespaces between stuff.
	 *
	 * @default false
	 */
	dontUseWhitespaces? : boolean

	/**
	 * If enabled write arrays in short array syntax.
	 *
	 * @default false
	 */
	shortArray? : boolean

	/**
	 * If enabled will put brackets on new line.
	 *
	 * @default true
	 */
	bracketsNewLine? : boolean

	/**
	 * Force the namespace bracketed syntax (recommended for combining namespaces).
	 *
	 * @default false
	 */
	forceNamespaceBrackets? : boolean

	/**
	 * If enabled it will remove all empty lines between sections and properties.
	 *
	 * @default true
	 */
	collapseEmptyLines? : boolean
}

export const serialize = async ( input: Value, options?: SerializeOptions ): Promise<string> => {

	// @ts-ignore
	const { default: unparse } = await import( 'php-unparser' )

	return await unparse( input, options )

}
