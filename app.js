let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function startWatch() {
  if (timer !== null) {
    return; // prevent multiple intervals
  }

  timer = setInterval(() => {
    seconds++;

    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }

    displayTime();
  }, 1000);
}

function stopWatch() {
  clearInterval(timer);
  timer = null;
}

function resetWatch() {
  clearInterval(timer);
  timer = null;

  seconds = 0;
  minutes = 0;
  hours = 0;

  displayTime();
}

function displayTime() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

 const displayTime= document.getElementById("displayTimer");
 displayTime.innerHTML = `${h}:${m}:${s}`;
 displayTime.style.backgroundColor="black";
 displayTime.style.color="white";
 displayTime.style.fontSize="2rem";
 displayTime.style.padding="2rem";
 displayTime.style.borderRadius="10px";

}

document.getElementById("startBtn").addEventListener("click", startWatch);
document.getElementById("stopBtn").addEventListener("click", stopWatch);
document.getElementById("resetBtn").addEventListener("click", resetWatch);

displayTime();