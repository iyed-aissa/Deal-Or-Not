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

let s = 0;
let yourBox;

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
  const ans = prompt("do you want to change your box\nYes or No??");

  if (ans.toUpperCase() == "YES") {
    const aux = yourBox;
    yourBox = T[0];
    T[0] = aux;
  }

  alert("you have won " + yourBox);
}

function handleBoxClick(box) {
  if (T.length == 1) {
    changeBox();
    return;
  }

  box.style.opacity = "0";

  const gift = getRandomGift();
  console.log(gift);

  if (s == 0) {
    yourBox = gift;
    s++;
    return;
  }

  giftSound(gift);
  console.log(T);

  removeGift(gift, box);
}

alert("Choose your box");

fillingBoxs();

document.querySelectorAll(".box").forEach((box) => {
  box.addEventListener("click", () => handleBoxClick(box));
});
