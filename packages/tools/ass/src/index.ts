import {
	parse, stringify, type ParseOptions,
} from './core'

export type Value = ReturnType<typeof parse>
export type DeserializeOptions = ParseOptions

export const deserialize = async ( input: string, opts?: DeserializeOptions ): Promise<Value> => {

	return await parse( input, opts )

}

export const serialize = async ( input: Value ): Promise<string> => {

	return await stringify( input )

}
