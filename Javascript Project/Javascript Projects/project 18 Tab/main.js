let companys = document.querySelectorAll(".company-info")
let details = document.querySelectorAll(".details")



companys.forEach((info)=>{
    info.addEventListener("click",(e)=>{
        hideTabs()
        e.target.classList.add("active")
  
        let currentinfo = document.querySelector(e.target.getAttribute("target"))
        currentinfo.classList.add("btn-active")
    })
})



let hideTabs = ()=>{
    details.forEach((detail)=>{
        detail.classList.remove("btn-active")
    })

    companys.forEach((info)=>{
        info.classList.remove("active")
    })
}