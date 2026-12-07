import { bundleConfig } from '@structium/repo-config/tsup'
import { defineConfig } from 'tsup'

export default defineConfig( {
	...bundleConfig,
	// Both packages are CommonJS and php-parser 2.x relies on its own internal
	// node registry, which breaks when bundled by esbuild.
	external : [ 'php-parser', 'php-unparser' ],
} )
