let contanerNote = document.querySelector(".note-container")
let btn = document.querySelector("button")
notes = document.querySelectorAll(".input-box")
 
let showNote = ()=>{
    contanerNote.innerHTML = (localStorage.getItem("notes"))
}

showNote()

let updateStorage = ()=>{
    localStorage.setItem("notes",contanerNote.innerHTML)
}



btn.addEventListener("click",()=>{
    let inpuBox = document.createElement("p")
    inpuBox.classList.add("input-box")
    inpuBox.setAttribute("contenteditable","true")
    let image = document.createElement("img")
    image.src  = "images/delete.png"
    inpuBox.append(image)
    contanerNote.appendChild(inpuBox)
   
    

})



contanerNote.addEventListener("click",(e)=>{
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove()
        updateStorage()
    }

    else if(e.target.tagName === "P"){
        notes = document.querySelectorAll(".input-box")
        notes.forEach(nt=>{
            nt.onkeyup = function (){
                updateStorage()
            }
        })
    }
    

})



document.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        document.execCommand("insertLineBreak")
        e.preventDefault()
    }
})
 
 
 