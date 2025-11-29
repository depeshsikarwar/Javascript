let arr=[
    {
        fname:"jaggu",
        percentage:"89",
        state:"bihar"
        
    },

    {
         fname:"lanchenba",
        percentage:"85",
        state:"manipur"
    },
    {
         fname:"chetan singh",
        percentage:"80",
        state:"Jh"
    },
    {
         fname:"depesh",
        percentage:"75",
        state:"UP"
    }
];
let main=document.querySelector("main")
// main.innerHTML=`first day ${arr[0]}`
main.innerHTML=arr.map((Element)=>{
    return`
    <section>
      <h1>my name: ${Element.fname}</h1>
       <h2>Percentage: ${Element.percentage}</h2>
       <h2> State: ${Element.state}</h2>

    </section>`}).join("");
//to remove comma by .join("")
    