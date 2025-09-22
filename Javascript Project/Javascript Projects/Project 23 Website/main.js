let close = document.querySelector("#cancel")
let btn = document.querySelectorAll("#addCart")
let sing = document.querySelector("#singup")
let drop = document.querySelector(".backdrop")
let logOut = document.querySelector(".log-out")
let logOutTwo = document.querySelector(".log-out2")
let logOutThree = document.querySelector(".log-out3")
let logOutFour = document.querySelector(".log-out4")
let singUp2 = document.querySelector("#singup-two")
 let addCartsBtn = document.querySelectorAll("#addCart-two")
 let cancelTwo = document.querySelector("#cancel-two")
 let backdropTwo = document.querySelector(".backdrop-two")


// part one add cart 
btn.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        // btn.classList.add("vissible")
        sing.style.display = "flex"
        drop.style.display = "flex"
        sing.style.zIndex = "4";
        close.addEventListener("click",()=>{
            sing.style.display = "none"
            drop.style.display = "none"
        })
         
    })
})

document.addEventListener("keydown",(e)=>{
    if(e.key === "Escape"){
         sing.style.display = "none"
        drop.style.display = "none"
    }
})


window.addEventListener("click", (e) =>{
    if(e.target === drop){
        sing.style.display = "none";
        drop.style.display = "none";
    }
        
})




 

// part two addd cart 
addCartsBtn.forEach((cart)=>{
    cart.addEventListener("click",()=>{
        // btn.classList.add("vissible")
        singUp2.style.display = "flex"
        backdropTwo.style.display = "flex"
        singUp2.style.zIndex = "4";
        cancelTwo.addEventListener("click",()=>{
            singUp2.style.display = "none"
            backdropTwo.style.display = "none"
        })
         
    })
})

window.addEventListener("click", (e) =>{
    if(e.target === backdropTwo){
        singUp2.style.display = "none";
        backdropTwo.style.display = "none";
    }
        
})
document.addEventListener("keydown",(e)=>{
    if(e.key === "Escape"){
        singUp2.style.display = "none"
        backdropTwo.style.display = "none"
    }
})


window.addEventListener("click",(e)=>{
    if(e.target === backdropTwo){
        singUp2.style.display = "none"
        backdropTwo.style.display = "none"
    }
})



 






// LOG OUTS 

// log one 
logOut.addEventListener("click",()=>{
    window.location.href = "form.html";  // Redirect to form.html on logout
})

// log two 
logOutTwo.addEventListener("click",()=>{
    window.location.href = "form.html";  // Redirect to form.html on logout
})

// log three
logOutThree.addEventListener("click",()=>{
    window.location.href = "form.html";  // Redirect to form.html on logout
})

// log four 
logOutFour.addEventListener("click",()=>{
    window.location.href = "form.html";  // Redirect to form.html on logout
})




// tabs 

let companyInof = document.querySelectorAll(".company")
let detials  = document.querySelectorAll(".details")
let show = document.querySelector(".show")

companyInof.forEach((info)=>{
    info.addEventListener("click",(e)=>{
        e.preventDefault()
        hideTabs()
       
        console.log(e.target)
        
        let currentInfo = document.querySelector(e.target.getAttribute("target"))
        currentInfo.classList.add("show")
        // console.log(e.currentTarget)
        


    })
})


 


let hideTabs = ()=>{
    detials.forEach((detial)=>{
        detial.classList.remove("show")
    })
}


let hideColor = ()=>{
    companyInof.forEach((company)=>{
        company.classList.remove("btn-active")
    })
}