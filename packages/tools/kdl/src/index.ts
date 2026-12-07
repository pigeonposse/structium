import {
	parse, format, type Document,
} from 'kdljs'

export type Value = Document

export const deserialize = async ( input: string ): Promise<Value> => {

	const {
		errors, output,
	} = await parse( input )

	if ( !output ) throw new Error( 'KDL Deserialize Error!', { cause: errors } )
	return output

}

export const serialize = async ( input: Value ): Promise<string> => {

	return await format( input )

}
