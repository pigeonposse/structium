import { bundleConfig }  from '@structium/repo-config/tsup'
import { fileURLToPath } from 'node:url'
import { defineConfig }  from 'tsup'

const osShim = fileURLToPath( new URL( './src/os-shim.ts', import.meta.url ) )

export default defineConfig( {
	...bundleConfig,
	esbuildOptions( options ) {

		options.alias = {
			...options.alias,
			os : osShim,
		}

	},
} )
