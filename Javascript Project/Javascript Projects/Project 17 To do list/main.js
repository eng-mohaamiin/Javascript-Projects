 let inpuBox = document.querySelector(".input-box")
 let listContainer = document.querySelector(".list-container")
 
//  create data 
 let AddTask = ()=>{
    if(inpuBox.value === ''){
        alert("You must be somethin!")
        saveDate()
    }
    else{
        let li = document.createElement("li")
        li.innerHTML = inpuBox.value
        listContainer.appendChild(li)
        let span = document.createElement("span")
        span.innerHTML = "\u00d7"
        li.appendChild(span)
    }
    inpuBox.value = ''
    saveDate()
 }

//  update data  

listContainer.addEventListener("click",(e)=>{
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle("checked")
        saveDate()
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove()
    }
    saveDate()
})

// save data 

let saveDate = ()=>{
    localStorage.setItem("To-do List", listContainer.innerHTML)
}

// get data 

let getItem = ()=>{
    listContainer.innerHTML = localStorage.getItem("To-do List")
}

getItem()