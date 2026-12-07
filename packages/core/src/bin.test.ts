import {
	describe,
	it,
} from 'vitest'

import { name } from '../package.json'

// The CLI depends on Node APIs (process, file system, etc.).
const isBrowser = typeof window !== 'undefined'

describe.skipIf( isBrowser )( name, () => {

	it( 'should execute "index" without errors', async () => {

		await import( '../examples/bin' )

	} )

} )
