function fact(n){
    let ans=1;
    for(let i=1;i<=n;i++){
        ans=ans*i;
    }
    return ans;
}
// console.log(fact(6));
function memorisation(fn){
    let cache=[];
    return(n)=>{
        if(cache[n]){
            return cache[n];//direct returning
        }
        else{
            let result=fn(n);
            cache[n]=result;
            return cache[n];
        }
    }
}
let factorial=memorisation(fact);
console.log(factorial);
console.log(factorial(5));
console.log(factorial(5));
console.log(factorial(5));
console.log(factorial(3));
console.log(factorial(5));





