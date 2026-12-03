import FileReader from "./FileReader.js"

export default class FulminatingFarmland extends FileReader{
    order
    chars = {}
    charCount

    constructor(filename, order="roygbv") {
        super(filename)
        this.order = order;
        
        for (let i = 0; i < this.order.length; i++) {
            const char = this.order[i];
            this.chars[char] = i;
        }
        
        this.charCount = this.order.length;
    }

    processInput(raw) {
        return raw
    }

    dist = (fst, snd) => {
        if(fst == snd) return this.charCount

        const diff = this.chars[snd] - this.chars[fst]
        return (diff < 0 ? diff+this.charCount : diff) % this.charCount
    }

    CalculateDistance = (input = this.data) => {
        let pos = 0;
        let result = 0;
        for (let index = 0; index < input.length; index++) {
            const start = this.order[pos];
            const end = input[index];

            const d = this.dist(start, end);
            pos = (pos+d) % this.charCount
            result += d;
        }

        return result;
    }

    GetOptimalRearrange = () => {
        let start = 'r';
        let waypoints = this.data.split('')
        const result = []

        while(waypoints.length > 0) {
            waypoints = waypoints.sort((a,b) => this.dist(start, b) - this.dist(start, a))
            const head = waypoints.shift()
            result.push(head)
        }

        return result.join('');
    }
}