/* © Livia — Todos os direitos reservados */
//(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ano no rodapé
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav com blur ao rolar
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 20) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  });

  // Glow que segue o cursor (assinatura visual)
  var glow = document.getElementById("cursorGlow");
  if (glow && !reduceMotion) {
    window.addEventListener("mousemove", function (e) {
      glow.style.transform = "translate(" + e.clientX + "px, " + e.clientY + "px)";
    });
  } else if (glow) {
    glow.style.display = "none";
  }

  // Scroll reveal
  var revealTargets = document.querySelectorAll(
    ".about-inner, .section-title, .project, .stack-grid, .contact-inner"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach(function (el) { observer.observe(el); });

  // ---- Deterrentes cosméticos de cópia (não impedem inspeção real) ----
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  console.log("%cEsse código é de autoria da Livia.", "font-weight:bold;font-size:14px;");
  console.log("%cCurioso(a)? Bacana — mas copiar sem crédito não é maneiro. 😉", "color:#7c6cf6;");
//})();

/* 
  © Livia — Todos os direitos reservados
  
  Este arquivo controla os pequenos comportamentos interativos da página:
  1. Mostrar o ano atual no rodapé
  2. Dar um efeito de "vidro" na barra de navegação quando rola a página
  3. Fazer um brilho seguir o cursor do mouse
  4. Fazer os elementos aparecerem suavemente conforme o usuário rola a tela
  5. Bloquear o botão direito do mouse (só estética, não impede nada de verdade)
*/

// Verifica se o usuário pediu pro sistema operacional reduzir animações
// (acessibilidade — algumas pessoas sentem mal-estar com muito movimento na tela)
var prefereMenosAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


// 1. Mostra o ano atual no rodapé (ex: "© 2026 Livia")
function atualizarAnoNoRodape() {
  var elementoAno = document.getElementById("year");
  if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
  }
}


// 2. Adiciona uma classe no menu quando o usuário rola a página,
// isso é usado no CSS pra mostrar uma linha/borda no menu
function configurarMenuAoRolar() {
  var menu = document.getElementById("nav");
  if (!menu) return;

  window.addEventListener("scroll", function () {
    var passouDoTopo = window.scrollY > 20;

    if (passouDoTopo) {
      menu.classList.add("scrolled");
    } else {
      menu.classList.remove("scrolled");
    }
  });
}


// 3. Faz o brilho roxo seguir a posição do mouse na tela
function configurarBrilhoDoCursor() {
  var brilho = document.getElementById("cursorGlow");
  if (!brilho) return;

  // Se a pessoa pediu menos animação, simplesmente esconde o efeito
  if (prefereMenosAnimacao) {
    brilho.style.display = "none";
    return;
  }

  window.addEventListener("mousemove", function (evento) {
    var x = evento.clientX;
    var y = evento.clientY;
    brilho.style.transform = "translate(" + x + "px, " + y + "px)";
  });
}


// 4. Faz seções da página aparecerem suavemente (fade + subida)
// conforme entram na tela durante o scroll
function configurarAnimacaoAoAparecer() {
  var seletor = ".about-inner, .section-title, .project, .stack-grid, .contact-inner";
  var elementos = document.querySelectorAll(seletor);

  // Adiciona a classe que deixa o elemento invisível no início (definida no CSS)
  elementos.forEach(function (elemento) {
    elemento.classList.add("reveal");
  });

  // O IntersectionObserver "observa" cada elemento e avisa quando ele
  // entra na área visível da tela
  var observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        var elementoApareceu = entrada.isIntersecting;

        if (elementoApareceu) {
          entrada.target.classList.add("is-visible"); // dispara a animação no CSS
          observador.unobserve(entrada.target); // já apareceu, não precisa mais observar
        }
      });
    },
    { threshold: 0.15 } // dispara quando 15% do elemento já está visível
  );

  elementos.forEach(function (elemento) {
    observador.observe(elemento);
  });
}


// 5. Bloqueia o menu de botão direito (só um "sinalizador" visual,
// não impede de fato que alguém copie o código — isso não existe)
function bloquearBotaoDireito() {
  document.addEventListener("contextmenu", function (evento) {
    evento.preventDefault();
  });
}


// Mensagens que aparecem no console do navegador (F12), só de curiosidade
function mostrarMensagemNoConsole() {
  console.log("%cEsse código é de autoria da Livia.", "font-weight:bold;font-size:14px;");
  console.log("%cCurioso(a)? Bacana — mas copiar sem crédito não é maneiro. 😉", "color:#7c6cf6;");
}


// Roda todas as funções acima quando a página carrega
function iniciar() {
  atualizarAnoNoRodape();
  configurarMenuAoRolar();
  configurarBrilhoDoCursor();
  configurarAnimacaoAoAparecer();
  bloquearBotaoDireito();
  mostrarMensagemNoConsole();
}

iniciar();