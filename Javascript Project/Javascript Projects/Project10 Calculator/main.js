let Display = document.querySelector("#display")
let buttons = document.querySelector("button")

let display = (parametere)=>{
    Display.value += parametere
}


let Calculate = ()=>{
    try{
        Display.value = eval(Display.value)
    }
    catch(error){
        alert("Invailed Error")
        Display.value = ''
    }
}


let Clear = ()=>{
    Display.value = '';
}


 

function clearDisplay() {
    Display.value = '';
  }


 function backspace(){
    Display.value = Display.value.slice(0,1)
 }