// @ts-nocheck
/* eslint-disable */

import stringify from './stringify'

export default function (stringifier, options, cb){
	if (typeof options === "function"){
		cb = options;
		options = {};
	}
	
	options = options || {};
	var code;
	
	if (options.comment){
		code = options.comment.charCodeAt (0);
		if (options.comment.length > 1 || code < 33 || code > 126){
			throw new Error ("The comment token must be a single printable ASCII " +
					"character");
		}
		options._comment = options.comment;
	}else{
		options._comment = "#";
	}
	
	options._comment += " ";
	
	if (options.separator){
		code = options.separator.charCodeAt (0);
		if (options.separator.length > 1 || code < 33 || code > 126){
			throw new Error ("The separator token must be a single printable ASCII " +
					"character");
		}
		options._separator = options.separator;
	}else{
		options._separator = "=";
	}
	
	options._separator = " " + options._separator + " ";
	
	return stringify (stringifier, options);
	
};
