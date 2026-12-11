// ===== POPUP WINDOW (quiz runs here) =====

// use the same theme as the main window
document.documentElement.setAttribute(
  "data-theme",
  window.opener.document.documentElement.getAttribute("data-theme")
);

var quiz = [
  {
    question: "Q1: Which function shows a pop-up message box to the user?",
    opt1: "alert()",
    opt2: "msg()",
    opt3: "popup()",
    opt4: "display()",
    ans: "alert()",
  },
  {
    question: "Q2: Which value is stored as a string?",
    opt1: "25",
    opt2: "'25'",
    opt3: "true",
    opt4: "3.14",
    ans: "'25'",
  },
  {
    question: "Q3: What does x++ do?",
    opt1: "Doubles x",
    opt2: "Adds 1 to x",
    opt3: "Subtracts 1 from x",
    opt4: "Squares x",
    ans: "Adds 1 to x",
  },
  {
    question: "Q4: What is the result of 'Hello' + ' ' + 'World' ?",
    opt1: "HelloWorld",
    opt2: "Hello World",
    opt3: "Hello + World",
    opt4: "Error",
    ans: "Hello World",
  },
  {
    question: "Q5: Which operator checks that BOTH value and type are equal?",
    opt1: "=",
    opt2: "==",
    opt3: "===",
    opt4: "!=",
    ans: "===",
  },
  {
    question: "Q6: Which operator means AND in a condition?",
    opt1: "&&",
    opt2: "||",
    opt3: "!",
    opt4: "&",
    ans: "&&",
  },
  {
    question: "Q7: What is the index of the first element in an array?",
    opt1: "1",
    opt2: "-1",
    opt3: "0",
    opt4: "first",
    ans: "0",
  },
  {
    question: "Q8: Which array method can remove or insert elements at any position?",
    opt1: "splice()",
    opt2: "join()",
    opt3: "length()",
    opt4: "concat()",
    ans: "splice()",
  },
  {
    question: "Q9: Which method changes a string to capital letters?",
    opt1: "toUpperCase()",
    opt2: "upper()",
    opt3: "capitalize()",
    opt4: "toCaps()",
    ans: "toUpperCase()",
  },
  {
    question: "Q10: What does 'banana'.indexOf('n') return?",
    opt1: "1",
    opt2: "2",
    opt3: "3",
    opt4: "-1",
    ans: "2",
  },
  {
    question: "Q11: What does 'cat'.replace('c', 'b') return?",
    opt1: "cat",
    opt2: "bat",
    opt3: "bcat",
    opt4: "ctb",
    ans: "bat",
  },
  {
    question: "Q12: Math.random() returns a number...",
    opt1: "from 1 to 10",
    opt2: "from 0 up to (not including) 1",
    opt3: "from 1 to 100",
    opt4: "that is always 0.5",
    ans: "from 0 up to (not including) 1",
  },
  {
    question: "Q13: What does (3.14159).toFixed(2) return?",
    opt1: "3.14",
    opt2: "3.1",
    opt3: "3.15",
    opt4: "3",
    ans: "3.14",
  },
  {
    question: "Q14: Which Date method returns the 4-digit year?",
    opt1: "getYear()",
    opt2: "getFullYear()",
    opt3: "getYearNumber()",
    opt4: "year()",
    ans: "getFullYear()",
  },
  {
    question: "Q15: Which keyword sends a value back from a function?",
    opt1: "send",
    opt2: "return",
    opt3: "back",
    opt4: "output",
    ans: "return",
  },
  {
    question: "Q16: Which keyword stops a switch from running into the next case?",
    opt1: "stop",
    opt2: "exit",
    opt3: "break",
    opt4: "end",
    ans: "break",
  },
  {
    question: "Q17: How do you write a multi-line comment?",
    opt1: "// ... //",
    opt2: "/* ... */",
    opt3: "# ... #",
    opt4: "-- ... --",
    ans: "/* ... */",
  },
  {
    question: "Q18: Which event fires when the mouse pointer moves over an element?",
    opt1: "onmouseover",
    opt2: "onmouseclick",
    opt3: "onhover",
    opt4: "onpoint",
    ans: "onmouseover",
  },
  {
    question: "Q19: Which property reads or sets the content inside a paragraph?",
    opt1: "innerHTML",
    opt2: "outerText",
    opt3: "textBox",
    opt4: "content()",
    ans: "innerHTML",
  },
  {
    question: "Q20: Which property sets the CSS class of an element?",
    opt1: "className",
    opt2: "classList()",
    opt3: "styleClass",
    opt4: "cssName",
    ans: "className",
  },
];

var index = 0;
var score = 0;

function renderQuiz() {
  var quizContainer = document.getElementById("quizContainer");
  var selected = document.querySelector('input[name="option"]:checked');

  // check previous answer
  if (index > 0) {
    if (selected === null) {
      alert("Please select an option first");
      return;
    }
    if (selected.value === quiz[index - 1].ans) {
      score++;
    }
  }

  // quiz finished: send result to the main window and close this popup
  if (!quiz[index]) {
    window.opener.showResult(score, quiz.length);
    window.close();
    return;
  }

  // show question
  var q = quiz[index];
  var barPercent = Math.round((index / quiz.length) * 100);

  quizContainer.innerHTML = `
    <p class="small-meta">Question ${index + 1} of ${quiz.length}</p>
    <div class="progress mb-4">
      <div class="progress-bar" style="width: ${barPercent}%"></div>
    </div>
    <p class="question-text">${q.question}</p>
    <div class="options">
      <label class="option-card"><input type="radio" name="option" value="${q.opt1}"> ${q.opt1}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt2}"> ${q.opt2}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt3}"> ${q.opt3}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt4}"> ${q.opt4}</label>
    </div>
    <button id="next" class="btn btn-success w-100 mt-3" onclick="renderQuiz()">Next</button>
  `;

  // last question: change Next to Submit
  if (index === quiz.length - 1) {
    var nextBtn = document.getElementById("next");
    nextBtn.innerHTML = "Submit";
    nextBtn.classList.add("btn-danger");
  }

  index++;
}

renderQuiz();
