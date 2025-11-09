 const quizData = [
    {
      question: "What is the largest ocean on Earth?",
      a: "Atlantic Ocean",
      b: "Indian Ocean",
      c: "Pacific Ocean",
      d: "Arctic Ocean",
      correct: "c"
    },
    {
      question: "What does CSS stand for?",
      a: "Cascading Style Sheets",
      b: "Creative Style System",
      c: "Computer Style Sheet",
      d: "Colorful Style Syntax",
      correct: "a"
    },
    {
      question: "Which planet is known as the Red Planet?",
      a: "Venus",
      b: "Mars",
      c: "Jupiter",
      d: "Saturn",
      correct: "b"
    },
    {
      question: "Which animal is known to sleep standing up?",
      a: "Horse",
      b: "Elephant",
      c: "Camel",
      d: "None of the above",
      correct: "a"
    },
    {
      question: "Who invented Python?",
      a: "James Gosling",
      b: "Tim Berners-Lee",
      c: "Brendan Eich",
      d: "Guido van Rossum",
      correct: "d"
    }
  ];

  let currentQuiz = 0;
  let score = 0;

  const questionEl = document.getElementById("question");
  const optionA = document.getElementById("a");
  const optionB = document.getElementById("b");
  const optionC = document.getElementById("c");
  const optionD = document.getElementById("d");
  const quiz = document.getElementById("quiz");
  const result = document.getElementById("result");
  const scoreEl = document.getElementById("score");
  const messageEl = document.getElementById("message");

  function loadQuiz() {
    const current = quizData[currentQuiz];
    questionEl.innerText = current.question;
    optionA.innerText = "A. " + current.a;
    optionB.innerText = "B. " + current.b;
    optionC.innerText = "C. " + current.c;
    optionD.innerText = "D. " + current.d;
  }

  function selectOption(answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }

    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      showResult();
    }
  }

  function showResult() {
    quiz.style.display = "none";
    result.style.display = "block";
    scoreEl.innerText = `You scored ${score} / ${quizData.length}`;
    let message = "";

    switch(score) {
      case 5:
        message = "🏆 Excellent! You're a genius!";
        break;
      case 4:
        message = "👏 Great job! You really know your stuff!";
        break;
      case 3:
        message = "🙂 Nice! You have good knowledge!";
        break;
      case 2:
        message = "😅 Not bad, but you can do better!";
        break;
      default:
        message = "😔 Keep trying, you’ll get it next time!";
    }

    messageEl.innerText = message;
  }

  function restartQuiz() {
    score = 0;
    currentQuiz = 0;
    quiz.style.display = "block";
    result.style.display = "none";
    loadQuiz();
  }

  loadQuiz();