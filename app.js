"use strict";

/* Falas do papagaio: pode trocar, tirar ou colocar mais. */
const falas = [
  "demorou, hein?",
  "ela falou de você ontem",
  "eu não sei de nada",
  "tá olhando o quê?",
  "escolhe logo aí embaixo"
];

const balao = document.getElementById("balao");
let atual = 0;

document.getElementById("papagaio").addEventListener("click", () => {
  atual = (atual + 1) % falas.length;
  balao.textContent = falas[atual];
  balao.classList.remove("fala");
  void balao.offsetWidth;
  balao.classList.add("fala");
});
