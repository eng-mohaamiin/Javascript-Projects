let heading  = document.querySelector("h2")
let hours = [0];
let seconds = [0];
let minuts = [0];
let miliSecond =[0];


let timer  = null;


let watch = ()=>{ 
    miliSecond ++
    if(miliSecond == 60){
        miliSecond = 0
    }
    seconds ++
    if(seconds == 60){
        seconds = 0;
        minuts ++
        if(minuts == 60);
        minuts = 0;
        hours ++ ;
        if(hours == 60){
            hours = 0
        }
    }

    heading.innerHTML = `${hours <10? '0' + hours : hours}: ${minuts <10? '0' + minuts : minuts}: ${seconds <10? '0' + seconds : seconds } : ${miliSecond <10? '0' + miliSecond : miliSecond}`
}



let startWatch = ()=>{
    timer = setInterval(() => {
        watch()
    }, 100);
}


// part stop 


let stopWatch = ()=>{
    clearInterval(timer)
}


// part reset 


let reset = ()=>{
    clearInterval(timer)
    heading.innerHTML = '00: 00: 00: 00 '
    hours = [0];
    seconds = [0];
    minuts = [0];
    miliSecond =[0];
}