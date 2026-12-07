export const IS_TEST = ( () => {

	if ( typeof process !== 'undefined' && process.env ) {

		return process.env.NODE_ENV === 'test' || !!process.env.VITEST

	}
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	if ( typeof import.meta !== 'undefined' && ( import.meta as any ).env ) {

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		return ( import.meta as any ).env.NODE_ENV === 'test' || !!( import.meta as any ).env.VITEST

	}
	return false

} )()
export const IS_BROWSER = typeof window !== 'undefined' && typeof document !== 'undefined'

const URL_REGEX = /^[a-z][a-z\d+.-]*:\/\//i

export const isUrl = ( value: string ): boolean => URL_REGEX.test( value ) || value.startsWith( 'file:' )

const safeImport = async ( moduleName: string ) => {

	try {

		return await import( /* @vite-ignore */ moduleName )

	}
	catch {

		return undefined

	}

}

const joinWithoutNode = ( ...segments: string[] ): string => segments
	.join( '/' )
	.split( '/' )
	.reduce( ( acc: string[], segment: string ) => {

		if ( segment === '..' ) {

			acc.pop() // Elimina el último segmento añadido

		}
		else if ( segment !== '' && segment !== '.' ) {

			acc.push( segment )

		}
		return acc

	}, [] )
	.join( '/' )

const toDirectoryUrl = ( value: string ): URL => {

	const url = new URL( value )
	if ( !url.pathname.endsWith( '/' ) ) url.pathname += '/'
	return url

}

export const join = async ( ...segments: string[] ): Promise<string> => {

	const [ base, ...rest ] = segments
	if ( !base ) return ''

	if ( isUrl( base ) ) {

		const url = toDirectoryUrl( base )
		if ( rest.length === 0 ) return url.href
		return new URL( rest.join( '/' ), url ).href

	}

	const nodePath = await safeImport( 'node:path' )

	if ( nodePath ) return nodePath.join( ...segments )

	return joinWithoutNode( ...segments )

}

export const getDirFromURL = async ( fileURL: string, ...segments: string[] ): Promise<string> => {

	if ( fileURL.startsWith( 'file:' ) ) {

		const nodeUrl = await safeImport( 'node:url' )
		if ( nodeUrl ) {

			const dirnameStr = nodeUrl.fileURLToPath( new URL( '.', fileURL ) )
			// `fileURLToPath` on a directory URL keeps a trailing slash, but `path.join`
			// already normalizes it. Keeping it makes the result predictable in Node.
			const normalized = dirnameStr.replace( /[/\\]$/, '' )
			return segments.length > 0 ? await join( normalized, ...segments ) : normalized

		}

	}

	// Browser (and any other URL protocol): keep a valid URL instead of
	// building a broken `http:/host/...` path with the manual fallback.
	const dirnameStr = new URL( '.', fileURL ).href
	return segments.length > 0 ? await join( dirnameStr, ...segments ) : dirnameStr

}
