let button1 = document.querySelector(".btn1")
let singUp = document.querySelector("#signup")
let singIn = document.querySelector("#signin")
let Icon = document.querySelector("#icon")
let Login = document.querySelector("#login")
let loginsignin  = document.querySelector("#icon-login")
let signupbtn = document.querySelector("#signup-btn") 




button1.addEventListener("click",()=>{
    singUp.classList.toggle("showHide")
   
})


Icon.addEventListener("click",()=>{
    singUp.classList.toggle("showHide")
})

Login.addEventListener("click",()=>{
    singUp.classList.toggle("showHide")
    singIn.classList.toggle("showHide")
})

loginsignin.addEventListener("click",()=>{
    singIn.classList.toggle("showHide")
})



signupbtn.addEventListener("click",()=>{
    singIn.classList.toggle("showHide")
    singUp.classList.toggle("showHide")
})