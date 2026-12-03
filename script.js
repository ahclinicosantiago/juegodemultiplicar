let num1, num2, correctAnswer;
let score = 0;

const questionEl = document.getElementById("question");
const answerInput = document.getElementById("answer");
const submitBtn = document.getElementById("submit-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

function generateQuestion() {
    num1 = Math.floor(Math.random() * 10) + 1; // Números del 1 al 10
    num2 = Math.floor(Math.random() * 10) + 1;
    correctAnswer = num1 * num2;
    
    questionEl.textContent = `¿Cuánto es ${num1} × ${num2}?`;
    answerInput.value = "";
    resultEl.textContent = "";
}

function checkAnswer() {
    const userAnswer = parseInt(answerInput.value);
    
    if (userAnswer === correctAnswer) {
        resultEl.textContent = "¡Correcto! 🎉";
        resultEl.style.color = "#00b894";
        score += 10;
        scoreEl.textContent = `Puntuación: ${score}`;
        setTimeout(generateQuestion, 1000); // Generar nueva pregunta tras 1 segundo
    } else {
        resultEl.textContent = "¡Incorrecto! Inténtalo de nuevo. ❌";
        resultEl.style.color = "#d63031";
    }
}

submitBtn.addEventListener("click", checkAnswer);

answerInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        checkAnswer();
    }
});

// Iniciar el juego por primera vez
generateQuestion();
