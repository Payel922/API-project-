let url = "http://universities.hipolabs.com/search?name="
let btn = document.querySelector("button");
let inp = document.querySelector("input");
let list = document.querySelector("#list");

btn.addEventListener("click",async()=>{
    let country = inp.value;
   let colleges = await getUniversity(country);
   show(colleges);


})
function show(colleges){
    
    for( coll of colleges){
     
        let li = document.createElement("li");
        li.innerText =coll.name
        list.appendChild(li);
    }
}







async function getUniversity (country){
   try{
   
    let res = await axios.get(url+country);
    return res.data;
   } catch (er){
    return [];
   }
}