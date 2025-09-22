let menu = document.querySelector(".menu")
let header = document.querySelector(".nav-hidden")
let nav = document.querySelector(".nav-hidden")

menu.addEventListener("click",()=>{
    header.classList.toggle("show-links")
    nav.classList.add("active")
})