/**
 * @param {number[]} nums
 * @return {number}
 */
//Kadane's Algorithm
var maxSubArray = function (nums) {
    let currSum = nums[0];
    let maxSum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        currSum = Math.max(currSum + nums[i], nums[i]);
        if (currSum > maxSum) {
            maxSum = currSum;
        }
    }
    return maxSum;
};

//M2: Another way of doing kadane's
var maxSubArray = function (nums) {
    let maxsum = -Infinity;
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        maxsum = Math.max(maxsum, sum);
        if (sum < 0) {
            sum = 0;
        }

    }
    return maxsum;
};

//Bruite Force Approach- Find sum of all the Subarray
var maxSubArray = function (nums) {
    let maxSum = -Infinity;
    let n = nums.length;
    for (let i = 0; i < n; i++) {
        let sum = 0
        for (j = i; j < n; j++) {
            sum += nums[j];
            if (sum > maxSum) maxSum = sum
        }
    }
    return maxSum;
};

var maxSubArray = function (nums) {
    let max = -Infinity;
    let n = nums.length;
    for (let i = 0; i < n; i++) {
        let sum = nums[i];
        max = Math.max(max, sum);
        for (let j = i + 1; j < n; j++) {
            sum += nums[j];
            max = Math.max(max, sum);
        }
    }
    return max;
};