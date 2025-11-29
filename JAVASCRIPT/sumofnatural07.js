function sum(n){
    let sum=0;
    for(let i=1;i<=n;i++){
        sum=sum+i;
    }
    return sum;
}
//important
function memoriasation(fn){
    let cache=[];
    return(n)=>{
        if(cache[n]){
            return cache[n];
        }
        else{
            let result=fn(n);
            cache[n]=result;
            return cache[n];
        }
    }

}
let student=memoriasation(sum);
console.log(student(5));
console.log(student(4));
console.log(student(5));
console.log(student(5));


