//Adding class and Removing 

let pr = document.querySelector("#pragraph")
let add = document.querySelector(".add-class")
let remvoe = document.querySelector(".remove-class")
let toggle = document.querySelector(".toggle-class")
  

//  add 

add.addEventListener("click",()=>{
    pr.classList.add('pragraph')
})


// remove 
remvoe.addEventListener("click",()=>{
    pr.classList.remove("pragraph")
})

// toggle 
toggle.addEventListener("click",()=>{
    pr.classList.toggle("hide")
})


