console.log("hello")
let turnaudio=new Audio("ting.mp3")
let turn = 'X';
let isgameover=false;
let winSound= new Audio("winning.mp3")
let draw = new Audio("draw.mp3")

//to change turn
const changeTurn = ()=>{
    return turn==='X' ? 'O' : 'X';
}

//to check win
const checkWin =()=>{
    let boxtext=document.getElementsByClassName('boxText');
    let wins = [
        [0, 1, 2,   0,  2.5,   0],     
        [3, 4, 5,   0, 7.5,   0],     
        [6, 7, 8,   0, 12.5,   0],     
        [0, 3, 6,  -5, 7.5,  90],     
        [1, 4, 7,   0,  7.5,  90],    
        [2, 5, 8,   5, 7.5,  90],    
        [0, 4, 8,  0, 7.5, 45],
        [2, 4, 6,  0, 7.5, 135]
    ];

    wins.forEach(e=>{
        if(
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[0]].innerText === boxtext[e[2]].innerText &&
            boxtext[e[0]].innerText !== ""
        ){
            document.querySelector(".info").innerText = boxtext[e[0]].innerText + " won";
            winSound.play();
            isgameover = true;
            document.querySelector(".image").getElementsByTagName("img")[0].style.width = "200px";
            let line = document.querySelector(".line");
            line.style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`;
            line.style.width = "30vh";
        }
    });
}

//Check draw
const checkDraw = () => {
    let boxtext = document.getElementsByClassName('boxText');
    let isDraw = true;

    Array.from(boxtext).forEach(e => {
        if (e.innerText === "") {
            isDraw = false;
        }
    });

    if (isDraw && !isgameover) {
        document.querySelector(".info").innerText = "It's a Draw!";
        draw.play();
        isgameover = true;
    }
}

// play game
let boxes = document.getElementsByClassName('box')
Array.from(boxes).forEach(e =>{
    let boxtext = e.querySelector(".boxText")
    e.addEventListener('click',()=>{
        if(boxtext.innerText === "" && !isgameover){
            turnaudio.play();
            boxtext.innerText = turn;
            turn = changeTurn();
            checkWin();
            checkDraw()
            if (!isgameover){
                document.querySelector(".info").innerText = "It's turn for " + turn;
            }
        }
    })
})

//Event listener of reset button
let reset = document.getElementById("reset");
reset.addEventListener('click', ()=>{
    let boxes = document.getElementsByClassName('box')
    Array.from(boxes).forEach(e=>{
        e.querySelector(".boxText").innerText = "";
    });
    turn = 'X';
    isgameover = false;
    document.querySelector(".info").innerText = "It's turn for X";
    document.querySelector(".image").getElementsByTagName("img")[0].style.width = "0px";
    let line = document.querySelector(".line");
    line.style.width = "0";
    line.style.transform = "translate(0, 0) rotate(0deg)";
})