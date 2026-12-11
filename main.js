// ===== MAIN WINDOW (old window) =====

var quizWindow;

// Start button: open the quiz in a small popup window
function startQuiz() {
  quizWindow = window.open("quiz.html", "quizWindow", "width=480,height=720");

  // if popup blocker stops it, window.open gives null
  if (quizWindow == null) {
    alert("Popup blocked! Please allow popups and try again.");
  }
}

// The popup window calls this function when Submit is clicked
function showResult(score, total) {
  var mainContainer = document.getElementById("mainContainer");
  var percent = Math.round((score / total) * 100);

  var message = "Keep practicing, you will get there!";
  if (percent >= 80) {
    message = "Excellent work!";
  } else if (percent >= 50) {
    message = "Good job, a little more practice!";
  }

  mainContainer.innerHTML = `
    <p class="small-meta mb-1">Quiz complete</p>
    <h2 class="mb-3">Your Score is : ${score} / ${total}</h2>
    <div class="ring" style="--p: ${percent}"><span>${percent}%</span></div>
    <p class="mt-3 mb-4">${message}</p>
    <button class="btn btn-success w-100" onclick="startQuiz()">Play again</button>
  `;
}

// theme buttons (Sunset, Ocean, Dark)
var swatches = document.querySelectorAll(".swatch");
for (var i = 0; i < swatches.length; i++) {
  swatches[i].onclick = function () {
    document.documentElement.setAttribute("data-theme", this.getAttribute("data-theme"));
  };
}
