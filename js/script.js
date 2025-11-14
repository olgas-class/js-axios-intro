// const apiUrl = "https://ﬂynn.boolean.careers/exercises/api/random/name";

// Chiamare API del server per prelevare un nome random
// const title = document.querySelector("h1");
// const loading = document.querySelector("p");
//
// axios
//   .get("https://ﬂynn.boolean.careers/exercises/api/random/name")
//   .then(function (resp) {
//     // la funzione che viene attivata quando la risposta arriva
//     loading.style.display = "none";
//     const randomName = resp.data.response;
//     title.innerHTML = `Ciao ${randomName}`;
//   });
//
// const apiUrl =
//   "https://ﬂynn.boolean.careers/exercises/api/array/integers?min=1&max=10&items=5";
//
// // Chiedere all'utente il numero minimo e massimo e generare array di 3 numeri random compresi.
// const min = 45;
// const max = 100;
// const totalNumbers = 3;
//
// console.log("Parte la chiamata 1");
// axios
//   .get(
//     `https://ﬂynn.boolean.careers/exercises/api/array/integers?min=${min}&max=${max}&items=${totalNumbers}`
//   )
//   .then(function (resp) {
//     console.log("Arriva la chiamata 1");
//     console.log(resp);
//   });
//
// console.log("Parte la chiamata 2");

// Voglio attraverso l'API di integers simulare il lancio di due dadi. Uno per utente e altro per computer. Confrontare i due numeri per capire chi ha vinto
let arrivata = false;

const min = 1;
const max = 6;
const totale = 2;

const userImg = document.getElementById("user");
const computerImg = document.getElementById("computer");
const lanciaBtn = document.querySelector("button");

lanciaBtn.addEventListener("click", lanciaDadi);

function lanciaDadi() {
  axios
    .get(
      `https://ﬂynn.boolean.careers/exercises/api/array/integers?min=${min}&max=${max}&items=${totale}`
    )
    .then(function (resp) {
      const [userNumber, computerNumber] = resp.data.response;
      console.log(userNumber, computerNumber);

      userImg.src = `./img/${userNumber}.png`;
      computerImg.src = `./img/${computerNumber}.png`;

      if (userNumber > computerNumber) {
        console.log("Hai vinto");
      } else if (computerNumber > userNumber) {
        console.log("Hai perso");
      } else {
        console.log("Pareggio");
      }
    });
}
