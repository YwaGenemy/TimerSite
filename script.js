const wind = document.getElementById('wind');
const flag = document.getElementById('flag');
const play = document.getElementById('play');
const restart = document.getElementById('restart');

const timerMain = document.getElementById('timerMain');
const timer = document.getElementById('timer');

const intervals = document.getElementById('intervals');
play.addEventListener('click', setPauseItem);
let isPlayItem = true;
function setPauseItem() {
    if (isPlayItem) {
        play.className = "bi bi-pause-circle-fill box";

        showMove();
        startMainTimer();
        startTimer();

        isPlayItem = false;
    } else {
        play.className = "bi bi-play-circle-fill box";
        stopMainTimer();
        stopTimer();

        setRestartItem();
        restart.addEventListener('click', reZero);

        isPlayItem = true;
    }
}

const inf = 1e9;
let minTime = inf ,maxTime = 0
let MM = 0, SS = 0;
let mm = 0, ss = 0;
let intervalMainId;
let intervalId;

function startMainTimer() {
    intervalMainId = setInterval(() => {
        SS += 0.01;
        if (SS >= 60) {
            MM++;
            SS %= 60;
        }
        showMainTimer();
    }, 10)
}
function stopMainTimer() {
    clearInterval(intervalMainId);
}
function showMainTimer(){
    timerMain.textContent = (MM > 9 ? MM : "0" + MM) + ":" + (SS > 10 ? SS.toFixed(2) : ("0" + SS.toFixed(2)));
}
function startTimer() {
    intervalId = setInterval(() => {
        ss += 0.01;
        if (ss >= 60) {
            mm++;
            ss %= 60;
        }
        showTimer();
    }, 10)
}
function stopTimer() {
    clearInterval(intervalId);
}
function showTimer(){
    timer.textContent = (mm > 9 ? mm : "0" + mm) + ":" + (ss > 10 ? ss.toFixed(2) : ("0" + ss.toFixed(2)));
}
function showMove() {
    flag.classList.add('goLeft');
    restart.classList.add('goRight');
    flag.style.opacity = "1";
    restart.style.opacity = "1";
}
function hiddenMove() {
    flag.classList.remove('goLeft');
    restart.classList.remove('goRight');
    flag.style.opacity = "0";
    restart.style.opacity = "0";
    restart.style.color = "grey";
    restart.style.cursor = "none";
}
function setRestartItem(){
    restart.style.color = "#4f86ec";
    restart.style.cursor = "pointer";
}
function reZero() {
    MM = 0; SS = 0; mm = 0; ss = 0;

    showMainTimer();
    showTimer();
    hiddenMove();
    hiddenIntervals();
    deleteIntervals();
}

function deleteIntervals(){
    intervalCounter = 1;
    intervals.innerHTML = "";
}

function hiddenIntervals(){
    intervals.style.opacity = "0";

    setTimeout(()=>{
        wind.classList.remove('windLeft');
    },100);
}

flag.addEventListener('click',createInterval);

let intervalCounter = 1;


function allGoDown() {
    const blocks = intervals.querySelectorAll('.interval');
    blocks.forEach(block => {
        const prev = parseFloat(block.dataset.shift || 0);
        const newShift = prev + 15 ; // высота блока + gap
        block.style.transform = `translateY(${newShift}px)`;
        block.dataset.shift = newShift;
    });
}

function isMinMax(interval){
    let mmss = mm * 60 + ss;
    if(mmss < minTime){
        minTime = mmss;
        interval.style.color = "springgreen";
        interval.innerHTML += '\u00a0';
        interval.innerHTML += "<h1 style = 'color: gray' > Min <\h>";
    }
    else if(mmss > maxTime){
        maxTime = mmss;
        interval.style.color = "orangered";
        interval.innerHTML += '\u00A0';
        interval.innerHTML += "<h1 style = 'color:gray'>  Max</h1>";
    }
}


function createInterval(){

    allGoDown();

    wind.classList.add('windLeft');
    setTimeout(()=>{
        intervals.style.opacity = "1";
    },200);

    const interval = document.createElement('div');
    interval.classList.add('interval');

    const flagItem = document.createElement('i');
    flagItem.classList.add('bi','bi-flag-fill','box');
    flagItem.style.color = 'gray';

    const number = document.createElement('span');
    number.style.color = 'gray';
    number.textContent = intervalCounter;

    interval.append(flagItem);
    let timeText = "\u00A0\u00A0" + number.textContent + "\u00A0\u00A0" + (mm > 9 ? mm : "0" + mm) + ":" + (ss > 10 ? ss.toFixed(2) : ("0" + ss.toFixed(2)));
    intervalCounter++;


    interval.append(timeText);

    isMinMax(interval);

    intervals.prepend(interval);

    requestAnimationFrame(()=>{
        interval.style.opacity = "1";
    });

    restartTimer();
}

function restartTimer(){
    mm = 0;
    ss = 0;
}

