import fs from 'node:fs'

fs.readFile('./input-test.txt', 'utf8', (err, data) => {
    if(err) {
        console.error(err)
        return
    }

    let input = data.split('\n')

    const Farmland = new FulminatingFarmland();

    const optimal = Farmland.GetOptimalRearrange(input[0])
    console.log(optimal)
    console.log(Farmland.CalculateDistance(optimal))
})

function DustyShed(arr, desc=true) { 
    let counts = {};
    for (const element of arr) {
        if(!counts[element]) counts[element] = 0
        counts[element]++;
    }

    let sorted;
    if(desc) sorted = [...new Set(arr)].sort((a,b) => counts[b] - counts[a])
    else sorted = [...new Set(arr)].sort((a,b) => counts[a] - counts[b])

    return sorted.slice(0,3).reduce((prev, current) => prev*current,1)
}

class FulminatingFarmland {
    order = "roygbv"
    chars = {'r':0,'o':1,'y':2,'g':3,'b':4,'v':5}
    charCount = this.order.length

    dist = (fst, snd) => {
        if(fst == snd) return this.charCount

        const diff = this.chars[snd] - this.chars[fst]
        return (diff < 0 ? diff+this.charCount : diff) % this.charCount
    }

    CalculateDistance = (input) => {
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

    GetOptimalRearrange = (input) => {
        let start = 'r';
        let waypoints = input.split('')
        const result = []

        while(waypoints.length > 0) {
            waypoints = waypoints.sort((a,b) => this.dist(start, b) - this.dist(start, a))
            const head = waypoints.shift()
            result.push(head)
        }

        return result.join('');
    }
}