import {
	WebVTTParser, WebVTTSerializer, VTTData,
} from 'webvtt-parser'

type Value = VTTData['cues']
type DeserializeOptions = {
	mode? : TextTrackKind
}
export const deserialize = async ( input: string, opts?: DeserializeOptions ): Promise<Value> => {

	const parser = new WebVTTParser()
	const res    = ( await parser.parse( input, opts?.mode ) )
	if ( res.errors.length ) throw new Error( 'Deserealize errors: ' + res.errors.map( v => `l:${v.line}c:${v.col} ${v.message}` ).join( '\n' ) )
	return res.cues

}

export const serialize = async ( input: Value ): Promise<string> => {

	const seri = new WebVTTSerializer()
	return await seri.serialize( input )

}
