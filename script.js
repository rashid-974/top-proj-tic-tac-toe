const Gameboard = (() => {
    const board = ["", "", "", "", "", "", "", "", "", ];

    const placeMark = (index, mark) => {
        if (board[index] !== "") {
            return false;
        }

        board[index] = mark;
        return true;
    }

    const reset = () => {
        board.fill("");
    }

    const getBoard = () => board;

    return {
        placeMark,
        getBoard,
        reset
    }
})();

function Player(name, mark) {
    return {
        name, 
        mark
    }
}

const GameController = (() => {
    const player1 = Player("Player 1", "X");
    const player2 = Player("Player 2", "O");

    let currentPlayer = player1;

    let gameOver = false;

    const winningCombos = [
        [0,1,2],
        [3,4,5],
        [6,7,8],

        [0,3,6],
        [1,4,7],
        [2,5,8],

        [0,4,8],
        [2,4,6]
    ];

    const switchPlayer = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }

    const checkWinner = () => {
        const board = Gameboard.getBoard();
        for (let combo of winningCombos) {
            const [a, b, c] = combo;
            if (board[a] && board[b] === board[a] && board[c] === board[a]) {
                return true;
            }
        }
        return false;
    }

    const checkTie = () => {
        const board = Gameboard.getBoard();
        return board.every(cell => cell !== "");
    }

    const playRound = (index) => {
        if (gameOver) return;

        const successfulMove = Gameboard.placeMark(index, currentPlayer.mark);

        if (!successfulMove) return;

        DisplayController.render();

        if (checkWinner()) {
            DisplayController.setStatus(`${currentPlayer.name} Wins!`);
            gameOver = true;
            return;
        }

        if (checkTie()) {
            DisplayController.setStatus("It's a Tie!");
            gameOver = true;
            return;
        }

        switchPlayer();

        DisplayController.setStatus(`${currentPlayer.name}'s Turn`);
    }

    const restart = () => {
        Gameboard.reset();
        currentPlayer = player1;
        gameOver = false;
        DisplayController.render();
        DisplayController.setStatus(`${currentPlayer.name}'s Turn`);
    }

    return {
        playRound,
        restart
    }
})();

const DisplayController = (() => {
    const boxes = document.querySelectorAll(".box");
    const statusBar = document.getElementById("status");
    const restartBtn = document.getElementById("restart-btn");

    const render = () => {
        const board = Gameboard.getBoard();
        boxes.forEach((box, index) => {
            box.textContent = board[index];
        })
    }

    const setStatus = (message) => {
        statusBar.textContent = message;
    }

    boxes.forEach(box => {
        box.addEventListener("click", () => {
            const index = box.id;
            GameController.playRound(index);
        })
    })

    restartBtn.addEventListener("click", () => {
        GameController.restart();
    })

    render();

    setStatus("Player 1's Turn");

    return {
        render,
        setStatus
    }
})();