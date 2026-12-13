
function removeDuplicates(nums: number[]): number {
    let i: number = 1;
    let j: number = 1;

    while (j < nums.length) {

        if (nums[j] !== nums[i - 1]) {
            nums[i] = nums[j];
            i++;
        }

        j++;
    }

    return i;
}

// Test cases
let nums1: number[] = [1, 1, 2];
let k1 = removeDuplicates(nums1);

console.log("Unique count:", k1);
console.log("Modified array:", nums1.slice(0, k1));

let nums2: number[] = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
let k2 = removeDuplicates(nums2);

console.log("Unique count:", k2);
console.log("Modified array:", nums2.slice(0, k2));
