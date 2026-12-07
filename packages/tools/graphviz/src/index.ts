import {
	parse, stringify, type ASTNode,
} from '@ts-graphviz/ast'

export type Value = ASTNode
export type DeserializeOptions = Parameters<typeof parse>[1]
export type SerializeOptions = Parameters<typeof stringify>[1]

export const deserialize = async ( input: string, options?: DeserializeOptions ): Promise<Value> => {

	return await parse( input, options ) as ASTNode

}

export const serialize = async ( input: Value, options?: SerializeOptions ): Promise<string> => {

	return await stringify( input, options )

}
