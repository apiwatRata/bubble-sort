import { Sort }  from '../src/index';


const input_data = {
    "collection_1": [50, 40, 30, 20, 10],
    "collection_2": [0, 5, 10, 15, 20],
    "collection_3": [0, 2, 4, 6, 8, 10]
};

const expectedResult = [
    0,  0,  2,  4,  5,  6,
    8, 10, 10, 10, 15, 20,
    20, 30, 40, 50
]

describe('Sort', () => {
    it('should return sorted data', () => {
        const sort = new Sort(JSON.stringify(input_data));
        expect(sort.bubbleSort(Object.values(input_data).flat())).toEqual(expectedResult)
    })
})