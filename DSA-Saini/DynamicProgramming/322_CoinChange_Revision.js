/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
 //Greedy
var coinChange = function (coins, amount) {
    coins.sort((a, b) => b - a);
    let total = 0;
    for (let deno of coins) {
        if (deno <= amount) {
            total += Math.floor(amount / deno);
            amount = (amount % deno);
        }
    }
    if(amount!=0)return -1;
    return total;
};

//Backtracking
var coinChange = function (coins, amount) {
    let min = Infinity;
    let n = coins.length;
    let dfs = (path, index, sum) => {
        if (sum == amount) {
            min = Math.min(min, path.length);
            return;
        }
        if(sum>amount)return;
        for (let i = index; i < n; i++) {
            path.push(coins[i]);
            dfs(path, i, sum + coins[i]);
            path.pop();
        }
    }
    dfs([], 0, 0)
    return min == Infinity ? -1 : min;
};

//Recursion
var coinChange = function (coins, amount) {
    let n = coins.length;
    let dfs = (rem) => {
        if (rem < 0) return -1;
        if (rem == 0) return 0;
        let min = Infinity;
        for (let i = 0; i < n; i++) {
            let result = dfs(rem - coins[i]);
            if (result != -1) min = Math.min(min, result);
        }
        return min == Infinity ? -1 : min + 1;
    }
    return dfs(amount);
};


//DP
var coinChange = function (coins, amount) {
    let n = coins.length;
    let map={};
    let dfs = (rem) => {
        if (rem < 0) return -1;
        if (rem == 0) return 0;
        if(map[rem])return map[rem];
        let min = Infinity;
        for (let i = 0; i < n; i++) {
            let result = dfs(rem - coins[i]);
            if (result != -1) min = Math.min(min, result);
        }
        map[rem]= min == Infinity ? -1 : min + 1;
        return map[rem];
    }
    return dfs(amount);
};

//Iterative
var coinChange = function (coins, amount) {
    if(amount==0)return 0
    let array = new Array(amount + 1).fill(Infinity);
    for (let i = 0; i < coins.length; i++) {
        array[coins[i]] = 1;
    }
    console.log(array);
    for (let i = 1; i <= amount; i++) {
        if (array[i] == Infinity) {
            for (let coin of coins) {
                if (i - coin > 0) {
                    array[i] = Math.min(array[i], array[i - coin] + 1);
                }

            }
        }

    }
    console.log(array);
    return array[amount] == Infinity ? -1 : array[amount];

};