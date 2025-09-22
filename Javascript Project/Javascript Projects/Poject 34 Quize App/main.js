 //first step
const questions = [
    {
        question: 'Who is the best coder in somalia?',
        Answers: [
            { text: 'Mc Hamuda', correct: true },
            { text: 'Madaale', correct: false },
            { text: 'Omar Code', correct: false },
            { text: 'Sharafdin', correct: false }
        ]
    },
    {
        question: 'Who is the best Singer in somalia?',
        Answers: [
            { text: 'Dayax Dalnuurshe', correct: false },
            { text: 'Sharma Boy', correct: true },
            { text: 'Qamar Sugaani', correct: false },
            { text: 'Whizbi', correct: false }
        ]
    },
    {
        question: 'Who is the best Writer in somalia?',
        Answers: [
            { text: 'Adan Sahan', correct: true },
            { text: 'Qore Boy', correct: false },
            { text: 'Maxamed Siid Cali', correct: false },
            { text: 'Sh. Mustafa Xaaji', correct: false }
        ]
        
        
    },
    {
        question: 'Who is the best Gamer in somalia?',
        Answers: [
            { text: 'Mr Libaax', correct: false },
            { text: 'Mr Biiboole', correct: false },
            { text: 'Somali Gamer', correct: true },
            { text: 'Game Boy', correct: false }
        ]
    },
    {
        question: 'Who is the best Tiktoker in somalia?',
        Answers: [
            { text: 'Bilaal Bulshaawi', correct: false },
            { text: 'Maxamed Dalmar', correct: false },
            { text: 'Osmaan Sabri', correct: false },
            { text: 'Shamuureey', correct: true }
        ]
    }
]


// console.log(questions[1].Answers[1].text)


// console.log(questions[0].Answers[text])

//second step
//select the dom
const questionElement = document.getElementById('quesion');
const answerButton = document.getElementById('answer-button');
const nextButton = document.querySelector('.next-btn');

 

// step one crreate number of intiitalization
let currentQuestionIndex = 0
let score = 0


let startQuize = ()=>{
    currentQuestionIndex = 0
    score = 0
    // nextButton.innerHTML = "Next"
    showQuestion()
}


// show Question  and answer 

let showQuestion = ()=>{
    resetState()
    //  stept display the question on the page

    let currentQuestion = questions[currentQuestionIndex]
    let currentQuestionNo = currentQuestionIndex+1
    questionElement.innerHTML = `${currentQuestionNo} ${currentQuestion.question}`

 
    // step three  display the answer on the page

    currentQuestion.Answers.forEach((answer)=>{
        let button = document.createElement("button")
        button.classList.add("btn")
        button.innerHTML = answer.text
        answerButton.appendChild(button)

        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        // how to change backgroundColor if the correct answer and incorrect answer

        button.addEventListener("click",selectAnswer)
      

      
    })

 

   

    
   
}




 
let resetState = ()=>{
    nextButton.style.display = "none"
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild)
    } 
}


 
    // how to change backgroundColor if the correct answer and incorrect answer
let selectAnswer = (e)=>{
    let selected = e.target
    let isCorrect = selected.dataset.correct === "true"
    if(isCorrect){
        selected.classList.add("correct")
        score++
    }
    else{
        selected.classList.add("incorrect")
    }

    Array.from(answerButton.children).forEach((button)=>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        
        button.disabled = true
    })

    nextButton.style.display = "block"
}

 
// how to make when a click next button how i can see the next question



nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleQuestion()
    }
    else{
        startQuize()
    }
})
 




let handleQuestion = ()=>{
    currentQuestionIndex++
    if(currentQuestionIndex < questions.length){
        showQuestion()
    }
    else{
        amiin()
    }
}


let amiin = ()=>{
    questionElement.innerHTML = `  Your Score ${score} out of ${questions.length}`
    answerButton.innerHTML = ""
    nextButton.innerHTML = "Play Again"
}

showQuestion()

startQuize()