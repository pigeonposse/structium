
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Value = any

export const deserialize = async ( input: string ): Promise<Value> => {

	const { default: hcl } = await import( 'hcl2-parser' )
	return await hcl.parseToObject( input )

}

export const serialize = async ( input: Value ): Promise<string> => {

	return JSON.stringify( input )

}
