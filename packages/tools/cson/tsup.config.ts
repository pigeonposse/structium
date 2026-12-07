import { bundleConfig } from '@structium/repo-config/tsup'
import { defineConfig } from 'tsup'

export default defineConfig( {
	...bundleConfig,
	// `cson-parser` depends on CoffeeScript, which needs Node built-ins.
	// Keeping it external makes the package importable in any environment
	// (the dependency is only loaded when `deserialize`/`serialize` run).
	external : [ 'cson-parser' ],
} )
