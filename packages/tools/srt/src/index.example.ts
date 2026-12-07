import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `
57
00:03:29,628 --> 00:03:34,143
Hay muchas pistas ocultas en sus enigmáticas palabras!

58
00:03:34,143 --> 00:03:36,583
¡Tú eres el enigma!
` )
