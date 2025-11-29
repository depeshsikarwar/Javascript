
// let ans=document.querySelectorAll("h1");
// console.log(ans);
// // ans[0].textContent="mirai school of technology";
// // ans[0].innerHTML="mirai school of technology";
// ans[1].innerText="mirai school of technology";
//  let body=document.querySelectorAll("body");
//  console.log(body);
// body[0].classList.add("dark");
// body[0].classList.toggle("dark");//add
//togle do if it not have the class then its add and if its exist then its remove.
//  body[0].classList.toggle("dark");//remove
 let img=document.querySelectorAll("img");
//  console.log(img);
 
// img[0].setAttribute("src","img01.jpg")
// img[0].style.width="100vw"
// img[0].remove();
// let head=document.querySelectorAll(".head")
// console.log(head);
// head[0].style.backgroundColor="red";
// head[0].style.fontSize="100px";
// head[1].style.color="blue";
// let div=document.createElement("div");
// // console.log(div);
// div.textContent="hi i am depesh";
//  console.log(div);
let head=document.createElement("h1");
head.innerText="Mirai school of technology"
let main=document.querySelectorAll("main")
// main[0].append(head)//last children
// main[0].prepend(head)//first children
// main[0].before(head)//first like a brother
main[0].after(head)//in last like a brother
head.style.backgroundColor="aqua";



