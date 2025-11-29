function profileName() {
    let input = document.querySelector("input");
    let inputResult = input.value;
    console.log(inputResult);

    



    async function dataFetching() {
        try {
            let url = `https://api.github.com/users/${inputResult}`;
            console.log(url);
            let response = await fetch(url, {});
            let data = await response.json();
            console.log(data);
            display(data);

        } catch (error) {
            console.log(error);
            console.log("data can't be fetch");


        }

    }
    dataFetching();


}


function display(data) {
let main = document.querySelector("main");  
    main.innerHTML =
        
   
   `<h1>${data.id}</h1>
<img src="${data.avatar_url}" alt="">
<p>${data.login}</p>
<p>${data.company}</p>
   `
   
    
    
}