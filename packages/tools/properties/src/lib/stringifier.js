// @ts-nocheck
/* eslint-disable */


export class Stringifier {
    constructor() {
        this._header = null;
        this._lines = [];
    }

    header(comment) {
        this._header = comment;
        return this;
    }

    property(p) {
        p.property = true;
        this._lines.push(p);
        return this;
    }

    section(p) {
        if (typeof p === "string") {
            p = { name: p };
        }
        p.section = true;
        this._lines.push(p);
        return this;
    }
}
