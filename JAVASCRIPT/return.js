let arr=[2,34,3,4,5,76];
let ans=arr.reduce((acc,element,index,arr)=>{
   if(acc<element){
    acc=element;
   }
    return acc;
},arr[0])
console.log(ans);
