const questions = [
  {
    question: "What is the capital city of France?",
    answers: ["London", "Berlin", "Paris", "Moscow"],
    right_answer: 2
  },
  {
    question: "Which planet is called 'The Red planet?'",
    answers: ["Mars", "Earth", "Saturn", "Neptune"],
    right_answer: 0
  },
  {
    question: "Which of these is a not a programming language?",
    answers: ["Python", "Docker", "Java", "BASIC"],
    right_answer: 1
  },
  {
    question: "What is the chemical symbol of gold?",
    answers: ["Go", "Gd", "Au", "Ag"],
    right_answer: 2
  },
  {
    question: "What is the largest ocean on earth?",
    answers: ["Atlantic", "India", "Antartica", "Pacific"],
    right_answer: 3
  },
]

let score = 0;
let question_of = 0;

const div_question = document.getElementsByClassName("question")[0];
const div_score = document.getElementsByClassName("score")[0];
const div_remaining = document.getElementsByClassName("remaining")[0];
const div_answers = document.getElementsByClassName("answers")[0];
const div_progress = document.getElementsByClassName("progress-status")[0];

function render_question() {
  div_question.innerHTML = questions[question_of].question;
  div_remaining.innerHTML = `Question ${question_of + 1} of ${questions.length}`;
  div_score.innerHTML = "Score: " + score;

  div_answers.innerHTML = "";
  questions[question_of].answers.forEach((v, i) => {
    div_answers.innerHTML += `
      <div class="answer" onclick="answer(${i})">${v}</div>
    `;
  });

  div_progress.style.width = Math.round(question_of * 100 / questions.length) + "%";
  //div_progress.style.width = `${50}%`
}

function disable_answer() {
  let la = document.getElementsByClassName("answer");
  
  for(let i=0; i<la.length; i++) {
    la[i].removeAttribute("onclick");
  }
}

function answer(a) {
  let right_a = questions[question_of].right_answer;

  //Check answer
  if (a == right_a) {
    document.getElementsByClassName("answer")[a].classList.add("right-answer");
    score++;
  }
  else {
    document.getElementsByClassName("answer")[a].classList.add("wrong-answer");
    document.getElementsByClassName("answer")[right_a].classList.add("right-answer");
  }
  //disable all answer
  disable_answer();

  //increase question_of
  question_of++;

  //next questions
  setTimeout(function () {
    if(question_of < questions.length) {
      render_question(question_of);
    }else {
      end_game();
    }
  }, 2000);

}

function in_game() {
  document.getElementById("start-game").style.display = "none";
  document.getElementById("in-game").style.display = "block";
  render_question();
}

function end_game() {
  document.getElementById("in-game").style.display = "none";
  document.getElementById("end-game").style.display = "block";

  document.getElementsByClassName("result")[0].innerHTML = "Score: " + score;
}
