import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `[Events]
Format: Layer, Start, End, Text
Comment: Línea de prueba
Dialogue: 0,0:00:01.00,0:00:05.00,¡Hola Mundo!
` )

await tools.run( `[Script Info]
Title: Ejemplo Complejo
ScriptType: v4.00+

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, Bold
Style: Default,Arial,20,&H00FFFFFF,-1

[Events]
Format: Layer, Start, End, Style, Name, Text
; Esta es una línea de comentario
Dialogue: 0,0:00:01.00,0:00:05.00,Default,,¡Hola Mundo!
Dialogue: 0,0:00:06.00,0:00:10.00,Default,,{\\pos(400,300)}Texto con etiquetas
` )
