import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `
{
  JSON: "a string"
  Hjson: a string
  first: 1
  second: 2
  # notice, no escape necessary:
  RegEx: \\s+
  # specify rate in requests/second
  rate: 1000
}
` )
