function weatherforcast(){
        let select=document.querySelector("input");
        let value=select.value;
        console.log(value);
cc78f577884fde13d63d61e54989e331
    async function fetchdata() {
        try{ 
        let url=`⁠https://api.openweathermap.org/data/2.5/weather?q=${value}&appid="cc78f577884fde13d63d61e54989e331"&units=metric ⁠`;
        console.log(url);
        let take=await fetch(url,{});
        let convert=await take.json();
        console.log(convert);
        display();
        
    }   
    catch{
        console.log("error");
        console.log("data can't be fetch");
        }
   
}
 fetchdata();
}
function display(data){
    let main = document.querySelector("main");  
    main.innerHTML =
        
   
   `<h1>${data.}</h1>
<img src="${data.avatar_url}" alt="">
<p>${data.login}</p>
<p>${data.company}</p>
   `
   
    
    
}