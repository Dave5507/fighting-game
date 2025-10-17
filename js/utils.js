function recatngularCollision({ recatangle1, recatangle2} ) {
    return(
        recatangle1.attackBox.position.x +  recatangle1.attackBox.width >= recatangle2.position.x && 
        recatangle1.attackBox.position.x <= recatangle2.position.x + recatangle2.width &&
        recatangle1.attackBox.position.y +  recatangle1.attackBox.height >= recatangle2.position.y &&
        recatangle1.attackBox.position.y <= recatangle2.position.y + recatangle2.height
    )
}

function determineWinner({Player, Enemy, timerId}){
    clearTimeout(timerId);
    document.querySelector("#displayText").style.display = 'flex';

    if(Player.health == Enemy.health) {
        document.querySelector("#displayText").innerHTML = 'Tie';
    }else if(Player.health > Enemy.health){
        document.querySelector("#displayText").innerHTML = 'Player 1 Wins';
    }else if(Player.health < Enemy.health){
        document.querySelector("#displayText").innerHTML = 'Player 2 Wins';
    }
}

let timer = 60;
let timerId;
function decreaseTimer() {
    if(timer > 0 ) {
        timerId = setTimeout(decreaseTimer, 1000);
        timer --;
        document.querySelector('#timer').innerHTML = timer;
    }
    if(timer == 0){
    determineWinner({Player, Enemy, timerId});
  }
}