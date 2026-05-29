let userscore =0;
let compscore = 0;

const choices = document.querySelectorAll(".choices-user .choice");
msg= document.querySelector("#msg");
const userscoreCounter= document.querySelector("#user-score");
const compscoreCounter= document.querySelector("#comp-score");
const choicesComputer = document.querySelectorAll(".choices-comp .choice");

const genCompChoice= () => {
    const options=["rock","paper","scissors"];
    const randomIndx= Math.floor(Math.random() * 3);
    return options[randomIndx];
};

const highlightCompChoice = (compChoice) => {
     choicesComputer.forEach(choice => {
        choice.classList.remove("highlight");
    });

    const compDiv = document.getElementById(`${compChoice}-comp`);
    compDiv.classList.add("highlight");
};

const compChoice = genCompChoice();



const showWinner=(userWin) => {
    if (userWin === true){
        msg.innerText = "You Win !!"
        msg.style.backgroundColor="#66B3BA";
    }
    else{
        msg.innerText="Computer Wins !!"
        msg.style.backgroundColor="#E26D5C";
    }
};

const draw=() => {
    msg.innerText = "It Is A Draw !!"
    msg.style.backgroundColor="#914D76";
};

const playGame=(userChoice) => {
    const compChoice= genCompChoice();
    highlightCompChoice(compChoice);

    if(userChoice === compChoice) {
        draw();
    }
    else{
        let userWin = true;
        if( userChoice === "rock"){
            userWin = compChoice ==="paper" ? false : true ;
        }
        else if( userChoice === "paper"){
            userWin=compChoice ==="scissors" ? false : true ;
        }
        else if (userChoice=== "scissors"){
            userWin=compChoice ==="rock" ? false : true ;
        }
        showWinner(userWin);

        if(userWin===true){
            userscore++;
            userscoreCounter.innerText= userscore ;
        }
        else{
            compscore++;
            compscoreCounter.innerText= compscore ;
        }
    }  
};

choices.forEach( (choice) => {
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
