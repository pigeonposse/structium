import { setConfig } from '@dovenv/theme-pigeonposse/eslint'

const config = setConfig(
	{
		general   : 'ts',
		toml      : true,
		json      : true,
		package   : true,
		yaml      : true,
		jsdoc     : true,
		md        : true,
		gitignore : true,
		ignore    : [
			'**/docs/**/*.md',
			'**/README.md',
			'**/docs/data/**/*.md',
			'**/CHANGELOG.md',
			'**/examples/**/partials/*',
			'**/examples/**/templates/*',
			'**/.dovenv/**/partials/*',
			'**/.dovenv/**/templates/*',
			'**/packages/create/data/**',
			'**/packages/config/**/tests/**',
		],
	},
)

export default [
	...config,
	{
		files : [ 'packages/core/package.json' ],
		rules : {
			// The workspace schema requires `publishConfig.access`, even for the
			// unscoped `structium` package.
			'package-json/no-redundant-publishConfig' : 'off',
		},
	},
]

