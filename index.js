
const ROOT_DIV = document.getElementById('root');
const score = document.getElementById('score');
const best_score = document.getElementById('best-score');


let Score = 0;
let bestScore = JSON.parse(localStorage.getItem('best')) || 0;


function square(num, row, col) {
    return { num, row, col }
}

const board = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
];

function boardsEqual(b1, b2) {
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            if (b1[r][c] !== b2[r][c]) return false;
        }
    }
    return true;
}

function initializeBoard() {
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            board[r][c] = 0;
        }
    }
}

function renderBoard() {
    for (let r = 0; r < 4; r++) {
        const rowDiv = document.createElement("div");
        rowDiv.classList.add('rowDiv')
        for (let c = 0; c < 4; c++) {
            const cell = document.createElement("div");
            cell.id = `${r}${c}`
            cell.classList.add('cell');
            rowDiv.append(cell);
        }

        ROOT_DIV.append(rowDiv);
    }
}

function renderSquare({ num, row, col }) {

    const cell = document.getElementById(`${row}${col}`);
    cell.innerHTML = "";

    const number = document.createElement("div");
    number.innerText = num;
    number.classList.add(`class${num}`, "number");
    cell.append(number);


}

function start() {
    generate();
    generate();

}

function load() {

    for (let r = 0; r < 4; r++) {


        for (let c = 0; c < 4; c++) {
            const cell = document.getElementById(`${r}${c}`);
            cell.innerHTML = "";
            if (board[r][c] !== 0) {
                renderSquare(square(board[r][c], r, c));
            }
        }


    }

    score.innerText = Score;
    best_score.innerText = bestScore;



}

function setBestScore() {

    localStorage.setItem('best', JSON.stringify(bestScore))
}

function updateScore(x) {
    Score += x;

    score.innerText = Score;
    if (bestScore < Score) {
        bestScore += x;
        best_score.innerText = Score;
    }
    setBestScore()
}

function shiftDown() {
    let count = 0;
    const oldBoard = board.map(row => [...row]);
    for (let c = 0; c < 4; c++) {

        const newCol = [0, 0, 0, 0];
        let a = 0;
        let b = 0;
        let i = 3;
        for (let r = 3; r >= 0; r--) {
            if (board[r][c] != 0) {

                if (a == 0) {
                    a = board[r][c];
                } else if (b == 0) {
                    b = board[r][c];


                } else {
                    if (a == b) {
                        count += a;
                        newCol[i] = a + b;
                        i--;
                        a = board[r][c];
                        b = 0;

                    } else {
                        newCol[i] = a;

                        i--;
                        a = b;
                        b = board[r][c];
                    }
                }
            }

        }
        if (a !== 0) {
            if (b != 0) {
                if (a == b) {
                    count += a;
                    newCol[i] = a + b;
                    i--;
                } else {
                    newCol[i] = a;
                    i--;
                    newCol[i] = b;
                    i--;

                }
            } else {
                newCol[i] = a;
                i--;
            }

        }
        for (let r = 3; r >= 0; r--) {
            board[r][c] = newCol[r]
        }

    }
    updateScore(2 * count);
    load();
    return !boardsEqual(oldBoard, board);
}

function shiftUp() {
    let count = 0;
    const oldBoard = board.map(row => [...row]);

    for (let c = 0; c < 4; c++) {

        const newCol = [0, 0, 0, 0];
        let a = 0;
        let b = 0;
        let i = 0;
        for (let r = 0; r < 4; r++) {
            if (board[r][c] != 0) {

                if (a == 0) {
                    a = board[r][c];
                } else if (b == 0) {
                    b = board[r][c];


                } else {
                    if (a == b) {
                        count += a;
                        newCol[i] = a + b;
                        i++;
                        a = board[r][c];
                        b = 0;

                    } else {
                        newCol[i] = a;
                        i++
                        a = b;
                        b = board[r][c];
                    }
                }
            }

        }

        if (a !== 0) {
            if (b != 0) {
                if (a == b) {
                    count += a;
                    newCol[i] = a + b;
                    i++;
                } else {
                    newCol[i] = a;
                    i++;
                    newCol[i] = b;
                    i++;

                }
            } else {
                newCol[i] = a;
                i++;
            }

        }





        for (let r = 0; r < 4; r++) {


            board[r][c] = newCol[r]

        }



    }
    updateScore(2 * count);
    load();
    return !boardsEqual(oldBoard, board);
}

