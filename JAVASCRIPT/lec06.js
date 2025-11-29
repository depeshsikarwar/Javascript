// function createCounter(){
//     let count=0;
//     function Counter(){
//         count++;
//         console.log(count);
//     }
//     return Counter;
// }

// let ans=createCounter();
// console.log(ans);
// ans();
// ans();
//**closer behaviour combination of the function and the laxical envirnment.

//
//
function openbankaccount(){
    let balance=0;
    function deposite(n){

        balance=balance+n;
        console.log("updates account",balance);
        //or 
        // console.log(`updated balance=${balance}`);
        
        
    }
    function withdraw(n){
        balance=balance-n;
        console.log("updated balance",balance);
        
    }
    return {deposite,withdraw};
}
let jaggu=openbankaccount();
console.log(jaggu);

// jaggu(1500)
// jaggu(2000);
// jaggu(2500);