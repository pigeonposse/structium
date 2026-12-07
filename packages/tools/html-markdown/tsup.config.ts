import { bundleConfig } from '@structium/repo-config/tsup'
import { defineConfig } from 'tsup'

export default defineConfig( {
	...bundleConfig,
	// `decode-named-character-reference` ships a DOM build for the `browser`
	// condition that accesses `document` at module load. The neutral build works
	// in both Node and the browser, so it is safer for a dual environment tool.
	platform : 'neutral',
} )
