let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winpattern = [
    [0, 3, 6],
    [0, 4, 8],
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        count++;

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;

        let winnerFound = checkwinner();

        // Only check draw if there is no winner
        if (!winnerFound && count === 9) {
            draw();
        }
    });
});

const checkwinner = () => {

    for (let pattern of winpattern) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (
            pos1val !== "" &&
            pos2val !== "" &&
            pos3val !== ""
        ) {

            if (
                pos1val === pos2val &&
                pos2val === pos3val
            ) {

                console.log("winner", pos1val);

                disabledbtns();
                showWinner(pos1val);

                return true;
            }
        }
    }

    return false;
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
};

const disabledbtns = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enablebtns = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const resetGame = () => {
    turnO = true;
    count = 0;

    enablebtns();

    msgcontainer.classList.add("hide");
};

const draw = () => {
    msg.innerText = "It's a Draw!";
    msgcontainer.classList.remove("hide");
};

newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
msgcontainer.classList.add("hide");