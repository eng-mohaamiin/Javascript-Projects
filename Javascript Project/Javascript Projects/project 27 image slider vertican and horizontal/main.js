let images = document.querySelector(".container-images")
let right = document.querySelector(".right")
let left = document.querySelector(".left")
let containerTwo = document.querySelector(".images")



 

images.addEventListener("wheel",(e)=>{
    e.preventDefault()

    images.scrollLeft += e.deltaY;
    images.scrollBehavior  =  "smooth";

})


right.addEventListener("click",()=>{
    images.scrollLeft  +=900
})



left.addEventListener("click",()=>{
    images.scrollLeft  -=900
})


