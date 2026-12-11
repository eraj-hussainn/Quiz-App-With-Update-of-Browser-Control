// ===== MAIN (old) window: start screen + result screen =====

var mainContainer = document.getElementById("mainContainer");
var quizWindow = null;
var checker = null;
var gotResult = false;

function showStart(message) {
  mainContainer.innerHTML =
    '<div class="text-center">' +
    '<p class="small-meta mb-1">A Smarter Way to Learn JavaScript</p>' +
    '<h2 class="mb-3" style="font-weight:700">Ready to test yourself?</h2>' +
    '<ul class="start-list">' +
    "<li>" + QUESTIONS_PER_QUIZ + " random questions from chapters 1 - 81</li>" +
    "<li>The quiz opens in a <b>popup window</b></li>" +
    "<li>Click <b>Submit</b> and your result appears here</li></ul>" +
    '<button id="startBtn" class="btn btn-accent w-100" onclick="startQuiz()">Start Quiz</button>' +
    '<p class="status-msg" id="statusMsg">' + (message || "") + "</p>" +
    "</div>";
}

function startQuiz() {
  var theme = document.documentElement.getAttribute("data-theme");
  var w = 480, h = 720;
  var left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
  var top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
  var features = "popup=yes,width=" + w + ",height=" + h + ",left=" + left + ",top=" + top + ",resizable=yes,scrollbars=yes";

  gotResult = false;
  quizWindow = window.open("quiz.html?theme=" + encodeURIComponent(theme), "jsQuizWindow", features);

  // popup blocker check
  if (!quizWindow || quizWindow.closed || typeof quizWindow.closed === "undefined") {
    document.getElementById("statusMsg").innerHTML =
      "Popup was blocked. Please allow popups for this page and try again.";
    return;
  }

  quizWindow.focus();
  var btn = document.getElementById("startBtn");
  btn.disabled = true;
  btn.innerHTML = "Quiz is open in the popup window...";

  // if the user closes the popup without submitting, bring the button back
  clearInterval(checker);
  checker = setInterval(function () {
    if (quizWindow.closed) {
      clearInterval(checker);
      if (!gotResult) {
        showStart("The quiz window was closed before you submitted.");
      }
    }
  }, 500);
}

// result arrives from the popup
window.addEventListener("message", function (e) {
  if (!e.data || e.data.type !== "quizResult") return;
  gotResult = true;
  clearInterval(checker);
  showResult(e.data.score, e.data.total);
  window.focus();
});

function showResult(score, total) {
  var percent = Math.round((score / total) * 100);
  var message = "Keep practicing, you will get there!";
  if (percent >= 80) {
    message = "Excellent work!";
  } else if (percent >= 50) {
    message = "Good job, a little more practice!";
  }

  mainContainer.innerHTML =
    '<div class="text-center result">' +
    '<p class="small-meta mb-1">Quiz complete</p>' +
    '<h2 class="mb-3">Your Score is : ' + score + " / " + total + "</h2>" +
    '<div class="ring" style="--p: ' + percent + '"><span>' + percent + "%</span></div>" +
    '<p class="mt-3 mb-4">' + message + "</p>" +
    '<button class="btn btn-success w-100" onclick="startQuiz()">Play again</button>' +
    '<p class="status-msg" id="statusMsg"></p>' +
    "</div>";
}

// theme buttons
var swatches = document.querySelectorAll(".swatch");
for (var i = 0; i < swatches.length; i++) {
  swatches[i].onclick = function () {
    document.documentElement.setAttribute("data-theme", this.getAttribute("data-theme"));
  };
}

showStart();
