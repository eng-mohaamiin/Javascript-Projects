let  value = document.querySelector("#value");
let btns = document.querySelectorAll(".btn");
let increase = document.querySelector(".btnincrease")
let decrease = document.querySelector(".btndecrease")
let reset = document.querySelector(".btnreset")

let count = 0


btns.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        let events = e.currentTarget.classList
        console.log(events)
        if(events.contains("decrease")){
            count--;
        }
        else if(events.contains("increase")){
            count++
        }
        else{
            count = 0
        }

        if(count >0){
            value.style.color = "green"
        }
        if(count <0){
            value.style.color = "red"
        }
        if(count === 0){
            value.style.color = "#222"
        }
        value.innerHTML = count
    })
})















// increase.addEventListener("click",()=>{
//     count++
//     value.innerHTML = count
//     if(count > 0)
//     value.style.color = "green"
//     if(count  === 0){
//         value.style.color = "#222"
//     }
// })

// decrease.addEventListener("click",()=>{
//     count--
//     value.innerHTML = count
//     if(count < 0){
//         value.style.color = "red"
//     }
//     if(count  === 0){
//         value.style.color = "#222"
//     }
// })

// reset.addEventListener("click",()=>{
//     count = 0
//     value.innerHTML = count
//     if(count  === 0){
//         value.style.color = "#222"
//     }
// })

  