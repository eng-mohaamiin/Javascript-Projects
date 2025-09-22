// add to cart 
 

let x = 0


 let btn1 = document.querySelector(".btn1");
 let btn2 = document.querySelector(".btn2");
 let btn3 = document.querySelector(".btn3");
 let btn4 = document.querySelector(".btn4");
 let btn5 = document.querySelector(".btn5");
 let btn6 = document.querySelector(".btn6");
 let pragraph = document.querySelector(".pragraph");
 

 btn1.addEventListener("click", ()=>{
    pragraph.innerHTML = x=0
 })

 btn2.addEventListener("click", ()=>{
    pragraph.innerHTML = x+=1
 })


 btn3.addEventListener("click", ()=>{
    pragraph.innerHTML = x+=2
 })

 btn4.addEventListener("click", ()=>{
    pragraph.innerHTML = x+=3
 })

 btn5.addEventListener("click", ()=>{
    pragraph.innerHTML = x+=4
 })

 btn6.addEventListener("click", ()=>{
   pragraph.innerHTML = x = 0
 })