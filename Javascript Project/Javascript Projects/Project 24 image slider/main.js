let containerScroll = document.querySelector(".images")
let left = document.querySelector(".left")
let right = document.querySelector(".right")


containerScroll.addEventListener("wheel",(e)=>{
   e.preventDefault()
   containerScroll.scrollLeft += e.deltaY;
})

right.addEventListener("click",()=>{
    containerScroll.scrollLeft += 400
})


left.addEventListener("click",()=>{
    containerScroll.scrollLeft -= 400 
})