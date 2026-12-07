import {
	getDirFromURL, Tools,
} from '@structium/repo-config/example'

import type {
	deserialize, serialize,
} from '.'

const tools = new Tools<typeof deserialize, typeof serialize>( { packageDir: await getDirFromURL( import.meta.url, '..' ) } )

await tools.run( `
{
	"@context": {
		"@vocab": "https://schema.org/"
	},
	"@type": "WebPage",
	"breadcrumb": "Books > Marketing > JSON",
	"mainEntity":{
		"@type": "Book",
		"author": "https://github.com/pigeonposse/",
		"bookFormat": "http://schema.org/EBook",
		"datePublished": "2015-05-01",
		"image": "coverImage.jpg",
		"inLanguage": "English",
		"isbn": "00000000",
		"name": "The Title of Book",
		"numberOfPages": "1234",
		"offers": {
			"@type": "Offer",
			"availability": "http://schema.org/InStock",
			"price": "9.99",
			"priceCurrency": "USD"
		},
		"publisher": "O'Json Publishing",
		"aggregateRating": {
			"@type": "AggregateRating",
			"ratingValue": "4",
			"reviewCount": "12"
		}
	}
}` )
