//HOHESING  varaible anf function at top
 //anonimas function that don't contain any name of function
 //function are data type
 //higher order function:function its argument function
 //x is callback
 //display is higher order function
 function outer(){
    let x=90;
    let inner=(x)=>{
        console.log("hello");
        console.log("Mirai");
        return x*x;
        };
    return inner;
 }
 let ans=outer();
 let ans1=ans();
 console.log(ans);

//  function display(callback){
//     console.log(callback);
//     callback();
//  }
//  let a=()=>{
//    console.log("hello");
//    console.log("mirai");
   
   
//  }
//  display(a);