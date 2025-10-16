let cancelId;
let startTime;
let savedTime = 0
const countdown = 25 * 60000
const timerMilliseconds = document.querySelector('.timer__milliseconds')
const timerSeconds = document.querySelector('.timer__seconds')
const timerMinutes = document.querySelector('.timer__minutes')
const startButton = document.querySelector('.stopwatch__start')
const stopButton = document.querySelector('.stopwatch__stop')
const resetButton = document.querySelector('.stopwatch__reset')

function startTimer() {
    startButton.disabled = true
    stopButton.disabled = false
    resetButton.disabled = false
    startTime = Date.now()
    cancelId = setInterval(updateTimer, 1000 / 60)
}

function stopTimer() {
    startButton.disabled = false
    stopButton.disabled = true
    savedTime += Date.now() - startTime
    clearInterval(cancelId)
}

function resetTimer() {
    startTime = Date.now()
    savedTime = 0

    timerMilliseconds.innerHTML = '000'
    timerSeconds.innerHTML = '00'
    timerMinutes.innerHTML = '25'
}

function updateTimer() {
    let millisecondsElapsed = Date.now() - startTime + savedTime

    let timeLeft = countdown - millisecondsElapsed
    if (timeLeft < 0) {
        timeLeft = 0
        clearInterval(cancelId)
        cancelId = null
    }
    let secondsLeft = timeLeft / 1000
    let minutesLeft = timeLeft / 60000

    let millisecondsText = timeLeft % 1000
    timerMilliseconds.innerHTML = millisecondsText
    timerSeconds.innerHTML = String(Math.floor(secondsLeft) % 60).padStart(2, '0')
    timerMinutes.innerHTML = String(Math.floor(minutesLeft)).padStart(2, '0')
    // if (cancelId) {
    //     // cancelId = requestAnimationFrame(updateTimer)
    // }
}




// function startTimer() {

// }

// function stopTimer() {

// }

// function resetTimer() {

// }


// let running = false
// let startTime = 0
// let intervalId;
// let elapsed = 0;
// let time = 0;

// function updateDisplay() {
//     time = (25 * 60000) - (Date.now() - startTime)

//     let milliseconds = String(Math.floor(time % 1000)).padStart(3, '0')
//     let seconds = String(Math.floor((time / 1000) % 60)).padStart(2, '0')
//     let minutes = String(Math.floor(time / 60000)).padStart(2, '0')

//     document.querySelector('.timer__milliseconds').textContent = `${milliseconds}`
//     document.querySelector('.timer__seconds').textContent = `${seconds}`
//     document.querySelector('.timer__minutes').textContent = `${minutes}`
// }

// function startTimer() {
//     if (running === true) return;
//     running = true
//     intervalId = setInterval(updateDisplay, 100)
//     startTime = startTime + Date.now() - elapsed
// }

// function stopTimer() {
//     if (running === false) return;
//     running = false
//     clearInterval(intervalId)
//     intervalId = null
//     elapsed = Date.now()
// }

// function resetTimer() {
//     time = 0
//     startTime = 0
//     elapsed = 0
    
//     document.querySelector('.timer__minutes').textContent = '25'
//     document.querySelector('.timer__seconds').textContent = '00'
//     document.querySelector('.timer__milliseconds').textContent = '000'
// }