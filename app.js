// ===== Quiz running inside the POPUP window =====

// theme passed from main window (?theme=ocean)
var params = new URLSearchParams(window.location.search);
var startTheme = params.get("theme");
if (startTheme) {
  document.documentElement.setAttribute("data-theme", startTheme);
}

// helpers
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// pick random questions from the bank, shuffle options too
var quiz = shuffle(questionBank).slice(0, QUESTIONS_PER_QUIZ).map(function (q) {
  var opts = shuffle([q.opt1, q.opt2, q.opt3, q.opt4]);
  return { question: q.question, opts: opts, ans: q.ans };
});

var index = 0;
var score = 0;
var letters = ["A", "B", "C", "D"];

function showQuestion() {
  var quizContainer = document.getElementById("quizContainer");
  var q = quiz[index];
  var barPercent = Math.round((index / quiz.length) * 100);

  var optionsHtml = "";
  for (var i = 0; i < q.opts.length; i++) {
    optionsHtml +=
      '<label class="option-card">' +
      '<input type="radio" name="option" value="' + esc(q.opts[i]) + '">' +
      '<span class="letter">' + letters[i] + "</span>" +
      "<span>" + esc(q.opts[i]) + "</span></label>";
  }

  quizContainer.innerHTML =
    '<p class="small-meta">Question ' + (index + 1) + " of " + quiz.length + "</p>" +
    '<div class="progress mb-4"><div class="progress-bar" style="width: ' + barPercent + '%"></div></div>' +
    '<p class="question-text">' + esc(q.question) + "</p>" +
    '<div class="options">' + optionsHtml + "</div>" +
    '<p class="warn" id="warn"></p>' +
    '<button id="next" class="btn btn-success w-100 mt-2" onclick="nextQuestion()">Next</button>';

  // last question: Next becomes Submit
  if (index === quiz.length - 1) {
    var nextBtn = document.getElementById("next");
    nextBtn.innerHTML = "Submit";
    nextBtn.classList.remove("btn-success");
    nextBtn.classList.add("btn-danger");
  }
}

function nextQuestion() {
  var selected = document.querySelector('input[name="option"]:checked');

  if (selected === null) {
    document.getElementById("warn").innerHTML = "Please select an option first";
    var card = document.getElementById("quizContainer");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    return;
  }

  if (selected.value === quiz[index].ans) {
    score++;
  }
  index++;

  if (index < quiz.length) {
    showQuestion();
  } else {
    submitQuiz();
  }
}

// send result to the OLD (main) window and close this popup
function submitQuiz() {
  var container = document.getElementById("quizContainer");

  if (window.opener && !window.opener.closed) {
    window.opener.postMessage(
      { type: "quizResult", score: score, total: quiz.length },
      "*"
    );
    container.innerHTML =
      '<div class="text-center"><h2 class="mb-2">Submitted!</h2>' +
      '<p class="mb-0">Your result is shown in the main window.<br>This window will close...</p></div>';
    window.setTimeout(function () { window.close(); }, 700);
  } else {
    // main window is gone - show the result right here instead
    var percent = Math.round((score / quiz.length) * 100);
    container.innerHTML =
      '<div class="text-center"><h2 class="mb-3">Your Score is : ' + score + " / " + quiz.length + "</h2>" +
      '<div class="ring" style="--p: ' + percent + '"><span>' + percent + "%</span></div>" +
      '<p class="mt-3 mb-0">The main window was closed, so the result is shown here.</p></div>';
  }
}

// theme buttons
var swatches = document.querySelectorAll(".swatch");
for (var i = 0; i < swatches.length; i++) {
  swatches[i].onclick = function () {
    document.documentElement.setAttribute("data-theme", this.getAttribute("data-theme"));
  };
}

showQuestion();
