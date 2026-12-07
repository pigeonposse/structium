import { parse } from 'unbash'
import { print } from 'unbash/printer'

export type Value = ReturnType<typeof parse>

export const deserialize = async ( input: string ): Promise<Value> => {

	return await parse( input )

}

export const serialize = async ( input: Value ): Promise<string> => {

	return await print( input )

}
