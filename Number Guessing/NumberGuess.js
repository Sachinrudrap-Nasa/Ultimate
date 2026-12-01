const minnum = 1;
const maxnum = 100;
const answer = Math.floor(Math.random() * (maxnum - minnum + 1)) + minnum;
let attempts = 0;
let guess;
let running = true;
console.log(answer);
function checkGuess() {
    guess = document.getElementById("guessInput").value;
    attempts++;
    if (guess < answer) {
        document.getElementById("message").textContent = "Too low!";
        setTimeout(clearInput, 500);
    } else if (guess > answer) {
        document.getElementById("message").textContent = "Too high!";
        setTimeout(clearInput, 500);
    } else {
        document.getElementById("message").textContent = `Correct! It took you ${attempts} attempts.`;
        running = false;
    }
    function clearInput() {
        document.getElementById("guessInput").value = "";
        setTimeout(() => {
            document.getElementById("message").textContent = "";
        }, 500);
    }
}
document.getElementById("guessInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault(); // optional, to stop default form submission
    document.getElementById("submitBtn").click(); // trigger button
  }
});
document.getElementById("guessInput").addEventListener("keypress", function(event) {
  if (event.key === "r") {
    event.preventDefault(); // optional, to stop default form submission
    document.getElementById("resetBtn").click(); // trigger button
  }
});
function Reset() {
    location.reload();
}