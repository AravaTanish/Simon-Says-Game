let game = [];
let user = [];
let btns = ["color1", "color2", "color3", "color4"];

let start = false;
let level = 0;

let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");
let highScore = level;

document.addEventListener("keypress", function() {
    if(start == false) {
        start = true;
        console.log("Game Started");
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 200);
}

function userFlash(btn) {
    btn.classList.add("user-flash");
    setTimeout(function() {
        btn.classList.remove("user-flash");
    }, 200);
}

function levelUp() {
    user = [];
    level++;
    h2.innerText = `Level ${level}`;
    let idx = Math.floor(Math.random() * 3);
    let randomColor = btns[idx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    game.push(randomColor);
    gameFlash(randomBtn);
}

function checkAns(idx) {
    if(user[idx] === game[idx]) {
        if(user.length == game.length) {
            setTimeout(levelUp, 500);
        }
    }
    else {
        h2.innerHTML = `Game Over! Your Score was <b>${level - 1}</b> <br> Press any key to restart...`;
        highScore = Math.max(highScore, level - 1);
        h3.innerHTML = `Highest Score is : <b>${highScore}</b>`;
        reset();
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn); 

    let userColor = btn.getAttribute("id");
    user.push(userColor);

    checkAns(user.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    start = false;
    user = [];
    game = [];
    level = 0;
}