let colors = ["green","navy","pink","rgba(133,122,200","#f1f5025"]
const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"];
// let color  = document.querySelector(".color")
let btn = document.querySelector("#btn")
let color  = document.querySelector(".color")
// generate specific colors 
// btn.addEventListener("click",()=>{
//     let randomNumber = getRandomNumber()
//     document.body.style.backgroundColor = colors[randomNumber]
//     color.innerHTML = colors[randomNumber]
//     console.log(randomNumber)
// })

// let getRandomNumber = ()=>{
//     return Math.floor( Math.random() * colors.length)
// }

// generating all colors in the css 
btn.addEventListener("click",()=>{
    let hexColor = "#"
    for(let i = 0; i<6; i++){
        hexColor+= hex[getRandomNumber()]
    }
    console.log(hexColor.length)
    document.body.style.backgroundColor = hexColor
    color.innerHTML = hexColor
})

let getRandomNumber = ()=>{
    return Math.floor(Math.random() * hex.length)
}


 