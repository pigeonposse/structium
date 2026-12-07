import {
	describe,
	it,
} from 'vitest'

import { name } from '../package.json'

// CSON relies on CoffeeScript, which is not available in the browser.
const isBrowser = typeof window !== 'undefined'

describe.skipIf( isBrowser )( name, () => {

	it( 'should execute "index" without errors', async () => {

		await import( './index.example' )

	} )

} )
