console.log("Script loaded");

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');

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
let gameState = 'START'; // START, PLAYING, GAMEOVER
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
        this.mouthOpen = 0;
        this.mouthSpeed = 0.2;
        this.mouthDir = 1;
        this.rotation = 0;
    }

    update(deltaTime)
    {
        if (gameState !== 'PLAYING') return;

        const timeFactor = deltaTime / 16.66;
        const moveStep = PACMAN_SPEED * timeFactor;

        // Mouth Animation
        this.mouthOpen += this.mouthSpeed * this.mouthDir * timeFactor;
        if (this.mouthOpen > 0.25 * Math.PI || this.mouthOpen < 0)
        {
            this.mouthDir *= -1;
        }

        // Rotation based on direction
        if (this.dx === 1) this.rotation = 0;
        if (this.dx === -1) this.rotation = Math.PI;
        if (this.dy === -1) this.rotation = -Math.PI / 2;
        if (this.dy === 1) this.rotation = Math.PI / 2;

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
        ctx.save();
        ctx.translate(this.x + this.size / 2, this.y + this.size / 2);
        ctx.rotate(this.rotation);

        // Cyber Pizza Body
        ctx.fillStyle = '#ffcc00'; // Radioactive Yellow
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ffcc00';

        ctx.beginPath();
        // Draw arc from mouthOpen to 2PI - mouthOpen
        ctx.arc(0, 0, this.size / 2, this.mouthOpen, Math.PI * 2 - this.mouthOpen);
        ctx.lineTo(0, 0);
        ctx.fill();

        // Eye (optional detail)
        // ctx.fillStyle = '#000';
        // ctx.beginPath();
        // ctx.arc(0, -this.size/4, 2, 0, Math.PI*2);
        // ctx.fill();

        ctx.restore();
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
        if (gameState !== 'PLAYING') return;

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

        let fillColor = this.color;
        let isScared = false;

        if (ghostsScared)
        {
            isScared = true;
            const remainingTime = scaredEndTime - Date.now();
            if (remainingTime < 3000 && Math.floor(Date.now() / 200) % 2 === 0)
            {
                fillColor = 'rgba(255, 255, 255, 0.8)';
            } else
            {
                fillColor = 'rgba(0, 0, 255, 0.6)';
            }
        }

        ctx.save();
        ctx.translate(this.x + this.size / 2, this.y + this.size / 2);

        ctx.fillStyle = fillColor;
        ctx.shadowBlur = 10;
        ctx.shadowColor = fillColor;

        // Drone Body (Semi-circle top, jagged bottom)
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, Math.PI, 0);
        ctx.lineTo(this.size / 2, this.size / 2);
        // Jagged bottom
        ctx.lineTo(this.size / 4, this.size / 2 - 5);
        ctx.lineTo(0, this.size / 2);
        ctx.lineTo(-this.size / 4, this.size / 2 - 5);
        ctx.lineTo(-this.size / 2, this.size / 2);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.fillStyle = isScared ? '#fff' : '#fff';
        ctx.shadowBlur = 5;
        ctx.shadowColor = '#fff';

        // Eye direction offset
        let eyeOffsetX = this.dx * 4;
        let eyeOffsetY = this.dy * 4;

        ctx.fillRect(-6 + eyeOffsetX, -4 + eyeOffsetY, 4, 4);
        ctx.fillRect(2 + eyeOffsetX, -4 + eyeOffsetY, 4, 4);

        ctx.restore();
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
        // Level Complete
        setTimeout(() =>
        {
            nextLevel();
        }, 500);
    }
}

