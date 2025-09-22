let input = document.querySelector("#input-cost")
let btn = document.querySelector("button")
let p = document.querySelector(".pragraph")
 


let change = ()=>{
    let second =  Number(input.value);
    if(second <=100){
        second += 10
    }

    else if (second >100){
        second+=20
    }
    else {
        alert("Enter The Number")
    }
    
    console.log(second)
    p.innerHTML = `the total is ${second}`
}

 
btn.addEventListener("click",()=>{
    change()
})
