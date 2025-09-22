let username = document.querySelector(".Username")
let email = document.querySelector(".Email")
let password = document.querySelector(".Password")
let confirmPassword = document.querySelector(".Confirm-Password")
let Form = document.querySelector("form")
let button = document.querySelector(".btn2")
let Contaiener = document.querySelector(".container")
let btn = document.querySelector(".btn3")
let pragraph = document.querySelector(".popUp")
 

// Check all
 


let ceckAll = (inputs)=>{
    inputs.forEach((inputs)=>{
        if(inputs.value == ''){
            Contaiener.style.display = "flex"
            btn.addEventListener("click",()=>{
                Contaiener.style.display = "none"
            })
             
        }
        else{
            Contaiener.style.display = "none"
           
        }
    })
}


// check email 



let checkEmail = (email)=>{
    let reg =    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    if(reg.test(email.value)){
        pragraph.classList.remove("popUp")
        
    }
    else{
        pragraph.classList.add("popUp")
       
    }
}


Form.addEventListener("submit",(e)=>{
    e.preventDefault()
    ceckAll([username,email,password,confirmPassword])
    checkEmail(email)
})