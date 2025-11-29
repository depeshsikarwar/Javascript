  

function outer(){
     let x=90;
     let inner=(x)=>{
        console.log("hello");
        console.log("mirai");
        console.log(x*x) ;   
     };
     return inner;
}




let ans=outer(8);
console.log(ans);
let result=ans(8);  
console.log(result);