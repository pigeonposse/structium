import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `
<Sidebar
  foo="bar"
     item={{hmmm}}
/>
` )

await tools.run( `
{{foo-bar
  baz="stuff"
}}
` )
