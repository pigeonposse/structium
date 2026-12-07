import { defineConfig } from 'tsup'

export default defineConfig( {
	entry : {
		index : 'src/index.ts',
		bin   : 'src/bin.ts',
	},
	format       : [ 'esm' ],
	target       : 'es2022',
	dts          : true,
	clean        : true,
	minify       : false,
	bundle       : true,
	splitting    : false,
	platform     : 'node',
	outExtension : () => ( { js: '.mjs' } ),
} )
