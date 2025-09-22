let box = document.querySelector("#myBox")
let btn = document.querySelector("button")





 

let changeColor = ()=>{
    box.style.background = "tomato"
    box.innerHTML = "Ouch😉"
}



btn.addEventListener("click",()=>{
    changeColor()
})



// part two 


let Mouse = ()=>{
    box.style.backgroundColor = "yellow";
    box.innerHTML = "Don't do it 😲"
}
btn.addEventListener("mouseover",()=>{
    Mouse()
})


// part three 


let leav = ()=>{
    box.style.backgroundColor = "lightgreen";
    box.innerHTML = "Click Me 😲"
}

btn.addEventListener("mouseleave",()=>{
    leav()
})