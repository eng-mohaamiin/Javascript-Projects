let btn = document.querySelector("button")
let container = document.querySelector(".container")
let icon = document.querySelector("#close")
let overlay = document.querySelector(".overlay")
 

btn.addEventListener("click",()=>{
    container.classList.add("show")
    overlay.style.display = "flex"
})

icon.addEventListener("click",()=>{
    container.classList.remove("show")
    overlay.style.display= "none"
})

 
document.body.addEventListener("keydown",(e)=>{
    if(e.key === "Escape"){
        container.classList.remove("show")
    overlay.style.display= "none"
    }
})