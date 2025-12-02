console.log("Script loaded");

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');

const TILE_SIZE = 32;
const ROWS = 15;
const COLS = 15;
const PACMAN_SPEED = 2.5;
let ghostSpeed = 2.0;
const CORNER_TOLERANCE = 5;

canvas.width = COLS * TILE_SIZE;
canvas.height = ROWS * TILE_SIZE;

let score = 0;
let level = 1;
let gameRunning = true;
let isGameOver = false;
let lastTime = 0;
let ghostsScared = false;
let scaredTimer = null;
let scaredEndTime = 0;

// 1 = Wall, 0 = Dot, 2 = Empty, 3 = Power Pellet
// 4 = Ghost House (Empty, no dots)
let MAP = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 3, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 3, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 2, 1, 1, 0, 1, 1, 0, 1], // Row 5: Gate at (7,5) is 2 (Empty)
    [1, 0, 1, 1, 0, 1, 2, 2, 2, 1, 0, 1, 1, 0, 1], // Row 6: House
    [1, 0, 0, 0, 0, 1, 2, 2, 2, 1, 0, 0, 0, 0, 1], // Row 7: House
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

// Backup of initial map for resets
const INITIAL_MAP = JSON.parse(JSON.stringify(MAP));

class Pacman
{
    constructor(x, y)
    {
        this.x = x;
        this.y = y;
        this.size = 30;
        this.dx = 0;
        this.dy = 0;
        this.nextDx = 0;
        this.nextDy = 0;
    }

    update(deltaTime)
    {
        if (!gameRunning || isGameOver) return;

        const timeFactor = deltaTime / 16.66;
        const moveStep = PACMAN_SPEED * timeFactor;

        // Input Buffering & Cornering Assist Logic
        if (this.nextDx !== 0 || this.nextDy !== 0)
        {
            let canTurn = false;
            let snapX = this.x;
            let snapY = this.y;

            const centerX = this.x + this.size / 2;
            const centerY = this.y + this.size / 2;

            const col = Math.floor(centerX / TILE_SIZE);
            const row = Math.floor(centerY / TILE_SIZE);

            const tileCenterX = col * TILE_SIZE + TILE_SIZE / 2;
            const tileCenterY = row * TILE_SIZE + TILE_SIZE / 2;

            const offsetX = centerX - tileCenterX;
            const offsetY = centerY - tileCenterY;

            if (this.nextDx !== 0)
            {
                if (Math.abs(offsetY) <= CORNER_TOLERANCE)
                {
                    const potentialY = row * TILE_SIZE + (TILE_SIZE - this.size) / 2;
                    if (!this.checkCollision(this.x + this.nextDx * moveStep, potentialY))
                    {
                        canTurn = true;
                        snapY = potentialY;
                    }
                }
            }
            else if (this.nextDy !== 0)
            {
                if (Math.abs(offsetX) <= CORNER_TOLERANCE)
                {
                    const potentialX = col * TILE_SIZE + (TILE_SIZE - this.size) / 2;
                    if (!this.checkCollision(potentialX, this.y + this.nextDy * moveStep))
                    {
                        canTurn = true;
                        snapX = potentialX;
                    }
                }
            }

            if (canTurn)
            {
                this.x = snapX;
                this.y = snapY;
                this.dx = this.nextDx;
                this.dy = this.nextDy;
                this.nextDx = 0;
                this.nextDy = 0;
            }
        }

        const moveX = this.dx * moveStep;
        const moveY = this.dy * moveStep;

        if (!this.checkCollision(this.x + moveX, this.y + moveY))
        {
            this.x += moveX;
            this.y += moveY;
        } else
        {
            this.dx = 0;
            this.dy = 0;
        }

        this.checkEat();
    }

    checkCollision(x, y)
    {
        const left = x;
        const right = x + this.size - 0.1;
        const top = y;
        const bottom = y + this.size - 0.1;

        const leftCol = Math.floor(left / TILE_SIZE);
        const rightCol = Math.floor(right / TILE_SIZE);
        const topRow = Math.floor(top / TILE_SIZE);
        const bottomRow = Math.floor(bottom / TILE_SIZE);

        if (this.isWall(topRow, leftCol) ||
            this.isWall(topRow, rightCol) ||
            this.isWall(bottomRow, leftCol) ||
            this.isWall(bottomRow, rightCol))
        {
            return true;
        }
        return false;
    }

    isWall(row, col)
    {
        return row >= 0 && row < ROWS && col >= 0 && col < COLS && MAP[row][col] === 1;
    }

