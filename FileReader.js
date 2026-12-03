import fs from 'node:fs'

export default class FileReader {
    data = []
    constructor(filename) {
        if (new.target === FileReader) {
            throw new TypeError('FileReader is abstract and cannot be instantiated directly.')
        }

        const raw = fs.readFileSync(`./${filename}`, 'utf8')
        this.data = this.processInput(raw)
    }

    processInput(raw) {
        throw Error('Not implemented.');
    }
}
