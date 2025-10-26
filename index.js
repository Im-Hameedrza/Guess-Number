const inputNumber = document.getElementById("input-number");
const submitBtn = document.getElementById("submit-btn");
const firstPart = document.getElementById("first-part");
const secondtPart = document.getElementById("second-part");
const startBtn = document.getElementById("start-btn");
const showResult = document.getElementById("show-result");
let showTries = document.getElementById("show-tries");
const divTries = document.getElementById("div-Tries");
const playAgain = document.createElement("button");
playAgain.textContent = "Play Again";
playAgain.className = "play-again";

let randomNumber;

const makeNumber = function () {
  randomNumber = Math.round(Math.random() * 100);
};

startBtn.addEventListener("click", () => {
  secondtPart.style.display = "block";
  firstPart.style.display = "none";

  makeNumber();
});

let tries = 0;
const increseTries = function () {
  tries++;
};

const updateTries = function () {
  showTries.innerHTML = tries;
};

submitBtn.addEventListener("click", () => {
  if (inputNumber.value > randomNumber) {
    showResult.textContent = "Number You Chose is Bigger than the Answer";
  } else if (inputNumber.value < randomNumber) {
    showResult.textContent = "Number You Chose Is Smaller Than the Answer";
  } else if (Number(inputNumber.value) === randomNumber) {
    showResult.textContent = `Congradulations, You chose correct number. Your Tries is ${
      tries + 1
    }`;
    inputNumber.disabled = true;
    submitBtn.disabled = true;
    divTries.style.display = "none";
    secondtPart.appendChild(playAgain);
  }

  increseTries();
  updateTries();
});

playAgain.addEventListener("click", () => {
  location.reload();
});
