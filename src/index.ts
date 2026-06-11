import * as fs from 'fs';

type InputData = {
    collection_1: Array<number>;
    collection_2: Array<number>;
    collection_3: Array<number>;
}

const input_data = fs.readFileSync('./src/data.json', 'utf-8');

class Sort {
    private collection : InputData;
    constructor(input: string) {
        this.collection = JSON.parse(input);
    }

    bubbleSort(arr: Array<number>): Array<number> {
        let len = arr.length;
        let swapped;

        for (let i = 0; i < len - 1; i++) {
            swapped = false;

            for (let j = 0; j < len - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    swapped = true;
                }
            }

            if (!swapped) break;
        }
        return arr;
    }

    main(): void {
        console.log('**** RESULT ****',this.bubbleSort(Object.values(this.collection).flat()))
    }
}

new Sort(input_data).main();
export { Sort, InputData };