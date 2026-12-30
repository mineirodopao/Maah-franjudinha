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

/* Origem da visita: escolhe o código de venda do botão Telegram.
   O painel do Rise mostra as vendas de cada código. */
function origemDaVisita(navegador, veioDe, caminho) {
  /* Links próprios das outras contas do TikTok: /2 e /3. */
  const conta = /^\/([23])\/?$/.exec(caminho);
  if (conta) return "tiktok" + conta[1];

  let site = "";
  try { site = new URL(veioDe).hostname; } catch (erro) { /* sem origem */ }

  if (/Instagram/i.test(navegador) || /(^|\.)instagram\.com$/.test(site)) return "instagram";
  if (/TikTok|musical_ly|BytedanceWebview|trill/i.test(navegador) || /(^|\.)tiktok\.com$/.test(site)) return "tiktok";
  return "site-outros";
}

document.getElementById("telegram").href =
  "https://meusbots.vip/l/xf3iyevp?cv=" + origemDaVisita(navigator.userAgent, document.referrer, location.pathname);