function shiftLeft() {
    let count = 0;
    const oldBoard = board.map(row => [...row]);
    for (let r = 0; r < 4; r++) {

        const newRow = [0, 0, 0, 0];
        let a = 0;
        let b = 0;
        let i = 0;
        for (let c = 0; c < 4; c++) {
            if (board[r][c] != 0) {

                if (a == 0) {
                    a = board[r][c];
                } else if (b == 0) {
                    b = board[r][c];


                } else {
                    if (a == b) {
                        count += a;
                        newRow[i] = a + b;
                        i++;
                        a = board[r][c];
                        b = 0;

                    } else {
                        newRow[i] = a;
                        i++
                        a = b;
                        b = board[r][c];
                    }
                }
            }

        }

        if (a !== 0) {
            if (b != 0) {
                if (a == b) {
                    count += a;
                    newRow[i] = a + b;
                    i++;
                } else {
                    newRow[i] = a;
                    i++;
                    newRow[i] = b;
                    i++;

                }
            } else {
                newRow[i] = a;
                i++;
            }

        }





        board[r] = newRow;



    }
    updateScore(2 * count);
    load();
    return !boardsEqual(oldBoard, board);
}

function shiftRight() {
    let count = 0;
    const oldBoard = board.map(row => [...row]);
    for (let r = 0; r < 4; r++) {

        const newRow = [0, 0, 0, 0];
        let a = 0;
        let b = 0;
        let i = 3;
        for (let c = 3; c >= 0; c--) {
            if (board[r][c] != 0) {

                if (a == 0) {
                    a = board[r][c];
                } else if (b == 0) {
                    b = board[r][c];


                } else {
                    if (a == b) {
                        count += a;
                        newRow[i] = a + b;
                        i--;
                        a = board[r][c];
                        b = 0;

                    } else {
                        newRow[i] = a;
                        i--;
                        a = b;
                        b = board[r][c];
                    }
                }
            }

        }

        if (a !== 0) {
            if (b != 0) {
                if (a == b) {
                    count += a;
                    newRow[i] = a + b;
                    i--;
                } else {
                    newRow[i] = a;
                    i--;
                    newRow[i] = b;
                    i--;

                }
            } else {
                newRow[i] = a;
                i--;
            }

        }





        board[r] = newRow;



    }
    updateScore(2 * count);
    load();
    return !boardsEqual(oldBoard, board);
}


function restart() {
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            board[r][c] = 0;
        }
    }
    Score = 0;
    load()
    start()
}

function canMove() {
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            if (board[r][c] === 0) return true;
            if (r < 3 && board[r][c] === board[r + 1][c]) return true;
            if (c < 3 && board[r][c] === board[r][c + 1]) return true;
        }
    }
    return false;
}

function generate() {


    const empty = [];
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            if (board[r][c] == 0) {
                empty.push([r, c]);
            }
        }
    }

    const l = empty.length;
    if (l === 0) {
        if (!canMove()) {

            alert('YOU LOSE')
            setBestScore();
            Score = 0;
            restart();
        }

        return;
    }
    const cell = Math.floor(Math.random() * l);

    board[empty[cell][0]][empty[cell][1]] = 2;
    load();
}

function onTouchStart(event) {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
}

function onTouchMove(event) {
    moveX = event.touches[0].clientX;
    moveY = event.touches[0].clientY;
    event.preventDefault();
}

function onTouchEnd(event) {
    const diffX = startX - moveX;
    const diffY = startY - moveY;
    let changed = false;
    if (Math.abs(diffX) > Math.abs(diffY)) { // Horizontal swipe
        if (diffX > 0) {
            changed = shiftLeft();
        } else {
            changed = shiftRight();
        }
    } else { // Vertical swipe
        if (diffY > 0) {
            changed = shiftUp();
        } else {
            
            changed = shiftDown();
            
        }
    }


    if (changed) {
        generate();
    } else {
        if (!canMove()) {
            alert('YOU LOSE');
            setBestScore();
            Score = 0;
            restart();
        }
    }
}

window.addEventListener('keydown', (e) => {
    let changed = false;
    if (e.key === 'ArrowUp') {

        changed = shiftUp();

    }
    if (e.key === 'ArrowDown') {

        changed = shiftDown();

    }
    if (e.key === 'ArrowLeft') {

        changed = shiftLeft();

    }
    if (e.key === 'ArrowRight') {

        changed = shiftRight();

    }

    if (changed) {
        generate();
    } else {
        if (!canMove()) {
            alert('YOU LOSE');
            setBestScore();
            Score = 0;
            restart();
        }
    }

})

window.addEventListener('touchstart', onTouchStart)
window.addEventListener('touchmove', onTouchMove,{passive:false})
window.addEventListener('touchend', onTouchEnd)

renderBoard();
start();

