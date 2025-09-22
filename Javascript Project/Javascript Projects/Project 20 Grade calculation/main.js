let btn = document.querySelector("#showResult")
let total = document.querySelector(".total")
let average = document.querySelector(".average")
let Grade = document.querySelector(".grade")
let CLEAR = document.querySelector("#clear")
// let main = document.querySelector(".Main")


btn.addEventListener("click",(event)=>{ 
    event.preventDefault()
    let inputOne = parseFloat(document.querySelector("#one").value);
    let inputTwo = parseFloat(document.querySelector("#two").value); 
    let inputThree = parseFloat(document.querySelector("#three").value); 
    let Average  = document.querySelector(".average")
    let Grade = document.querySelector(".Grade")
    

    // Make sure inputs are valid numbers
    if (isNaN(inputOne) || isNaN(inputTwo) || isNaN(inputThree)) {
        alert("Please enter soemthing")
        document.querySelector("#one").value  = ""
        document.querySelector("#two").value = ""
        document.querySelector("#three").value = ""
        
       
      
    }
    else{
        // total
        let TOTAL  = inputOne + inputTwo + inputThree  
        total.innerHTML = `The total is: ${TOTAL.toFixed(2)}`;

        // average
        let Average =  TOTAL/3
        average.innerHTML = ` The Average is: ${Average.toFixed(2)} %`
        let Grade = document.querySelector(".grade")
    
        if(Average>=95){
        
            Grade.innerHTML =  "The Grade is: " + "+A"
        }
        else if(Average >=90){
            Grade.innerHTML =  "The Grade is: " + "A"
        }
        else if(Average >=85){
            Grade.innerHTML =  "The Grade is: " + "+B"
        }
        else if(Average >=80){
            Grade.innerHTML =  "The Grade is: " + "B"
        }
        else if(Average >=75){
            Grade.innerHTML =  "The Grade is: " + "+C"
        }
        else if(Average >=70){
            Grade.innerHTML =  "The Grade is: " + "C"
        }
        else if(Average >=65){
            Grade.innerHTML =  "The Grade is: " + "+D"
        }
        else if(Average >=60){
            Grade.innerHTML =  "The Grade is: " + "D"
        }
        else if(Average >=55){
            Grade.innerHTML =  "The Grade is: " + "+E"
        }
        else if(Average >=50){
            Grade.innerHTML =  "The Grade is: " + "E"
        }
        else{
            Grade.innerHTML = "the Grade is : " + "F"
        }

         
    }
   
  

})

// CLEAR ALL 
CLEAR.addEventListener("click",()=>{
    document.querySelector("#one").value  = ""
    document.querySelector("#two").value = ""
    document.querySelector("#three").value = ""
    document.querySelector(".total").innerHTML = ""
    document.querySelector(".average").innerHTML = ""
    document.querySelector(".grade").innerHTML = ""
})

