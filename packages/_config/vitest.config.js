import { playwright }   from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig( {
	test : {
		testTimeout : 20000, // 20s
		projects    : [
			{
				test : {
					testTimeout : 60000, // 60s (CI runs all packages in parallel)
					include     : [ 'src/**/*.{test,spec}.ts' ],
					name        : 'unit',
					environment : 'node',
				},
			},
			{
				test : {
					testTimeout : 60000, // 20s
					include     : [ 'src/**/*.{test,spec}.ts' ],
					name        : 'browser',
					browser     : {
						enabled            : true, // important to be enabled
						provider           : playwright(),
						screenshotFailures : false,
						connectTimeout     : 60000, // 60s
						headless           : true,
						instances          : [ { browser: 'chromium' } ],
					},
				},
			},
		],
	},
} )
