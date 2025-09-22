let SingupBtn = document.querySelector("#singupBtn")
let SigninBTN = document.querySelector("#singinBtn")
let NameFeild = document.querySelector("#nameField")
let Title = document.querySelector(".title")
let email = document.querySelector("#Email")
let Password = document.querySelector(".password")

SigninBTN.addEventListener("click",()=>{
    NameFeild.style.maxHeight = "0"
    email.value = "Name"
    Title.innerHTML = "Sign In"
    email.style.color = "#999"
    SigninBTN.style.backgroundColor = "#3c00a0"
    SigninBTN.style.color = "white"
    SingupBtn.style.backgroundColor = "#eaeaea"
    SingupBtn.style.color = "#999"
    
})
 
z
SingupBtn.addEventListener("click",()=>{
    NameFeild.style.maxHeight = "65px"
    email.value = " email"
    Title.innerHTML = "Sign Up"
    email.style.color = "#999"
    SigninBTN.style.backgroundColor = "#eaeaea"
    SigninBTN.style.color = "#999"
    SingupBtn.style.backgroundColor = "#3c00a0"
    SingupBtn.style.color = "white"
})


 
