const startBtn = document.getElementById("startBtn")

const startScreen = document.getElementById("startScreen")
const gameScreen = document.getElementById("gameScreen")
const endScreen = document.getElementById("endScreen")

const gameArea = document.getElementById("gameArea")
const player = document.getElementById("player")

const scoreText = document.getElementById("score")
const progressBar = document.getElementById("progressBar")

const bgMusic = document.getElementById("bgMusic")
const heartSound = document.getElementById("heartSound")
const bombSound = document.getElementById("bombSound")

const giftBox = document.getElementById("giftBox")
const surpriseContent = document.getElementById("surpriseContent")
const tapText = document.getElementById("tapText")

const typewriter = document.getElementById("typewriter")

let score = 0
let playerX = window.innerWidth / 2
let tapCount = 0

const restartBtn =
document.getElementById("restartBtn")

const message =
"MAKASI SUDAH BERMAIN :3 ❤️"

let index = 0

// START GAME
startBtn.addEventListener("click", () => {

  startScreen.classList.remove("active")

  gameScreen.classList.add("active")

  // VOLUME
  bgMusic.volume = 0.3
  heartSound.volume = 0.5
  bombSound.volume = 0.5

  bgMusic.play()

  startGame()

})

// TOUCH MOVE
gameArea.addEventListener("touchmove", (e) => {

  e.preventDefault()

  playerX = e.touches[0].clientX

  player.style.left = playerX + "px"

})

// TYPEWRITER
function startTyping(){

  typewriter.innerHTML = ""

  index = 0

  let typing = setInterval(() => {

    typewriter.innerHTML += message[index]

    index++

    if(index >= message.length){
      clearInterval(typing)
    }

  },70)

}

// SPARKLE
function createSparkle(x,y){

  const sparkle =
  document.createElement("div")

  sparkle.classList.add("sparkle")

  sparkle.innerHTML = "✨"

  sparkle.style.left = x + "px"
  sparkle.style.top = y + "px"

  gameArea.appendChild(sparkle)

  setTimeout(() => {

    sparkle.remove()

  },800)

}

// CREATE HEART
function createHeart(){

  const heart =
  document.createElement("div")

  heart.classList.add("heart")

  heart.innerHTML = "❤️"

  const randomX =
  Math.random() * (window.innerWidth - 50)

  heart.style.left = randomX + "px"

  heart.style.animationDuration = "4s"

  gameArea.appendChild(heart)

  let fall = setInterval(() => {

    const heartRect =
    heart.getBoundingClientRect()

    const playerRect =
    player.getBoundingClientRect()

    // COLLISION
    if(
      heartRect.bottom >= playerRect.top &&
      heartRect.left < playerRect.right &&
      heartRect.right > playerRect.left
    ){

      // SOUND
      heartSound.currentTime = 0
      heartSound.play()

      // SPARKLE
      createSparkle(
        heartRect.left,
        heartRect.top
      )

      score++

      scoreText.innerText = score

      progressBar.style.width =
      `${score * 10}%`

      // POP EFFECT
      player.style.transform =
      "translateX(-50%) scale(1.3)"

      setTimeout(() => {

        player.style.transform =
        "translateX(-50%) scale(1)"

      },150)

      heart.remove()

      clearInterval(fall)

      // WIN
      if(score >= 10){

        gameScreen.classList.remove("active")

        endScreen.classList.add("active")

      }

    }

  },50)

  // REMOVE
  setTimeout(() => {

    heart.remove()

    clearInterval(fall)

  },4000)

}

// CREATE BOMB
function createBomb(){

  const bomb =
  document.createElement("div")

  bomb.classList.add("heart")

  bomb.innerHTML = "💣"

  const randomX =
  Math.random() * (window.innerWidth - 50)

  bomb.style.left = randomX + "px"

  bomb.style.animationDuration = "5s"

  gameArea.appendChild(bomb)

  let fall = setInterval(() => {

    const bombRect =
    bomb.getBoundingClientRect()

    const playerRect =
    player.getBoundingClientRect()

    // COLLISION
    if(
      bombRect.bottom >= playerRect.top &&
      bombRect.left < playerRect.right &&
      bombRect.right > playerRect.left
    ){

      // SOUND
      bombSound.currentTime = 0
      bombSound.play()

      if(score > 0){
        score--
      }

      scoreText.innerText = score

      progressBar.style.width =
      `${score * 10}%`

      // SHAKE EFFECT
      player.style.transform =
      "translateX(-50%) scale(1.3)"

      setTimeout(() => {

        player.style.transform =
        "translateX(-50%) scale(1)"

      },150)

      bomb.remove()

      clearInterval(fall)

    }

  },50)

  // REMOVE
  setTimeout(() => {

    bomb.remove()

    clearInterval(fall)

  },5000)

}

// START LOOP
function startGame(){

  // HEART LOOP
  setInterval(() => {

    createHeart()

  },800)

  // BOMB LOOP
  setInterval(() => {

    createBomb()

  },2500)

}

// TAP DIMANA AJA
endScreen.addEventListener("click", () => {

  tapCount++

  // SHAKE
  giftBox.classList.add("shake")

  setTimeout(() => {

    giftBox.classList.remove("shake")

  },300)

  // TEXT CHANGE
  if(tapCount == 1){

    tapText.innerText = "lagi..."

  }

  if(tapCount == 2){

    tapText.innerText = "lagi pwiss "

  }

  // OPEN GIFT
  if(tapCount >= 3){

    // STOP SPAM
    if(surpriseContent.style.display === "flex"){
      return
    }

    // CONFETTI
    confetti({
      particleCount:150,
      spread:100,
      origin:{ y:0.6 }
    })

    // VIBRATE
    if(navigator.vibrate){
      navigator.vibrate([200,100,200])
    }

    giftBox.innerHTML = "💖"

    tapText.style.display = "none"

    surpriseContent.style.display = "flex"

    restartBtn.style.display = "block"

    startTyping()

  }

})