import {
	describe,
	it,
} from 'vitest'

import { name } from '../package.json'

// `php-parser` 2.x is a CommonJS package that expects a Node-like environment
// (`process`, etc.). Deserialization/serialization are still available in Node.
const isBrowser = typeof window !== 'undefined'

describe.skipIf( isBrowser )( name, () => {

	it( 'should execute "index" without errors', async () => {

		await import( './index.example' )

	} )

} )
