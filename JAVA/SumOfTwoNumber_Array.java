package JAVA;

import java.util.HashMap;

//HashMap Approach – Unsorted Array (Returns Indexes)

public class SumOfTwoNumber_Array {
    public static int[] twoSum(int[] nums, int target) {

        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {

            int complement = target - nums[i];

            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }

            map.put(nums[i], i);
        }

        return new int[] {};
    }

    public static void main(String[] args) {

        int[] nums = { 2, 7, 11, 15 };
        int target = 9;

        int[] result = twoSum(nums, target);

        if (result.length == 2) {
            System.out.println("Indexes: [" + result[0] + ", " + result[1] + "]");
            System.out.println("Numbers: " + nums[result[0]] + " + " + nums[result[1]]);
        } else {
            System.out.println("No pair found");
        }
    }
}
