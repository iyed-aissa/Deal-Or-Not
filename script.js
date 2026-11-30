const T = [
  "0.1DT",
  "قفة سعف",
  "1DT",
  "10DT",
  "50DT",
  "رطل مرقاز",
  "100DT",
  "Nokia",
  "250DT",
  "500DT",
  "1.000DT",
  "Iphone14",
  "5.000DT",
  "10.000DT",
  "15.000DT",
  "20.000DT",
  "25.000DT",
  "30.000DT",
  "50.000DT",
  "75.000DT",
  "100.000DT",
  "200.000DT",
  "300.000DT",
  "1.000.000DT",
];

const haha = ["50.000DT", "75.000DT", "100.000DT", "200.000DT", "300.000DT"];

let boxNumber = 0;
let yourBox;
let yourBoxNumber;
let bankOffer;

function fillingBoxs() {
  for (let i = 1; i < 25; i++) {
    const div = document.createElement("div");

    div.classList.add("box");
    div.id = "box-container" + i;
    div.style.position = "relative";

    const box = document.createElement("img");
    box.src = "./img/box.png";

    const p = document.createElement("p");
    p.textContent = i;
    p.classList.add("box-number");

    div.appendChild(box);
    div.appendChild(p);

    document.getElementById("center-container").appendChild(div);
  }
}
function restart() {
  T.length = 0;
  T.push(...originalT);
  boxNumber = 0;
  yourBox = undefined;
  yourBoxNumber = undefined;
  resetGifts();
  start();
}

function start() {
  welcome();

  document.getElementById("btn").addEventListener("click", () => {
    document.getElementById("screen-container").style.scale = "0";
  });

  fillingBoxs();

  document.querySelectorAll(".box").forEach((box) => {
    box.addEventListener("click", () => handleBoxClick(box));
  });
}

function welcome() {
  const screen = document.getElementById("screen-container");
  document.getElementById("yourBox").innerHTML = "";
  document.getElementById("center-container").innerHTML = "";

  screen.innerHTML = "";

  const title = document.createElement("p");
  title.textContent = "You're Welcome!";
  title.id = "msgTitle";

  const msg = document.createElement("p");
  msg.textContent = "Choose your box";
  msg.id = "msg";

  const yesbtn = document.createElement("button");
  yesbtn.id = "btn";
  yesbtn.textContent = "Ok";
  yesbtn.classList.add("btn");

  screen.append(title, msg, yesbtn);
}

function resetGifts() {
  document.querySelectorAll(".gift").forEach((gift) => {
    gift.style.opacity = "";
    gift.style.position = "";
    gift.style.transition = "";
    gift.style.left = "";
    gift.style.right = "";
    gift.style.pointerEvents = "";

    gift.firstElementChild.style.opacity = "";
  });
}

function getRandomGift() {
  const n = Math.floor(Math.random() * T.length);
  return T.splice(n, 1)[0];
}

function playSound(src) {
  const audio = new Audio(src);
  audio.play();
}

function giftSound(gift) {
  if (haha.includes(gift)) {
    playSound("soundEffect/hahaha.mp3");
  } else if (gift === "1.000.000DT") {
    playSound("soundEffect/O Fortuna.mp3");
  }
}

function removeGift(gift, box) {
  document.querySelectorAll(".gift").forEach((element) => {
    if (element.textContent == gift) {
      playSound("soundEffect/move.mp3");

      element.firstChild.style.opacity = "0";
      element.style.position = "relative";
      element.style.transition = "0.5s";

      if (element.parentElement.classList.contains("right-container")) {
        element.style.right = "-50%";
      } else {
        element.style.left = "-50%";
      }

      box.style.pointerEvents = "none";
    }
  });
}

function changeBox() {
  const screen = document.getElementById("screen-container");
  document.getElementsByClassName("yes")[0].remove();
  document.getElementsByClassName("no")[0].remove();
  screen.style.scale = "1";

  document.getElementById("msgTitle").textContent = "Final Deal";
  document.getElementById("msg").textContent =
    "Do you want to change your box?";

  const yesbtn = document.createElement("button");
  yesbtn.classList.add("btn", "yes");
  yesbtn.textContent = "Yes";

  const nobtn = document.createElement("button");
  nobtn.classList.add("btn", "no");
  nobtn.textContent = "No";

  yesbtn.addEventListener("click", () => {
    finishGame(T[0]);
  });

  nobtn.addEventListener("click", () => {
    finishGame(yourBox);
  });

  screen.append(yesbtn, nobtn);
}

function finishGame(choix) {
  alert("Congratulations!\nYou have won " + choix);
  restart();
}

function handleBoxClick(box) {
  if (T.length == 1) {
    document.getElementById("screen-container").style.scale = "1";
    changeBox();
    return;
  }

  boxNumber++;
  box.style.opacity = "0";

  const gift = getRandomGift();
  // your box
  if (boxNumber == 1) {
    yourBox = gift;
    yourBoxNumber = box.lastChild.textContent;
    addYourBox(yourBoxNumber);
  } else {
    giftSound(gift);
    removeGift(gift, box);
  }
  // bank
  if (boxNumber % 7 == 0) {
    bankOffer = avrg() + "DT";
    document.getElementById("screen-container").style.scale = "1";
    document.getElementById("msgTitle").textContent = "Bank";
    document.getElementById("msg").textContent =
      "The bank suggests: " + bankOffer;
    document.getElementById("btn").remove();
    const yesbtn = document.createElement("button");
    yesbtn.classList.add("btn", "yes");
    yesbtn.textContent = "Yes";
    const nobtn = document.createElement("button");
    nobtn.classList.add("btn", "no");
    nobtn.textContent = "No";
    yesbtn.addEventListener("click", () => {
      finishGame(bankOffer);
    });
    nobtn.addEventListener("click", () => {
      document.getElementById("screen-container").style.scale = "0";
    });
    document.getElementById("screen-container").appendChild(yesbtn);
    document.getElementById("screen-container").appendChild(nobtn);
  }
}

const originalT = [...T];

function avrg() {
  s = 0;
  for (let i = 0; i < T.length; i++) {
    if (T[i] == "قفة سعف") {
      s = s + 2;
    } else if (T[i] == "رطل مرقاز") {
      s = s + 75;
    } else if (T[i] == "Iphone14") {
      s = s + 1975;
    } else if (T[i] == "Nokia") {
      s = s + 120;
    } else {
      s = s + parseFloat(T[i].replace("DT", "").replace(/\./g, ""));
    }
  }

  return parseInt(s / T.length);
}

function addYourBox(i) {
  const box = document.createElement("img");
  box.src = "./img/box.png";

  const p = document.createElement("p");
  p.textContent = i;
  p.classList.add("box-number");

  document.getElementById("yourBox").appendChild(box);
  document.getElementById("yourBox").appendChild(p);
}
