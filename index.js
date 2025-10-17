const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = 1024;
canvas.height = 576;

c.fillRect(0, 0, canvas.width, canvas.height);

const gravity = 0.4;

const background = new Sprite({
    position: {
        x:0,
        y:0
    },
    imageSrc: './Assets/background.png'
})

const shop = new Sprite({
    position: {
        x:620,
        y:128
    },
    imageSrc: './Assets/shop.png',
    scale: 2.75,
    framesMax: 6
})

const Player = new Fighter({
    position: {
    x: 0,
    y: 0
    },
    velocity: {
     x: 0,
     y: 10
    },
    offset: {
     x: 0,
     y: 0
    },
    imageSrc: './Assets/samuraiMack/Idle.png' ,
    framesMax: 8,
    scale: 2.7,
    offset: {
        x: 215,
        y: 180
    },
    sprites: {
        idle: {
            imageSrc: './Assets/samuraiMack/Idle.png',
            framesMax: 8
        },
        run: {
            imageSrc: './Assets/samuraiMack/Run.png',
            framesMax: 8
        },
        jump: {
            imageSrc: './Assets/samuraiMack/Jump.png',
            framesMax: 2
        },
        fall: {
            imageSrc: './Assets/samuraiMack/Fall.png',
            framesMax: 2
        },
        attack1: {
            imageSrc: './Assets/samuraiMack/Attack1.png',
            framesMax: 6
        },
        takeHit: {
            imageSrc: './Assets/samuraiMack/Take Hit.png',
            framesMax: 4
        },
        death: {
            imageSrc: './Assets/samuraiMack/Death.png',
            framesMax: 6
        }
    },
    attackBox: {
        offset: {
            x: 100,
            y: 40
        },
        width: 180,
        height: 50
    }
});


const Enemy = new Fighter({
    position: {
    x: 400,
    y: 100
},
 velocity: {
    x: 0,
    y: 0
 },
 offset: {
    x: -50,
    y: 0
 },
 
 imageSrc: './Assets/kenji/Idle.png' ,
    framesMax: 4,
    scale: 2.7,
    offset: {
        x: 215,
        y: 190
    },
    sprites: {
        idle: {
            imageSrc: './Assets/kenji/Idle.png',
            framesMax: 4
        },
        run: {
            imageSrc: './Assets/kenji/Run.png',
            framesMax: 8
        },
        jump: {
            imageSrc: './Assets/kenji/Jump.png',
            framesMax: 2
        },
        fall: {
            imageSrc: './Assets/kenji/Fall.png',
            framesMax: 2
        },
        attack1: {
            imageSrc: './Assets/kenji/Attack1.png',
            framesMax: 4
        },
        takeHit: {
            imageSrc: './Assets/kenji/Take hit.png',
            framesMax: 3
        },
        death: {
            imageSrc: './Assets/kenji/Death.png',
            framesMax: 7
        }
    },
    attackBox: {
        offset: {
            x: -165,
            y: 50
        },
        width: 170,
        height: 50
    }
});

Enemy.draw();

console.log(Player);

const keys = {
    a: {
        pressed: false
    },
    d: {
        pressed: false
    },
    w: {
        pressed: false
    },
    
    ArrowLeft: {
        pressed: false
    },

    ArrowRight: {
        pressed: false
    },

    ArrowUp: {
        pressed: false
    },
}

decreaseTimer();

