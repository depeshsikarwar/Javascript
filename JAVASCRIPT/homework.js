
//1st Question

let num1=345;
let reverse=0;
while(num1!=0){
    let d=num1%10;
    reverse=(reverse*10)+d;
    num1=parseInt(num1/10);
}
console.log(reverse);
console.log("\n");




//2nd question
let arr=[10,20,30,40,50,60];
let n=arr.length;
let sum=0;
for(let i=0;i<n;i++){
    sum=sum+arr[i];
}
console.log(sum);
console.log("\n");

//3rd Question
let arr1=[1,2,3,4,5,6,7,8,9,10];
let n1=arr1.length;
let arr2=[];
for(let i1=0;i1<n1;i1++){
    if(arr1[i1]%2==0){
        arr2.push(arr1[i1]);
    }
}
console.log(arr2);
console.log("\n");

//4th Question
let student={name:"john",age:20,marks:85};
function detail() {
    console.log("Name:",student.name);
    console.log("Age:",student["age"]);
    console.log("Marks:",student["marks"]);
    }
    detail();
console.log("\n");

//5th Question
let students = [
{ name: "Aman", marks: 85 },
{ name: "Riya", marks: 92 },
{ name: "Kunal", marks: 76 }
];
let n4=students.length;
function Max(){
    let manmarks=0;
    for(let i=0;i<n4;i++){
        if(students[i].marks>manmarks){
            manmarks=students[i].marks;
        }
    }
    console.log("Max marks :",manmarks);
    
    
}
Max();
 console.log("\n");

//6th Question
let products = [
{ name: "Laptop", price: 40000 },
{ name: "Mouse", price: 500 },
{ name: "Keyboard", price: 1000 },
{ name: "Phone", price: 20000 }
];
let n6=products.length;
let minprice=1000000;
for(let i=0;i<n6;i++){
        if(products[i].price<minprice){
            minprice=products[i].price;
        }
}
for(let j=0;j<n6;j++){
       if(products[j].price>minprice){
        console.log(products[j]);
       
        
       }
}
 console.log("\n");

