
const gameArea = document.getElementById("gameArea");
const road = document.getElementById("road");
const playerCar = document.getElementById("playerCar");

const scoreElement = document.getElementById("score");
const bestElement = document.getElementById("best");

const gameMessage = document.getElementById("gameMessage");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const startButton = document.getElementById("startButton");

const leftButton = document.getElementById("leftButton");
const rightButton = document.getElementById("rightButton");

let playerLane = 1;
let score = 0;
let best = Number(localStorage.getItem("neonDriveBest")) || 0;

let enemies = [];
let gameRunning = false;
let gamePaused = false;
let animationId;
let lastSpawn = 0;
let lastFrame = 0;
let roadOffset = 0;

bestElement.textContent = best;

function movePlayer(direction) {
    if (!gameRunning || gamePaused) return;

    playerLane += direction;
    playerLane = Math.max(0, Math.min(2, playerLane));

    playerCar.style.left =
        `calc(${playerLane * 33.333 + 16.666}% - 24px)`;
}

function createEnemy() {
    const enemy = document.createElement("div");

    enemy.className = "enemy-car";

    const lane = Math.floor(Math.random() * 3);

    enemy.style.left =
        `calc(${lane * 33.333 + 16.666}% - 24px)`;

    enemy.style.top = "-100px";

    road.appendChild(enemy);

    enemies.push({
        element: enemy,
        lane: lane,
        y: -100,
        passed: false
    });
}

function checkCollision(enemy) {
    const playerTop = playerCar.offsetTop;
    const playerBottom = playerTop + playerCar.offsetHeight;

    const enemyTop = enemy.y;
    const enemyBottom = enemy.y + enemy.element.offsetHeight;

    return (
        enemy.lane === playerLane &&
        playerBottom > enemyTop + 10 &&
        playerTop < enemyBottom - 10
    );
}

function updateGame(timestamp) {
    if (!gameRunning || gamePaused) return;

    const delta = Math.min((timestamp - lastFrame) / 16.67, 2);
    lastFrame = timestamp;

    roadOffset += 5 * delta;
    road.style.backgroundPositionY = `${roadOffset}px`;

    const spawnInterval = Math.max(450, 1100 - score * 8);

    if (timestamp - lastSpawn > spawnInterval) {
        createEnemy();
        lastSpawn = timestamp;
    }

    const speed = 4 + Math.min(score * 0.04, 5);

    enemies.forEach((enemy) => {
        enemy.y += speed * delta;
        enemy.element.style.top = `${enemy.y}px`;

        if (checkCollision(enemy)) {
            endGame();
            return;
        }

        if (!enemy.passed && enemy.y > playerCar.offsetTop + 85) {
            enemy.passed = true;
            score++;
            scoreElement.textContent = score;
        }
    });

    enemies = enemies.filter((enemy) => {
        if (enemy.y > gameArea.clientHeight) {
            enemy.element.remove();
            return false;
        }

        return true;
    });

    if (gameRunning) {
        animationId = requestAnimationFrame(updateGame);
    }
}

function startGame() {
    cancelAnimationFrame(animationId);

    enemies.forEach((enemy) => enemy.element.remove());
    enemies = [];

    score = 0;
    playerLane = 1;
    roadOffset = 0;

    scoreElement.textContent = score;

    playerCar.style.left = "calc(50% - 24px)";

    gameRunning = true;
    gamePaused = false;

    gameMessage.classList.add("hidden");

    startButton.textContent = "RESTART GAME";

    lastSpawn = performance.now();
    lastFrame = performance.now();

    animationId = requestAnimationFrame(updateGame);
}

function endGame() {
    gameRunning = false;
    cancelAnimationFrame(animationId);

    if (score > best) {
        best = score;
        localStorage.setItem("neonDriveBest", best);
        bestElement.textContent = best;
    }

    messageTitle.textContent = "GAME OVER!";
    messageText.textContent = `Your final score: ${score}`;

    startButton.textContent = "PLAY AGAIN";

    gameMessage.classList.remove("hidden");
}

function togglePause() {
    if (!gameRunning) return;

    gamePaused = !gamePaused;

    if (gamePaused) {
        messageTitle.textContent = "PAUSED";
        messageText.textContent = "Take a break!";
        startButton.textContent = "RESUME GAME";
        gameMessage.classList.remove("hidden");
    } else {
        gameMessage.classList.add("hidden");
        lastFrame = performance.now();
        lastSpawn = performance.now();
        animationId = requestAnimationFrame(updateGame);
    }
}

startButton.addEventListener("click", () => {
    if (gamePaused) {
        togglePause();
    } else {
        startGame();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        movePlayer(-1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        movePlayer(1);
    }

    if (event.code === "Space") {
        event.preventDefault();
        togglePause();
    }
});

leftButton.addEventListener("click", () => movePlayer(-1));
rightButton.addEventListener("click", () => movePlayer(1));
