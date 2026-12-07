
/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Core based on "eush77" code
 *
 * @see https://github.com/eush77/ass-parser
 * @see https://github.com/eush77/ass-stringify
 */

type DescriptorType = 'comment' | 'formatSpec' | 'properties' | 'raw'
type DescriptorValue = any

export interface Descriptor {
	type  : DescriptorType
	key?  : string
	value : DescriptorValue
}

export interface Section {
	section : string
	body    : Descriptor[]
}

export interface ParseOptions {
	comments? : boolean
}

// Helper para unir datos con formato
const zipMap = ( keys: string[], values: string[] ): Record<string, string> => {

	return keys.reduce( ( acc, key, i ) => {

		acc[key] = values[i] || ''
		return acc

	}, {} as Record<string, string> )

}

const parseDescriptor = ( line: string, format?: string[] ): Descriptor | null => {

	if ( /^\s*$/.test( line ) ) return null

	if ( line.startsWith( ';' ) ) {

		return {
			type  : 'comment',
			value : line.slice( 1 ),
		}

	}

	const colonIndex = line.indexOf( ':' )
	if ( colonIndex === -1 ) return {
		type  : 'raw',
		value : line,
	}

	const key      = line.slice( 0, colonIndex ).trim()
	let value: any = line.slice( colonIndex + 1 ).trim()

	if ( key === 'Format' ) {

		return {
			type  : 'formatSpec',
			key,
			value : value.split( ',' ).map( ( p: string ) => p.trim() ),
		}

	}

	if ( format ) {

		const parts = value.split( ',' )
		if ( parts.length > format.length ) {

			const lastPart = parts.slice( format.length - 1 ).join( ',' )
			parts.length   = format.length - 1
			parts.push( lastPart )

		}
		value = zipMap( format, parts.map( ( p: string ) => p.trim() ) )

	}

	return {
		type : 'properties',
		key,
		value,
	}

}
export const parse = ( text: string, options: ParseOptions = {} ): Section[] => {

	// 1. Encontramos todas las secciones de una vez para evitar el bucle infinito
	const sectionRegex        = /^\s*\[(.*)\]\s*$/mg
	const matches             = Array.from( text.matchAll( sectionRegex ) )
	const sections: Section[] = []

	for ( let i = 0; i < matches.length; i++ ) {

		const match       = matches[i]
		const sectionName = match[1]

		// El contenido de la sección empieza después del título
		const start = match.index! + match[0].length
		// Termina donde empieza la siguiente sección, o al final del texto
		const end = matches[i + 1] ? matches[i + 1].index : text.length

		const lines              = text.slice( start, end ).split( /\r?\n/ )
		const body: Descriptor[] = []
		let format: string[] | undefined

		lines.forEach( line => {

			const desc = parseDescriptor( line, format )
			if ( !desc ) return
			if ( desc.type === 'comment' && !options.comments ) return
			if ( desc.type === 'formatSpec' ) format = desc.value
			body.push( desc )

		} )

		sections.push( {
			section : sectionName,
			body,
		} )

	}

	return sections

}

export const stringify = ( ass: Section[] ): string => {

	return ass.map( section => {

		let format: string[] | null = null
		const head                  = `[${section.section}]`
		const body                  = section.body.map( desc => {

			if ( desc.type === 'formatSpec' ) {

				format = desc.value
				return `${desc.key}: ${desc.value.join( ', ' )}`

			}
			if ( desc.type === 'comment' ) return `;${desc.value}`
			if ( desc.type === 'properties' && format ) {

				return `${desc.key}: ${format.map( k => desc.value[k] ?? '' ).join( ',' )}`

			}
			return desc.key ? `${desc.key}: ${desc.value}` : desc.value

		} ).join( '\n' )
		return `${head}\n${body}`

	} ).join( '\n\n' ) + '\n'

}
