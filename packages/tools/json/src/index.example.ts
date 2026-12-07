
import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import pkg from '../package.json'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( JSON.stringify( pkg ) )
