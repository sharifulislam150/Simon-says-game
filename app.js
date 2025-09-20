//MySelf Code
let gameSeq = [];
let userSeq = [];
let scores = [0];
let Btns = ["green", "yellow", "blue","red"]


let levelTitle = document.querySelector("#level-title");
let hgscore = document.querySelector("#hgScore")
let started = false;
let level = 0;


//Game start 
let startBtn = document.querySelector("#start-button")
startBtn.addEventListener("click",function(){
        if(started==false){
                started=true;
                setTimeout(levelUp,200)
                startBtn.innerText="Restart game"
        }
});
//lavel Up function 
function levelUp(){
        userSeq = [];
       level++;
       levelTitle.innerText = `Level: ${level}`;
       maxNum = scores.reduce((pre,el)=>pre>el?pre:el)
       hgscore.innerText=`Highest Score was :${maxNum}`
       ranIdx = Math.floor(Math.random()*4);
       ranColor = Btns[ranIdx];
       ranBtn = document.querySelector(`.${ranColor}`)
       btnFlush(ranBtn);
       gameSeq.push(ranColor)


       console.log(gameSeq)
}
// Button Flash Randomly when start Button clicked
 function btnFlush(btn){
        btn.classList.add("flash");
        setTimeout(function(){
                btn.classList.remove("flash")
        },250)
 }

// user press Button
let allBtn = document.querySelectorAll(".game-box");
for(btn of allBtn){
        btn.addEventListener("click",function(){
                console.log("user pressed button")
                let btn = this;
                btnFlush(btn);
                let userColor = btn.getAttribute("id")
                userSeq.push(userColor)
                checkAns(userSeq.length-1)

                
                console.log(userSeq)
        })
}
//Check Anser 
function checkAns(idx){
        if(gameSeq[idx]===userSeq[idx]){
                if(gameSeq.length===userSeq.length){
                        setTimeout(levelUp,1000)
                }
        }else{
                scores.push(level);
                levelTitle.innerText = `Game is over! Your level was ${level}`;
                levelTitle.classList.add("gameover");
                restart();
        }
}

//Restart game 
function restart(){
        gameSeq=[];
        userSeq=[];
        level=0;
        started=false;
}

 
