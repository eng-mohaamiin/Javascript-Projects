// let btns = document.querySelector(".question-btn")
let minus = document.querySelector(".minus-icon")
let plus = document.querySelector(".plus-icon")
let questions = document.querySelectorAll(".question")



questions.forEach((question)=>{
    // console.log(question)
  
    let btn = question.querySelectorAll(".question-btn")
    btn.forEach((bt)=>{
        bt.addEventListener("click",()=>{
          questions.forEach((item)=>{
            if(item !== question){
                item.classList.remove("show-text")
            }
          })
          question.classList.toggle("show-text")
        })
    })
})



 






// questions.forEach((question)=>{
//     console.log(question)
  
//     let btn = question.querySelectorAll(".question-btn")
//     btn.forEach((bt)=>{
//         bt.addEventListener("click",()=>{
//             question.classList.toggle("show-text")
//         })
//     })
   
// })



























// btns.forEach((btn)=>{
//     btn.addEventListener("click",(e)=>{
//         let question = e.currentTarget.parentElement.parentElement
//         console.log(question)
//         question.classList.toggle("show-text")
        
        
//     })
// })