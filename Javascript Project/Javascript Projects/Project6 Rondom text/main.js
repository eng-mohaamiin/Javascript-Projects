let button = document.querySelector(".btn")
let pragraph = document.querySelector("p")



let getRandomColor = ()=>{
    letters = ["mohamed amiin", "Amiin khan","Amiin Designer","Walaal Amiin","Amiin yare"]

    pragraph.innerHTML =letters [Math.floor(Math.random() *letters.length)]
}

button.addEventListener("click",()=>{

    getRandomColor()
})