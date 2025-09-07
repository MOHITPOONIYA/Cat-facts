//add axios script in html
let btn = document.querySelector("button");
btn.addEventListener("click",async()=>{
  let fact = await get();
  let p=document.querySelector("p");
  p.innerText=fact;
});
let url = "https://catfact.ninja/fact";
async function get() {
  try{
    let res = await axios.get(url);
    return res.data.fact;
  }
  catch(e){
    console.log("error",e);
    return "Could not fetch cat fact.";
  }
}


//chat GPT code:(


// let btn = document.querySelector("button");

// btn.addEventListener("click", async () => {
//   let fact = await get();
//   let p = document.querySelector("p");
//   p.innerText = fact;
// });

// let url = "https://catfact.ninja/fact";

// async function get() {
//   try {
//     let res = await axios.get(url);
//     return res.data.fact;
//   } catch (e) {
//     console.log("error", e);
//     return "Could not fetch cat fact.";
//   }
// }
