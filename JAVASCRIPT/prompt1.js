// let ans=prompt("enter your ege");
// console.log(ans);
// console.log(typeof(ans));
// ans=parseInt(ans);
// console.log(ans);
// console.log(typeof(ans));
//*mean its come at starting of the websites.
//*map reduce filter
// let arr=[1,2,3,5,9];
// // let ans1=arr.map((element,index,arr)=>{
// //       return element*3;
// // })//*return same operation on many element 
// // console.log(ans1);
// let ans2=arr.map((element)=>{
//     if(element%2==0){
//         return element*2;
//     }
//     else{
//         return element*3;
//     }
// })
// console.log(ans2);
// let arr=[1,2,3,8,5,23,45,57,25,47,34];
// let arr1=arr.filter((element)=>{
//    if(element%2==0){
//     return element;
//    }
//    else{
//     return false;
//    }
// })
// //*if false exclude the element and if true include the element filter return and create a array
// console.log(arr1);
let arr=[1,2,3,8,5,9];
let arr1=arr.filter((element)=>{
   if(element%3==0){
    return element;
   }
   else{
    return false;
   }
})
//if false excute the element and if true include the element filter
console.log(arr1);
