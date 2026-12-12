/**
 * @param {string} s
 * @return {number}
 */
//Using Index
//Revision- Using Index
var numDecodings = function (s) {
    let count = 0;
    let map = {};
    let n = s.length
    let dfs = (index) => {
        if (map[index]) return map[index];
        if (index == n) return 1;
        let sub1 = s[index];
        let sub2 = s[index] + s[index + 1];
        let total = 0;
        if (sub1 > 0 && sub1 <= 9) {
            total += dfs(index + 1)
        }
        if (sub2 >= 10 && sub2 <= 26) {
            total += dfs(index + 2)
        }
        return map[index] = total;
    }
    return dfs(0);
};

//DP
var numDecodings = function(s) {
    let count=0;
    let map={};
    let dfs=(str)=>{
        if(map[str])return map[str];
        if(str.length==0)return 1;
        let sub1=str[0];
        let sub2=str[0]+str[1];
        let total=0;
        if(sub1>0 && sub1<=9){
            total+=dfs(str.substring(1))
        }
        if(sub2>=10 && sub2<=26){
            total+=dfs(str.substring(2))
        }
        return map[str]= total;
    }
    return dfs(s);
};


//Recursion
var numDecodings = function(s) {
    let count=0;
    let dfs=(str)=>{
        if(str.length==0)return 1;
        let sub1=str[0];
        let sub2=str[0]+str[1];
        let total=0;
        if(sub1>0 && sub1<=9){
            total+=dfs(str.substring(1))
        }
        if(sub2>=10 && sub2<=26){
            total+=dfs(str.substring(2))
        }
        return total;
    }
    return dfs(s);
};
