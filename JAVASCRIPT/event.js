var aura=0;
let head=document.querySelectorAll("h1");
function display(){
    console.log("hi");
    console.log("thanku");
    aura++;
    console.log(aura);
    head[0].innerHTML=`Cart count ${aura}`;
    
    
}
function decrease(){
    aura--;
    if(aura>=0){
        head[0].innerHTML=`Cart Count${aura} `
    }
    else{
        aura=0;
    }
}