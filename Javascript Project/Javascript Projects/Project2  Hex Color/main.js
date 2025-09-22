// Project hex decimal color

let button = document.querySelector(".btn1")
  

function getRandomColor (){
    let letters = "0123456789abcdef";
    let color = "#"

    for(let i = 0; i<6; i++){
        color+= letters[Math.floor(Math.random() *16)]
        console.log("I waxaay maraysaa: ", i)
    }
    return color
}
 
function Checkrandom (){

    let Random = getRandomColor()
    document.body.style.backgroundColor = Random
     
}
  

button.addEventListener("click",() =>{
 
    Checkrandom()
})