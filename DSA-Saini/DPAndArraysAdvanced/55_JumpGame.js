/**
 * @param {number[]} nums
 * @return {boolean}
 */
//My Solution- Better way to write the Below Solutions
var canJump = function (nums) {
    let map = {};
    let recursion = (index) => {
        if (map[index] == undefined) {
            if (index >= nums.length) return false;
            if (index == nums.length - 1) return true;
            let maxjump = nums[index];
            for (let i = 1; i <= maxjump; i++) {
                if (recursion(i + index)) {
                    return map[index] = true;
                }
            }
            return map[index] = false;
        }

        return map[index];
    }
    return recursion(0);
};

//My Solution
var canJump = function (nums) {
    let map = {};
    let recursion = (index) => {
        if (map[index] == undefined) {
            if (index >= nums.length) return false;
            if (index == nums.length - 1) return true;
            let maxjump = nums[index];
            let isFlag = false;
            for (let i = 1; i <= maxjump; i++) {
                if (recursion(i + index)) {
                    map[index] = true;
                    isFlag = true;
                    return map[index]
                }
            }
            if (!isFlag) map[index] = false;
        }

        return map[index];
    }
    return recursion(0);
};

//Sir: M-1 : naive Recursion
var canJump = function (nums) {
    let dfs = (arr) => {
        if(arr.length==0)return false;
        if (arr.length == 1) return true;
        let max = arr[0];
        for(let i=1;i<=max;i++){
            if(dfs(arr.slice(i)))return true;
        }
        return false;
    }
    return dfs(nums);
};
//TLE
var canJump = function (nums) {
    let dp = {};
    let dfs = (arr) => {
        if (arr.length == 0) return false;
        if (arr.length == 1) return true;
        let key = arr.join(",");
        if (dp[key] == undefined) {
            let max = arr[0];
            for (let i = 1; i <= max; i++) {
                if (dfs(arr.slice(i))) {
                    return dp[key] = true;
                }
            }
            return dp[key] = false;
        }
        return dp[key];

    }
    return dfs(nums);
};