function twoSum(nums: number[], target: number): number[] {

    // Step 1: Create a Map to store number and index
    const map = new Map<number, number>();

    // Step 2: Iterate through the array
    for (let i = 0; i < nums.length; i++) {

        // Step 3: Calculate complement
        const complement = target - nums[i];

        // Step 4: Check whether complement exists
        if (map.has(complement)) {

            const complementIndex = map.get(complement)!;

            // Step 5: Return both indexes
            return [complementIndex, i];
        }

        // Step 6: Store current number and index
        map.set(nums[i], i);
    }

    // Step 7: Return empty array if no pair exists
    return [];
}


// Main program
const nums: number[] = [2, 7, 11, 15];
const target: number = 9;

const result: number[] = twoSum(nums, target);

console.log("Result:", result);
