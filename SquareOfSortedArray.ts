
function sortedSquares(nums: number[]): number[] {

    let left: number = 0;
    let right: number = nums.length - 1;

    let result: number[] = new Array(nums.length);

    let index: number = nums.length - 1;

    while (left <= right) {

        let leftSquare = nums[left] * nums[left];
        let rightSquare = nums[right] * nums[right];

        if (leftSquare > rightSquare) {

            result[index] = leftSquare;
            left++;

        } else {

            result[index] = rightSquare;
            right--;
        }

        index--;
    }

    return result;
}

// Main execution
const nums: number[] = [-4, -1, 0, 3, 10];

const result = sortedSquares(nums);

console.log(result);
