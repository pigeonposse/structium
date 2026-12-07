import { bundleConfig }  from '@structium/repo-config/tsup'
import { fileURLToPath } from 'node:url'
import { defineConfig }  from 'tsup'

const bufferShim = fileURLToPath( new URL( './src/buffer-shim.ts', import.meta.url ) )

export default defineConfig( {
	...bundleConfig,
	esbuildOptions( options ) {

		options.inject = [ ...( options.inject || [] ), bufferShim ]

	},
} )
