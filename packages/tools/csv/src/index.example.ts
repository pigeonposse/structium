import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `
name,age,city
Alice,30,New York
Bob,25,Los Angeles
Charlie,35,Chicago
` )