    checkEat()
    {
        const centerX = this.x + this.size / 2;
        const centerY = this.y + this.size / 2;

        const col = Math.floor(centerX / TILE_SIZE);
        const row = Math.floor(centerY / TILE_SIZE);

        if (MAP[row][col] === 0 || MAP[row][col] === 3)
        {
            const tileCenterX = col * TILE_SIZE + TILE_SIZE / 2;
            const tileCenterY = row * TILE_SIZE + TILE_SIZE / 2;

            const dist = Math.hypot(centerX - tileCenterX, centerY - tileCenterY);

            if (dist < 10)
            {
                if (MAP[row][col] === 3)
                {
                    // Power Pellet
                    score += 50;
                    activatePowerMode();
                } else
                {
                    // Normal Dot
                    score += 10;
                }

                MAP[row][col] = 2;
                scoreElement.textContent = score;
                checkWinCondition();
            }
        }
    }

    draw()
    {
        ctx.fillStyle = 'yellow';
        ctx.fillRect(Math.round(this.x), Math.round(this.y), this.size, this.size);
    }
}

class Ghost
{
    constructor(x, y, color)
    {
        this.startX = x;
        this.startY = y;
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = 24;
        this.dx = 0;
        this.dy = 0;
        this.lastDecisionTile = { r: -1, c: -1 };
        this.isDead = false;
        this.deadTimer = 0;

        // Initial direction logic
        // If in ghost house (rows 6-7, cols 6-8), try to move UP first
        const row = Math.floor((this.y + this.size / 2) / TILE_SIZE);
        if (row >= 6 && row <= 7)
        {
            this.dx = 0;
            this.dy = -1; // Move UP
        } else
        {
            this.chooseDirection();
        }
    }

    update(deltaTime)
    {
        if (!gameRunning || isGameOver) return;

        if (this.isDead)
        {
            this.deadTimer -= deltaTime;
            if (this.deadTimer <= 0)
            {
                this.isDead = false;
                this.x = this.startX;
                this.y = this.startY;
                // Respawn logic: Move UP
                this.dx = 0;
                this.dy = -1;
            }
            return; // Don't move while dead
        }

        const timeFactor = deltaTime / 16.66;
        let currentSpeed = ghostSpeed;
        if (ghostsScared) currentSpeed *= 0.5;

        const moveStep = currentSpeed * timeFactor;

        // Move
        const moveX = this.dx * moveStep;
        const moveY = this.dy * moveStep;

        // Check wall collision
        if (this.checkCollision(this.x + moveX, this.y + moveY))
        {
            // Hit wall: Snap and choose new direction
            const col = Math.round(this.x / TILE_SIZE);
            const row = Math.round(this.y / TILE_SIZE);
            this.x = col * TILE_SIZE + (TILE_SIZE - this.size) / 2;
            this.y = row * TILE_SIZE + (TILE_SIZE - this.size) / 2;

            this.chooseDirection();
        } else
        {
            this.x += moveX;
            this.y += moveY;

            // Intersection Logic
            const centerX = this.x + this.size / 2;
            const centerY = this.y + this.size / 2;
            const col = Math.floor(centerX / TILE_SIZE);
            const row = Math.floor(centerY / TILE_SIZE);
            const tileCenterX = col * TILE_SIZE + TILE_SIZE / 2;
            const tileCenterY = row * TILE_SIZE + TILE_SIZE / 2;

            // Only check if we are in a NEW tile or haven't decided for this tile yet
            if (row !== this.lastDecisionTile.r || col !== this.lastDecisionTile.c)
            {
                // Check if close to center
                if (Math.abs(centerX - tileCenterX) < 3 && Math.abs(centerY - tileCenterY) < 3)
                {
                    if (this.isIntersection(row, col))
                    {
                        // Snap to center
                        this.x = col * TILE_SIZE + (TILE_SIZE - this.size) / 2;
                        this.y = row * TILE_SIZE + (TILE_SIZE - this.size) / 2;

                        this.chooseDirection();
                        this.lastDecisionTile = { r: row, c: col };
                    }
                }
            }
        }
    }

    isIntersection(row, col)
    {
        let exits = 0;
        if (!this.isWall(row - 1, col)) exits++;
        if (!this.isWall(row + 1, col)) exits++;
        if (!this.isWall(row, col - 1)) exits++;
        if (!this.isWall(row, col + 1)) exits++;

        if (exits > 2) return true;

        if (exits === 2)
        {
            const up = !this.isWall(row - 1, col);
            const down = !this.isWall(row + 1, col);
            const left = !this.isWall(row, col - 1);
            const right = !this.isWall(row, col + 1);

            if ((up && down) || (left && right))
            {
                return false; // Corridor
            }
            return true; // Corner
        }
        return false;
    }

