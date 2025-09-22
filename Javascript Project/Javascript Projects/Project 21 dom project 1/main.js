let btn = document.querySelector("#new-quote")
let qoute = document.querySelector(".qoute")
let person = document.querySelector(".person")


let quotes =[
    {
        qoute : `If you look at what you have in lfe, you'll always have"`,
         person : "Amiin Designer"
    },
    {
        qoute: `If you want to live a happy life, tie it to a goal, not to people or things.`,
        person: "Albert Einstein"
    },
    {
        qoute: `In the end, it's not the years in your life that count, it's the life in your years.`,
        person: "Abraham Lincoln"
    },
    {
        qoute: `Life is what happens when you're busy making other plans.`,
        person: "John Lennon"
    }

    
]

btn.addEventListener("click",()=>{
    let random = Math.floor(Math.random() *quotes.length)
    qoute.innerHTML = quotes[random].qoute
    person.innerHTML = quotes[random].person
})