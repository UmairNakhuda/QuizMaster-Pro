// Quiz data
const quizData = {
    general: [
        {
            question: "What is the capital of France?",
            answers: ["London", "Berlin", "Paris", "Madrid"],
            correct: 2
        },
        {
            question: "Which planet is known as the Red Planet?",
            answers: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is the largest ocean on Earth?",
            answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: 3
        },
        {
            question: "Who painted the Mona Lisa?",
            answers: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
            correct: 2
        },
        {
            question: "What is the hardest natural substance on Earth?",
            answers: ["Gold", "Iron", "Diamond", "Platinum"],
            correct: 2
        }
    ],
    science: [
        {
            question: "What is the chemical symbol for gold?",
            answers: ["Go", "Gd", "Au", "Ag"],
            correct: 2
        },
        {
            question: "How many bones are in an adult human body?",
            answers: ["206", "208", "204", "210"],
            correct: 0
        },
        {
            question: "What gas do plants absorb from the atmosphere?",
            answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            correct: 2
        },
        {
            question: "What is the speed of light?",
            answers: ["299,792,458 m/s", "150,000,000 m/s", "300,000,000 m/s", "250,000,000 m/s"],
            correct: 0
        },
        {
            question: "Which scientist developed the theory of evolution?",
            answers: ["Einstein", "Newton", "Darwin", "Tesla"],
            correct: 2
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            answers: ["1944", "1945", "1946", "1947"],
            correct: 1
        },
        {
            question: "Who was the first person to walk on the moon?",
            answers: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
            correct: 1
        },
        {
            question: "Which ancient wonder of the world was in Alexandria?",
            answers: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Hanging Gardens", "Temple of Artemis"],
            correct: 1
        },
        {
            question: "Who was the first President of the United States?",
            answers: ["Thomas Jefferson", "John Adams", "Benjamin Franklin", "George Washington"],
            correct: 3
        },
        {
            question: "The Berlin Wall fell in which year?",
            answers: ["1987", "1988", "1989", "1990"],
            correct: 2
        }
    ],
    sports: [
        {
            question: "How many players are on a basketball team on the court?",
            answers: ["4", "5", "6", "7"],
            correct: 1
        },
        {
            question: "In which sport would you perform a slam dunk?",
            answers: ["Tennis", "Football", "Basketball", "Volleyball"],
            correct: 2
        },
        {
            question: "How often are the Summer Olympic Games held?",
            answers: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
            correct: 2
        },
        {
            question: "What is the maximum score possible in ten-pin bowling?",
            answers: ["200", "250", "300", "350"],
            correct: 2
        },
        {
            question: "In soccer, what body part can't touch the ball (except goalkeepers)?",
            answers: ["Arms", "Hands", "Head", "Chest"],
            correct: 1
        }
    ]
};

let currentQuiz = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timer = 30;
let timerInterval;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function startQuiz(category) {
    currentQuiz = [...quizData[category]].sort(() => Math.random() - 0.5).slice(0, 5);
    currentQuestion = 0;
    score = 0;
    
    document.getElementById('currentCategory').textContent = category.charAt(0).toUpperCase() + category.slice(1);
    document.getElementById('totalQ').textContent = currentQuiz.length;
    
    showScreen('quiz');
    displayQuestion();
    startTimer();
}

function displayQuestion() {
    const q = currentQuiz[currentQuestion];
    document.getElementById('question').textContent = q.question;
    document.getElementById('currentQ').textContent = currentQuestion + 1;
    
    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';
    
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.innerHTML = `<span>${String.fromCharCode(65 + index)}. ${answer}</span>`;
        btn.onclick = () => selectAnswer(index, btn);
        answersContainer.appendChild(btn);
    });
    
    document.getElementById('nextBtn').style.display = 'none';
    selectedAnswer = null;
    
    // Update progress bar
    const progress = ((currentQuestion) / currentQuiz.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function selectAnswer(answerIndex, btnElement) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = answerIndex;
    clearInterval(timerInterval);
    
    const correct = currentQuiz[currentQuestion].correct;
    const buttons = document.querySelectorAll('.answer-btn');
    
    buttons.forEach((btn, index) => {
        if (index === correct) {
            btn.classList.add('correct');
        } else if (index === answerIndex && answerIndex !== correct) {
            btn.classList.add('wrong');
        }
        btn.style.pointerEvents = 'none';
    });
    
    if (answerIndex === correct) {
        score++;
        createConfetti();
    }
    
    setTimeout(() => {
        document.getElementById('nextBtn').style.display = 'block';
    }, 1500);
}

function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion >= currentQuiz.length) {
        showResults();
    } else {
        displayQuestion();
        resetTimer();
    }
}

function startTimer() {
    timer = 30;
    document.getElementById('timer').textContent = timer;
    
    timerInterval = setInterval(() => {
        timer--;
        document.getElementById('timer').textContent = timer;
        
        if (timer <= 0) {
            clearInterval(timerInterval);
            // Auto-select wrong answer when time runs out
            if (selectedAnswer === null) {
                const buttons = document.querySelectorAll('.answer-btn');
                const correct = currentQuiz[currentQuestion].correct;
                
                buttons.forEach((btn, index) => {
                    if (index === correct) {
                        btn.classList.add('correct');
                    }
                    btn.style.pointerEvents = 'none';
                });
                
                setTimeout(() => {
                    document.getElementById('nextBtn').style.display = 'block';
                }, 1500);
            }
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    startTimer();
}

function showResults() {
    clearInterval(timerInterval);
    const percentage = (score / currentQuiz.length) * 100;
    
    document.getElementById('finalScore').textContent = `${score}/${currentQuiz.length}`;
    
    let message = '';
    if (percentage >= 80) {
        message = '🎉 Excellent! You\'re a quiz master!';
        createConfetti();
    } else if (percentage >= 60) {
        message = '👍 Good job! Keep learning!';
    } else {
        message = '📚 Keep studying and try again!';
    }
    
    document.getElementById('finalMessage').textContent = message;
    showScreen('results');
}

function showWelcome() {
    showScreen('welcome');
    clearInterval(timerInterval);
}

function showStats() {
    alert('Stats feature coming soon!');
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = `hsl(${Math.random() * 360}, 50%, 50%)`;
            confetti.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

// Initialize
showWelcome();