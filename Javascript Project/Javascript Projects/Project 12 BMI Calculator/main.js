let Weight = parseFloat(document.querySelector(".weight") .value)
let Height = parseFloat (document.querySelector(".height") .value) /100
let Bnt1 = document.querySelector(".btn1")
let Bnt2 = document.querySelector(".btn2")
let Result = document.querySelector(".result")



let temporory = ()=>{
    let Weight = parseFloat(document.querySelector(".weight") .value)
    let Height = parseFloat (document.querySelector(".height") .value) /100
    let bmi =Weight / (Height*Height)

    let category ;


    if(Height === '' || Height<0  || isNaN(Height)){
        alert("please  enter a valid height")
        return
    }
    else if (Weight === '' || Weight<0 || isNaN(Weight)){
        alert("Please enter a valid weight")
        return
         
    }
    else if(bmi <18.5){
        category = "Under Weight"
    }
    else if(bmi >=18.5 && bmi <=24.9){
        category =  "Normal"
    }
    else if(bmi >=24.9 && bmi< 29.9){
        category = "OverWeight"
    }
    else{
        category = "Obese"
    }
    console.log(bmi)
    console.log(category)
    let Result = document.querySelector(".result")
    Result.innerHTML = `Bmi is: ${bmi}  </br> Category is: ${category}`
     
}
 


Bnt1.addEventListener("click",()=>{
    temporory()
})

 
let clear = ()=>{
    let Weight = document.querySelector(".weight")
    let Height = document.querySelector(".height")
    Result.innerHTML =''
    Weight.value = ''
    Height.value = ''
}


Bnt2.addEventListener("click",()=>{
  
    clear()
})









 