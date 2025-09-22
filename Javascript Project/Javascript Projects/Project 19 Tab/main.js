let lists = document.querySelectorAll(".list")
let details = document.querySelectorAll(".details")
 


// 1: when a click btn add class active 
// 2: get then btn clicked attribute then add class show 
// 3: hide all tabs displayed or remove btn show 

lists.forEach((list)=>{
    list.addEventListener("click",(e)=>{
        hideTabs()
        e.target.classList.add("active")
        let currentInfo = document.querySelector(e.target.getAttribute("target"))
        currentInfo.classList.add("show")
    })
    
})

 
let hideTabs =  ()=>{
    details.forEach((detail)=>{
        detail.classList.remove("show")
    })
    lists.forEach((list)=>{
        list.classList.remove("active")
    })

   
}





 