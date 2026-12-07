import {
	parse, stringify,
} from 'hjson'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Value = any
export type DeserializeOptions = Parameters<typeof parse>[1]
export type SerializeOptions = Parameters<typeof stringify>[1]

export const deserialize = async ( input: string, options?: DeserializeOptions ): Promise<Value> => {

	return await parse( input, options )

}

export const serialize = async ( input: Value, options?: SerializeOptions ): Promise<string> => {

	return await stringify( input, options )

}