function nextLevel()
{
    level++;
    levelElement.textContent = level;
    ghostSpeed *= 1.05;

    MAP = JSON.parse(JSON.stringify(INITIAL_MAP));

    resetPositions();

    // Don't pause, just continue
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
    player.rotation = 0;

    // Reset Ghosts
    ghosts.forEach((g, index) =>
    {
        if (index === 0)
        {
            g.x = 7 * TILE_SIZE + offset;
            g.y = 5 * TILE_SIZE + offset;
        } else if (index === 1)
        {
            g.x = 6 * TILE_SIZE + offset;
            g.y = 7 * TILE_SIZE + offset;
        } else if (index === 2)
        {
            g.x = 7 * TILE_SIZE + offset;
            g.y = 7 * TILE_SIZE + offset;
        } else
        {
            g.x = 8 * TILE_SIZE + offset;
            g.y = 7 * TILE_SIZE + offset;
        }

        g.startX = g.x;
        g.startY = g.y;
        g.isDead = false;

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
                gameState = 'GAMEOVER';
                gameOverScreen.classList.remove('hidden');
                return;
            }
        }
    }
}

const offset = (TILE_SIZE - 30) / 2;
const player = new Pacman(7 * TILE_SIZE + offset, 13 * TILE_SIZE + offset);

const ghosts = [
    new Ghost(7 * TILE_SIZE + offset, 5 * TILE_SIZE + offset, '#ff0000'), // Red
    new Ghost(6 * TILE_SIZE + offset, 7 * TILE_SIZE + offset, '#ffb8ff'), // Pink
    new Ghost(7 * TILE_SIZE + offset, 7 * TILE_SIZE + offset, '#00ffff'), // Cyan
    new Ghost(8 * TILE_SIZE + offset, 7 * TILE_SIZE + offset, '#ffb852')  // Orange
];

const keys = {};

window.addEventListener('keydown', (e) =>
{
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1)
    {
        e.preventDefault();
    }

    if (gameState === 'START')
    {
        gameState = 'PLAYING';
        startScreen.classList.add('hidden');
        return;
    }

    if (gameState === 'GAMEOVER')
    {
        // Restart
        gameState = 'START';
        gameOverScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
        score = 0;
        level = 1;
        scoreElement.textContent = 0;
        levelElement.textContent = 1;
        ghostSpeed = 2.0;
        MAP = JSON.parse(JSON.stringify(INITIAL_MAP));
        resetPositions();
        return;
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
    if (gameState !== 'PLAYING') return;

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
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00ffff';
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 2;

    for (let row = 0; row < ROWS; row++)
    {
        for (let col = 0; col < COLS; col++)
        {
            const x = col * TILE_SIZE;
            const y = row * TILE_SIZE;

            if (MAP[row][col] === 1)
            {
                // Draw Neon Wall (Circuit style)
                // Just drawing a rectangle outline for now, but with glow
                ctx.strokeRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);

                // Add inner detail
                ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
                ctx.fillRect(x + 8, y + 8, TILE_SIZE - 16, TILE_SIZE - 16);

            } else if (MAP[row][col] === 0)
            {
                // Data Coin (Dot)
                ctx.shadowBlur = 5;
                ctx.shadowColor = '#00ff00';
                ctx.fillStyle = '#00ff00'; // Lime Green
                ctx.fillRect(x + TILE_SIZE / 2 - 2, y + TILE_SIZE / 2 - 2, 4, 4);

            } else if (MAP[row][col] === 3)
            {
                // Power Pellet (Hexagon-ish)
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ff00ff';
                ctx.fillStyle = '#ff00ff'; // Magenta
                ctx.beginPath();
                const cx = x + TILE_SIZE / 2;
                const cy = y + TILE_SIZE / 2;
                const r = 8;
                for (let i = 0; i < 6; i++)
                {
                    ctx.lineTo(cx + r * Math.cos(i * Math.PI / 3), cy + r * Math.sin(i * Math.PI / 3));
                }
                ctx.closePath();
                ctx.fill();
            }
        }
    }
    // Reset shadow for other elements if needed, but we want glow everywhere
}

function gameLoop(timestamp)
{
    if (!lastTime) lastTime = timestamp;
    const deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawMap();

    if (gameState === 'PLAYING')
    {
        player.update(deltaTime);
        ghosts.forEach(ghost => ghost.update(deltaTime));
        checkLoseCondition();
    }

    player.draw();
    ghosts.forEach(ghost => ghost.draw());

    requestAnimationFrame(gameLoop);
}

console.log("Starting game loop");
requestAnimationFrame(gameLoop);
