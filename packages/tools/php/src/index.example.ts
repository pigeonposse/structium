import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `
$tips = [
    "Click on any AST node with a '+' to expand it",
    "Hovering over a node highlights the corresponding location in the source code",
    "Shift click on an AST node to expand the whole subtree"
];

function printTips($tips) {
    echo '<div class="tips-container">';
    
    foreach($tips as $i => $tip) {
        // Usamos heredoc para crear el string HTML
        $html = <<<HTML
        <div class="tip-item">
            <span class="tip-index">Tip $i:</span>
            <p class="tip-text">$tip</p>
        </div>
HTML;
        echo $html;
    }
    
    echo '</div>';
}
printTips($tips);
` )
