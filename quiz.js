// Lab 4 Assignment: Prompt Quizzer - A Quiz Game
// This code is adapted to run in the Node.js environment.

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "What is the primary language used for styling web pages?",
        answer: "css"
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        answer: "<script>"
    }
];

// Helper function to ask a question and return a promise
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function runQuiz() {
    let score = 0;
    const totalQuestions = quizQuestions.length;

    console.log(`Welcome to the Prompt Quizzer! You have ${totalQuestions} questions to answer.`);

    for (let i = 0; i < totalQuestions; i++) {
        const currentQ = quizQuestions[i];

        const userAnswer = await askQuestion(`Question ${i + 1} of ${totalQuestions}: \n${currentQ.question}\n> `);

        // Convert to lowercase and remove leading/trailing spaces for accurate comparison.
        const normalizedAnswer = userAnswer.toLowerCase().trim();

        if (normalizedAnswer === currentQ.answer) {
            score++;
            console.log(`✅ Correct! Your current score is: ${score}\n`);
        } else {
            // Provide Immediate Feedback - Incorrect and show correct answer
            console.log(`❌ Incorrect. The correct answer was: "${currentQ.answer}"\n`);
        }
    }

    console.log(`Quiz finished! Your final score is: ${score} out of ${totalQuestions}!`);

    rl.close();
}

runQuiz();