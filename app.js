let humanScore=0;
let computerScore=0;

function getComputerChoice(){
    const choices=['rock','paper','scissors'];
    let randomIndex =Math.floor(Math.random()*3);
    return choices[randomIndex];
}

function playGame(humanChoice){
    const computerChoice=getComputerChoice();
    let resultText="";

    if(humanChoice===computerChoice){
        resultText="it's a tie! Both chose"+humanChoice;
    } else if(
        (humanChoice==='rock' && computerChoice==='scissors') ||
        (humanChoice==='paper'&& computerChoice==='rock') ||
        (humanChoice==='scissors' && computerChoice==='paper')
    ){
        resultText="You win! "+humanChoice+" beats "+computerChoice;
        humanScore++;
    } else {
        resultText="Computer wins! "+computerChoice+" beats "+humanChoice;
        computerScore++;
    }
    document.getElementById('result').textContent= resultText;
    document.getElementById('score').textContent="score:You"+humanScore+" - Computer "+computerScore;

}