import FileReader from "./FileReader.js"

export default class DustyShed extends FileReader {
    counts = {}

    constructor(filename) {
        super(filename)

        console.log(this.data)
    }

    processInput(raw) {
        return raw.split("\n").map(str => Number(str))
    }

    CalculateCounts = (desc = true) => {
        this.counts = {}
        for (const element of this.data) {
            if(!this.counts[element]) this.counts[element] = 0
            this.counts[element]++;
        }

        let sorted;
        if(desc) sorted = [...new Set(this.data)].sort((a,b) => this.counts[b] - this.counts[a])
        else sorted = [...new Set(this.data)].sort((a,b) => this.counts[a] - this.counts[b])

        return sorted.slice(0,3).reduce((prev, current) => prev*current,1)
    }
}
