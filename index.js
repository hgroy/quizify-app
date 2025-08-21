let readlineSync = require("readline-sync");
let kuler = require("kuler");
let score = 0;


const database = {
    data : [
      {
        question: `let a = {}, b = {}
console.log(a == b)
console.log(a === b)`, 
        Options: {
          a: "false, false",
          b: "false, true",
          c: "true, false",
          d: "true, true"
        },
        correctAnswer: "a"
      },
      {
        question: "objects.assign(target, source creates which type of copy?",
        Options: {
          a: "Deep",
          b: "Shallow",
          c: "None of the above",
          d: "Depends on what is in the object"
        },
correctAnswer: "b"
      },
      {
        question: "is method chaining possible with forEach?",
        Options:{
          a: "Yes",
          b: "No"
      },
correctAnswer: "b"
      }
    ]
}

   function checkAnswer(userAnswer, correctAnswer){
     if(userAnswer === correctAnswer){
       console.log(kuler("Correct Answer","#dc2626"));
       score++;
     }else{
       console.log(kuler("Wrong Answer", "#dc2626"));
       console.log(`Correct Answer is ${correctAnswer}`);
     }
   }
 // display the question and options
function showQuestionAndOptions(){
   for(let i = 0; i < database.data.length; i++){
     console.log(`\nQ${i + 1} -${database.data[i].question}\n`);
     for(let key in database.data[i].Options){
       console.log(`${key} - ${database.data[i].Options[key]}`);
     }
     let userAnswer = readlineSync.question("Enter your answer:(a/b/c/d) -  ").toLowerCase();
     checkAnswer(userAnswer, database.data[i].correctAnswer);
   }
   
}

showQuestionAndOptions();
console.log(`your correct answer is ${score}`);