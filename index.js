const questionElement = document.querySelector("#question");
const answerButtons = document.querySelectorAll(".answers-button");
const scoreElement = document.querySelector("#score");
const nextButton = document.querySelector("#next-button");
const quizContainer = document.querySelector(".quiz-container");
const endScreen = document.querySelector(".end-screen");
const endTitle = document.querySelector("#end-title");
const finalScore = document.querySelector("#final-score");
const retryButton = document.querySelector("#retry-btn");

const questions = [
    {
        question: "What does HTML stand for?",

        answers: [
            "HyperText Markup Language",
            "Home Tool Markup Language",
            "Hyper Tool Machine Language",
            "HyperText Markdown Language"
        ],

        correctAnswer: 0
    },
    {
     
        question: "Who created JavaScript?",
  
        answers:[
            "Brendan Eich ",
            "Linus Torvalds",
            "Anders Hejlsberg",
            "Tim Berners-Lee"
        ],
  
        correctAnswer: 0   
    
    },
    {
     
        question: "What does CSS stands for?",
  
        answers:[
            "Control Software Service ",
            "Click sub surf",
            "Capture sense save",
            "Cascading style sheet"
        ],
  
        correctAnswer: 3   
    
    },
    {
     
        question: "Who created HTML?",
  
        answers:[
            "Brendan Eich ",
            "Tim Berners-Lee",
            "Linus Torvalds",
            "Anders Hejlsberg"
        ],
  
        correctAnswer: 1   
    
    },
    {
     
        question: "Which protocol allow browsers and servers to communicate?",
  
        answers:[
            "TCP",
            "USB",
            "HTTP",
            "IP"
        ],
  
        correctAnswer: 2   
    
    },
];

let questionIndex = 0;
let score = 0;

const loadQuestion = () => {

    const currentQuestion = questions[questionIndex];

    questionElement.textContent = currentQuestion.question;

currentQuestion.answers.forEach((item, index) => {
    answerButtons[index].textContent = item;
});

 answerButtons.forEach((button) => {
    button.disabled = false;
    button.classList.remove("correct");
    button.classList.remove("wrong");
    });

    nextButton.disabled = true;
};

loadQuestion();

const endQuiz = () => {

    quizContainer.style.display = "none";
    
    endScreen.style.display = "block";
    endTitle.textContent = "🎉 Quiz Finished! Congratulations!";
    finalScore.textContent = `Score: ${score} / ${questions.length}`;
 
}

answerButtons.forEach((button,index)=>{
  
    button.addEventListener("click",()=>{
        
        const currentQuestion = questions[questionIndex];
        answerButtons.forEach((button)=>{
             button.disabled = true;
    });
        nextButton.disabled = false;

    
        if(index === currentQuestion.correctAnswer){
            score++;
            scoreElement.textContent =`Score: ${score}`;
            button.classList.add("correct");
        }else{
            button.classList.add("wrong");
        }
        
    });
});

nextButton.addEventListener("click",()=>{
    questionIndex++;
    if(questionIndex >= questions.length){
        endQuiz();
    }else{
    loadQuestion();
    
    }
});

   retryButton.addEventListener("click",()=>{
    score = 0;
    questionIndex = 0;    
    quizContainer.style.display= "block";
    endScreen.style.display = "none";    
    scoreElement.textContent = "Score: 0";
     loadQuestion();
    });

/**const questions = [
    {
       question: "Who created JavaScript?",
       answers:["Brendan Eich ","Linus Torvalds","Anders Hejlsberg","Tim Berners-Lee"],
       answer: 0 
    },
];**/