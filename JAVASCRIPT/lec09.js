function reaction(){
   
    let input=document.querySelector("input");
     if(input.value==""){
        alert("enter karo bro ya miss");
        return ;
    }
    
   let li=document.createElement("li");
 
   
   li.innerHTML=`${input.value}  <button onclick="remove(this)">Delete</button>`;
  
   let ul=document.querySelector("ul");
   
   ul.prepend(li);
   input.value="";
   
}
function remove(element){
     console.log("hi")
     element.parentElement.remove();
}