function animate() {
    window.requestAnimationFrame(animate);
    c.fillStyle = 'black';
    c.fillRect(0, 0, canvas.width, canvas.height);
    background.update();
    shop.update();
    c.fillStyle = 'rgba(255, 255, 255, 0.12)';
    c.fillRect(0, 0, canvas.width, canvas.height);
    Player.update();
    Enemy.update();

    Player.velocity.x = 0;
    Enemy.velocity.x = 0;

    //player movement
    if(keys.a.pressed && Player.lastKey == 'a') {
        Player.velocity.x = -4;
        Player.switchSprite('run');
    }else if(keys.d.pressed && Player.lastKey == 'd') {
        Player.velocity.x = 4;
        Player.switchSprite('run');
    } else {
        Player.switchSprite('idle');
    }

    //jumping
    if (Player.velocity.y < 0) {
        Player.switchSprite('jump');
    } else if (Player.velocity.y > 0) {
        Player.switchSprite('fall');
    }

    //enemy movement
    if(keys.ArrowLeft.pressed && Enemy.lastKey == 'ArrowLeft') {
        Enemy.velocity.x = -4;
        Enemy.switchSprite('run');
    }else if(keys.ArrowRight.pressed && Enemy.lastKey == 'ArrowRight') {
        Enemy.velocity.x = 4;
        Enemy.switchSprite('run');
    } else {
        Enemy.switchSprite('idle');
    }

    if (Enemy.velocity.y < 0) {
        Enemy.switchSprite('jump');
    } else if (Enemy.velocity.y > 0) {
        Enemy.switchSprite('fall');
    }

    //detect for colision
    if( recatngularCollision({recatangle1: Player , recatangle2: Enemy}) &&
        Player.isAttacking && Player.framesCurrent === 4) {
        Enemy.takeHit();
        Player.isAttacking = false;
        gsap.to('#enemyHealth', {
            width: Enemy.health + '%'
        });
    }

    //if player misses
    if (Player.isAttacking && Player.framesCurrent === 4) {
        Player.isAttacking = false;
    }

    if( recatngularCollision({recatangle1: Enemy , recatangle2: Player}) &&
        Enemy.isAttacking && Enemy.framesCurrent === 2) {
        Player.takeHit();
        Enemy.isAttacking = false;
        gsap.to('#playerHealth', {
            width: Player.health + '%'
        });
    }

    //if enemy misses
    if (Enemy.isAttacking && Enemy.framesCurrent === 2) {
        Enemy.isAttacking = false;
    }

    //end game based on health
    if (Enemy.health <= 0  || Player.health <= 0){
        determineWinner({Player, Enemy, timerId });
    }

}

animate();

window.addEventListener('keydown', (event) => {
    if(!Player.dead) {
        switch(event.key) {
            case 'd':
            keys.d.pressed = true;
            Player.lastKey = 'd';
            break;
    
            case 'a':
            keys.a.pressed = true;
            Player.lastKey = 'a';
            break;
        
            case 'w':
            keys.w.pressed = true;
            Player.velocity.y = -15;
            break;
    
            case ' ':
            Player.attack();
            break;
        }
    }

    if(!Enemy.dead) {
        //enemy keys
        switch(event.key){    
            case 'ArrowRight':
            keys.ArrowRight.pressed = true;
            Enemy.lastKey = 'ArrowRight';
            break;
        
            case 'ArrowLeft':
            keys.ArrowLeft.pressed = true;
            Enemy.lastKey = 'ArrowLeft';
            break;
        
            case 'ArrowUp':
            keys.ArrowUp.pressed = true;
            Enemy.velocity.y = -15;
            break;
    
            case 'ArrowDown':
            Enemy.attack();
            break;
            }
    }
})

window.addEventListener('keyup', (event) => {
    switch(event.key) {
        case 'd':
        keys.d.pressed = false;
        break;
    
        case 'a':
        keys.a.pressed = false;
        break;
    
        case 'w':
        keys.w.pressed = false;
        Player.lastKey = 'w';
        break;
        
        //enemy keys

        case 'ArrowRight':
        keys.ArrowRight.pressed = false;
        break;
    
        case 'ArrowLeft':
        keys.ArrowLeft.pressed = false;
        break;
    
        case 'ArrowUp':
        keys.ArrowUp.pressed = false;
        Enemy.lastKey = 'ArrowUp';
        break;
    }
})