    chooseDirection()
    {
        const row = Math.floor((this.y + this.size / 2) / TILE_SIZE);
        const col = Math.floor((this.x + this.size / 2) / TILE_SIZE);

        const validDirs = [];

        if (!this.isWall(row - 1, col)) validDirs.push({ dx: 0, dy: -1 });
        if (!this.isWall(row + 1, col)) validDirs.push({ dx: 0, dy: 1 });
        if (!this.isWall(row, col - 1)) validDirs.push({ dx: -1, dy: 0 });
        if (!this.isWall(row, col + 1)) validDirs.push({ dx: 1, dy: 0 });

        if (validDirs.length > 0)
        {
            let choice;

            if (ghostsScared)
            {
                // Flee logic
                let bestDir = null;
                let maxDist = -1;

                let candidates = validDirs;
                if (validDirs.length > 1)
                {
                    candidates = validDirs.filter(d => !(d.dx === -this.dx && d.dy === -this.dy));
                }
                if (candidates.length === 0) candidates = validDirs;

                for (const dir of candidates)
                {
                    const nextRow = row + dir.dy;
                    const nextCol = col + dir.dx;
                    const dist = Math.hypot(nextCol * TILE_SIZE - player.x, nextRow * TILE_SIZE - player.y);
                    if (dist > maxDist)
                    {
                        maxDist = dist;
                        bestDir = dir;
                    }
                }
                choice = bestDir || candidates[0];

            } else
            {
                // Normal Random Walker
                if (validDirs.length > 1)
                {
                    const filtered = validDirs.filter(d => !(d.dx === -this.dx && d.dy === -this.dy));
                    if (filtered.length > 0)
                    {
                        choice = filtered[Math.floor(Math.random() * filtered.length)];
                    } else
                    {
                        choice = validDirs[0];
                    }
                } else
                {
                    choice = validDirs[0];
                }
            }

            if (choice)
            {
                this.dx = choice.dx;
                this.dy = choice.dy;
            }
        } else
        {
            this.dx = 0;
            this.dy = 0;
        }
    }

    checkCollision(x, y)
    {
        const left = x;
        const right = x + this.size - 0.1;
        const top = y;
        const bottom = y + this.size - 0.1;

        const leftCol = Math.floor(left / TILE_SIZE);
        const rightCol = Math.floor(right / TILE_SIZE);
        const topRow = Math.floor(top / TILE_SIZE);
        const bottomRow = Math.floor(bottom / TILE_SIZE);

        if (this.isWall(topRow, leftCol) ||
            this.isWall(topRow, rightCol) ||
            this.isWall(bottomRow, leftCol) ||
            this.isWall(bottomRow, rightCol))
        {
            return true;
        }
        return false;
    }

    isWall(row, col)
    {
        return row >= 0 && row < ROWS && col >= 0 && col < COLS && MAP[row][col] === 1;
    }

    draw()
    {
        if (this.isDead) return;

        if (ghostsScared)
        {
            const remainingTime = scaredEndTime - Date.now();
            if (remainingTime < 3000 && Math.floor(Date.now() / 200) % 2 === 0)
            {
                ctx.fillStyle = 'white';
            } else
            {
                ctx.fillStyle = 'blue';
            }
        } else
        {
            ctx.fillStyle = this.color;
        }
        ctx.fillRect(Math.round(this.x), Math.round(this.y), this.size, this.size);
    }
}

function activatePowerMode()
{
    ghostsScared = true;
    scaredEndTime = Date.now() + 10000;

    ghosts.forEach(g =>
    {
        g.dx = -g.dx;
        g.dy = -g.dy;
    });

    if (scaredTimer) clearTimeout(scaredTimer);
    scaredTimer = setTimeout(() =>
    {
        ghostsScared = false;
    }, 10000);
}

function checkWinCondition()
{
    let dotsRemaining = 0;
    for (let row = 0; row < ROWS; row++)
    {
        for (let col = 0; col < COLS; col++)
        {
            if (MAP[row][col] === 0 || MAP[row][col] === 3)
            {
                dotsRemaining++;
            }
        }
    }

    if (dotsRemaining === 0)
    {
        gameRunning = false;
        setTimeout(() =>
        {
            alert("¡Nivel Completado!");
            nextLevel();
        }, 100);
    }
}

function nextLevel()
{
    level++;
    levelElement.textContent = level;
    ghostSpeed *= 1.05;

    MAP = JSON.parse(JSON.stringify(INITIAL_MAP));

    resetPositions();

    gameRunning = true;
    requestAnimationFrame(gameLoop);
}

