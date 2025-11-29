//1st


let num1=234;
let reverse=0;
while(num1!=0){
    let d=num1%10;
    reverse=(reverse*10)+d;
    num1=parseInt(num1/10);
}
//var-global scope 1995 later let-local scope or cont.recommented let
//weakly tighted
//parseInt for take only integer value
console.log(reverse);
//2nd
let num=95;
let i=2;
let temp=true;
for(i=2;i<num;i++){
    if(num%i==0){
            temp=false;
    }
}
if(temp==true){
    console.log("prime");
    
}
if(temp==false){
    console.log("not prime");
    
}

//3rd
let n=10;
let a=0;
let b=1;
console.log(a);
console.log(b);
for(let i=2;i<=n;i++){
    let sum=a+b;
    a=b;
    b=sum;
    console.log(sum);
    
}
//4th
let n1=5;
for(let i=1;i<=n1;i++){
    for(let j=1;j<=i;j++){
        console.log("*");
        
    }
    console.log("/n");
    
}
//5th
let n2=5;
for(let i=1;i<=n2;i++){
    for(let j=1;j<n-i;j++){
        console.log("  ");
        
    }
     for(let j=1;j<=i;j++){
       console.log("*");
       
        
    }
}
console.log("/n");
console.log("/n");
//6th
let n3=5;
for(let i=1;i<=n3;i++){
    for(let j=1;j<=n3-i+1;j++){
        console.log("*");
        
    }
    console.log("/n");
    
}

