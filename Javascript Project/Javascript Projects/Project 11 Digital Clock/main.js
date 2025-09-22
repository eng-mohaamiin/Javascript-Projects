let Time = document.querySelector(".time")
let DATE = document.querySelector(".date")
 
 



setInterval(() => {
    
    getDate()
 }, 1000);


 let getDate = ()=>{
    let today = new Date()
    console.log(today)

    let hours = (today.getHours()<10? "0": "") + today.getHours();
    let minutes = (today.getMinutes()<10? "0": "") + today.getMinutes();
    let second = (today.getSeconds()<10? "0": "") + today.getSeconds();
    let date = today.getDate();
    let month = today.getMonth();
    let year = today.getFullYear()
    Time.innerHTML = `${hours} ${minutes} ${second}`
    DATE.innerHTML = `${month +1}/${date}/${year}`

 }


 getDate()