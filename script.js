
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

let currentQuestion = 0;
const questions = [
  {
      question: "Which language runs in a browser?",
    options: ["Java", "C++", "JavaScript", "Python"],
    answer: "JavaScript"
  },
  {
      question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheet", "Creative Style Sheets", "Colorful Style Sheet"],
    answer: "Cascading Style Sheets"
  },
];

function checkAnswer(li){
  const feedback = document.getElementById("feedback");
  if(li.textContent === questions[currentQuestion].answer){
     feedback.textContent = "Correct!";
    li.style.backgroundColor = "#4caf50";
  } else {
    feedback.textContent = "Incorrect!";
    li.style.backgroundColor = "#f44336";
  }
}

function nextQuestion(){
  currentQuestion++;
  if(currentQuestion >= questions.length){
    currentQuestion = 0; 
  }
  document.getElementById("question").textContent = questions[currentQuestion].question;
  const optionsUl = document.getElementById("options");
  optionsUl.innerHTML = "";
  questions[currentQuestion].options.forEach(opt => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.onclick = function(){ checkAnswer(this) };
    optionsUl.appendChild(li);
  });
  document.getElementById("feedback").textContent = "";
}
