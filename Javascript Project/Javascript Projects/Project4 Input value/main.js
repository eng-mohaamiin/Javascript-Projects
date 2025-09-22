// input value 

let Key = document.querySelector(".keydown")
let p = document.querySelector(".pragraph")
let btn = document.querySelector("button")


btn.addEventListener("click",()=>{
    btn = Key.value
    p.insertAdjacentHTML('beforeend' , ` <ul>${btn}</ul>`)
    Key.value = ''
   
 })


 