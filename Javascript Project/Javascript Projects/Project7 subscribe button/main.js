//Subscribe Button
let button1 = document.querySelector(".btn1")

button1.addEventListener("click",()=>{
    if(button1.innerHTML === "Subscribe"){
        button1.classList.add("Subscribed")
        button1.innerHTML = "Subscribed"
    }
    else{
        button1.classList.remove("Subscribed")
        button1.innerHTML = "Subscribe"
    }
    
})