function resetPositions()
{
    const offset = (TILE_SIZE - 30) / 2;
    // Pacman Spawn: Bottom Center (Row 13, Col 7)
    player.x = 7 * TILE_SIZE + offset;
    player.y = 13 * TILE_SIZE + offset;
    player.dx = 0;
    player.dy = 0;
    player.nextDx = 0;
    player.nextDy = 0;

    // Reset Ghosts
    ghosts.forEach((g, index) =>
    {
        // Re-assign start positions based on index
        if (index === 0)
        { // Red - Outside Gate
            g.x = 7 * TILE_SIZE + offset;
            g.y = 5 * TILE_SIZE + offset;
        } else if (index === 1)
        { // Pink - Inside Left
            g.x = 6 * TILE_SIZE + offset;
            g.y = 7 * TILE_SIZE + offset;
        } else if (index === 2)
        { // Cyan - Inside Center
            g.x = 7 * TILE_SIZE + offset;
            g.y = 7 * TILE_SIZE + offset;
        } else
        { // Orange - Inside Right
            g.x = 8 * TILE_SIZE + offset;
            g.y = 7 * TILE_SIZE + offset;
        }

        g.startX = g.x;
        g.startY = g.y;
        g.isDead = false;

        // Force initial direction UP for all to exit house
        g.dx = 0;
        g.dy = -1;
    });
}

function checkLoseCondition()
{
    for (const ghost of ghosts)
    {
        if (ghost.isDead) continue;

        if (player.x < ghost.x + ghost.size &&
            player.x + player.size > ghost.x &&
            player.y < ghost.y + ghost.size &&
            player.y + player.size > ghost.y)
        {

            if (ghostsScared)
            {
                score += 200;
                scoreElement.textContent = score;
                ghost.isDead = true;
                ghost.deadTimer = 5000;
                ghost.x = ghost.startX;
                ghost.y = ghost.startY;
            } else
            {
                console.log("Collision detected!");
                isGameOver = true;
                gameRunning = false;

                ctx.fillStyle = 'white';
                ctx.font = '48px serif';
                ctx.textAlign = 'center';
                ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);

                setTimeout(() =>
                {
                    alert("GAME OVER");
                }, 100);
                return;
            }
        }
    }
}

const offset = (TILE_SIZE - 30) / 2;
// Pacman Spawn: Bottom Center (Row 13, Col 7)
const player = new Pacman(7 * TILE_SIZE + offset, 13 * TILE_SIZE + offset);

// Ghosts
// Red: Outside Gate (7, 5)
// Pink: Inside (6, 7)
// Cyan: Inside (7, 7)
// Orange: Inside (8, 7)
const ghosts = [
    new Ghost(7 * TILE_SIZE + offset, 5 * TILE_SIZE + offset, 'red'),
    new Ghost(6 * TILE_SIZE + offset, 7 * TILE_SIZE + offset, 'pink'),
    new Ghost(7 * TILE_SIZE + offset, 7 * TILE_SIZE + offset, 'cyan'),
    new Ghost(8 * TILE_SIZE + offset, 7 * TILE_SIZE + offset, 'orange')
];

const keys = {};

window.addEventListener('keydown', (e) =>
{
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1)
    {
        e.preventDefault();
    }
    keys[e.key] = true;
    handleInput(e.key);
});

window.addEventListener('keyup', (e) =>
{
    keys[e.key] = false;
});

function handleInput(key)
{
    if (key === 'ArrowUp')
    {
        player.nextDx = 0;
        player.nextDy = -1;
    } else if (key === 'ArrowDown')
    {
        player.nextDx = 0;
        player.nextDy = 1;
    } else if (key === 'ArrowLeft')
    {
        player.nextDx = -1;
        player.nextDy = 0;
    } else if (key === 'ArrowRight')
    {
        player.nextDx = 1;
        player.nextDy = 0;
    }
}

function drawMap()
{
    for (let row = 0; row < ROWS; row++)
    {
        for (let col = 0; col < COLS; col++)
        {
            if (MAP[row][col] === 1)
            {
                ctx.fillStyle = 'blue';
                ctx.fillRect(col * TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            } else if (MAP[row][col] === 0)
            {
                ctx.fillStyle = 'salmon';
                ctx.beginPath();
                ctx.arc(
                    col * TILE_SIZE + TILE_SIZE / 2,
                    row * TILE_SIZE + TILE_SIZE / 2,
                    3,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            } else if (MAP[row][col] === 3)
            {
                ctx.fillStyle = 'salmon';
                ctx.beginPath();
                ctx.arc(
                    col * TILE_SIZE + TILE_SIZE / 2,
                    row * TILE_SIZE + TILE_SIZE / 2,
                    8,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
        }
    }
}

function gameLoop(timestamp)
{
    if (!lastTime) lastTime = timestamp;
    const deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    if (gameRunning && !isGameOver)
    {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        drawMap();
        player.update(deltaTime);
        player.draw();

        ghosts.forEach(ghost =>
        {
            ghost.update(deltaTime);
            ghost.draw();
        });

        checkLoseCondition();

        requestAnimationFrame(gameLoop);
    } else if (isGameOver)
    {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawMap();
        player.draw();
        ghosts.forEach(ghost => ghost.draw());

        ctx.fillStyle = 'red';
        ctx.font = 'bold 40px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
    }
}

console.log("Starting game loop");
requestAnimationFrame(gameLoop);
