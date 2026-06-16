/* =============================================
   ALINE ALECRIM CONDENSADO — SCRIPT.JS
============================================= */

/* ---- DADOS ---- */

// Os dados de "especiais" foram removidos da página principal.
// Mantidos abaixo apenas para uso futuro ou modal, caso necessário.
const especiais = [
  {
    id: 1,
    nome: "Bolo de Morango com Chantilly",
    preco: "R$ 89,90",
    badge: "Especial Junho",
    img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
    desc: "Massa macia de baunilha, recheio de morango fresco e cobertura de chantilly artesanal.",
  },
  {
    id: 2,
    nome: "Cupcake Red Velvet",
    preco: "R$ 12,90",
    badge: "Novidade",
    img: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=600&q=80",
    desc: "Massa aveludada vermelha com cream cheese suave e decoração especial.",
  },
  {
    id: 3,
    nome: "Bolo de Pote Caramelado",
    preco: "R$ 19,90",
    badge: "Mais Pedido",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
    desc: "Camadas de bolo, doce de leite artesanal e caramelo crocante.",
  },
  {
    id: 4,
    nome: "Torta de Limão Siciliano",
    preco: "R$ 74,90",
    badge: "Especial",
    img: "https://images.unsplash.com/photo-1519915028121-7d3463d5b1d1?w=600&q=80",
    desc: "Base de biscoito, creme de limão siciliano fresco e merengue dourado.",
  },
];

const maisPedidos = [
  {
    id: 5,
    nome: "Bolo de Chocolate Belga",
    preco: "R$ 94,90",
    badge: "Favorito",
    img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&q=80",
    desc: "Massa úmida de cacau, ganache de chocolate belga e raspas de chocolate.",
  },
  {
    id: 6,
    nome: "Bem Casado Tradicional",
    preco: "R$ 4,50",
    badge: "Clássico",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    desc: "Massa amanteigada com recheio de doce de leite ou goiabada.",
  },
  {
    id: 7,
    nome: "Brigadeiro Gourmet",
    preco: "R$ 5,90",
    badge: "Gourmet",
    img: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=600&q=80",
    desc: "Brigadeiro artesanal com chocolate belga e granulado especial.",
  },
  {
    id: 8,
    nome: "Cupcake de Cenoura",
    preco: "R$ 11,90",
    badge: null,
    img: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&q=80",
    desc: "Massa fofa de cenoura com cobertura de brigadeiro de chocolate.",
  },
];

const tradicionais = [
  {
    id: 9,
    nome: "Bolo de Cenoura com Chocolate",
    preco: "R$ 64,90",
    badge: "Tradicional",
    img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80",
    desc: "Receita clássica da Aline, sucesso de gerações.",
  },
  {
    id: 10,
    nome: "Torta de Frango Cremosa",
    preco: "R$ 69,90",
    badge: null,
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
    desc: "Massa artesanal crocante com recheio cremoso de frango temperado.",
  },
  {
    id: 11,
    nome: "Bolo de Fubá com Goiabada",
    preco: "R$ 54,90",
    badge: "Clássico",
    img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80",
    desc: "Receita mineira com fubá fino e goiabada cascão.",
  },
  {
    id: 12,
    nome: "Docinhos Sortidos (cx 20)",
    preco: "R$ 79,90",
    badge: "Festa",
    img: "https://images.unsplash.com/photo-1484887912598-33e5ef0e9d6c?w=600&q=80",
    desc: "Mix de brigadeiros, beijinhos e cajuzinhos gourmet.",
  },
];

const categorias = [
  {
    nome: "Bolos",
    qtd: "12 opções",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    href: "#",
  },
  {
    nome: "Bolos de Pote",
    qtd: "8 opções",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
    href: "#",
  },
  {
    nome: "Cupcakes",
    qtd: "10 opções",
    img: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=600&q=80",
    href: "#",
  },
  {
    nome: "Tortas",
    qtd: "6 opções",
    img: "https://images.unsplash.com/photo-1519915028121-7d3463d5b1d1?w=600&q=80",
    href: "#",
  },
  {
    nome: "Bem Casados",
    qtd: "4 opções",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    href: "#",
  },
  {
    nome: "Docinhos",
    qtd: "15 opções",
    img: "https://images.unsplash.com/photo-1484887912598-33e5ef0e9d6c?w=600&q=80",
    href: "#",
  },
  {
    nome: "Café da Manhã",
    qtd: "7 opções",
    img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
    href: "#",
  },
  {
    nome: "Para Empresas",
    qtd: "Kits especiais",
    img: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80",
    href: "#",
  },
];

const depoimentos = [
  {
    texto:
      "Os bolos da Aline são simplesmente incríveis! Cada mordida é uma experiência única. Já pedi mais de 10 vezes e nunca decepcionou. A entrega sempre no prazo e embalagem impecável.",
    nome: "Mariana S.",
    fonte: "Google ⭐⭐⭐⭐⭐",
    inicial: "M",
  },
  {
    texto:
      "Encomendei o bolo de chocolate belga para o aniversário do meu filho e foi um sucesso absoluto! Todo mundo perguntou onde tinha comprado. Com certeza voltarei a pedir.",
    nome: "Roberto A.",
    fonte: "Instagram ⭐⭐⭐⭐⭐",
    inicial: "R",
  },
  {
    texto:
      "Os cupcakes red velvet são de outro mundo! Levei para o trabalho e em 10 minutos acabaram tudo. A Aline caprichou demais na apresentação e no sabor. Recomendo muito!",
    nome: "Fernanda L.",
    fonte: "WhatsApp ⭐⭐⭐⭐⭐",
    inicial: "F",
  },
];

/* ---- RENDERIZAÇÃO DE CARDS ---- */

function criarCardProduto(produto) {
  return `
    <div class="produto-card" data-id="${produto.id}">
      <div class="produto-img">
        <img src="${produto.img}" alt="${produto.nome}" loading="lazy" />
        ${produto.badge ? `<span class="produto-badge">${produto.badge}</span>` : ""}
        <button class="produto-quick-add" data-id="${produto.id}" data-nome="${produto.nome}" data-preco="${produto.preco}">
          <i class="fas fa-shopping-bag"></i> Adicionar
        </button>
      </div>
      <div class="produto-info">
        <h3>${produto.nome}</h3>
        <p class="produto-preco"><strong>${produto.preco}</strong></p>
      </div>
    </div>
  `;
}

function renderizarGrade(containerId, produtos) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = produtos.map(criarCardProduto).join("");
}

function criarCardCategoria(cat) {
  return `
    <a class="categoria-card" href="${cat.href}">
      <div class="categoria-img">
        <img src="${cat.img}" alt="${cat.nome}" loading="lazy" />
      </div>
      <div class="categoria-info">
        <h4>${cat.nome}</h4>
        <span>${cat.qtd}</span>
      </div>
    </a>
  `;
}

function criarCardDepoimento(dep) {
  return `
    <div class="depoimento-card">
      <div class="depoimento-stars">
        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
        <i class="fas fa-star"></i><i class="fas fa-star"></i>
      </div>
      <p class="depoimento-texto">${dep.texto}</p>
      <div class="depoimento-autor">
        <div class="depoimento-avatar">${dep.inicial}</div>
        <div>
          <p class="depoimento-nome">${dep.nome}</p>
          <p class="depoimento-fonte">${dep.fonte}</p>
        </div>
      </div>
    </div>
  `;
}

/* ---- SCROLL HORIZONTAL — CARD SEM FOTO ---- */

function criarScrollCard(produto) {
  return `
    <div class="scroll-card" data-id="${produto.id}">
      <div class="scroll-card-img">
        <img src="${produto.img}" alt="${produto.nome}" loading="lazy" />
      </div>
      ${produto.badge ? `<span class="scroll-card-badge">${produto.badge}</span>` : ""}
      <p class="scroll-card-nome">${produto.nome}</p>
      <p class="scroll-card-preco"><strong>${produto.preco}</strong></p>
      <button
        class="scroll-card-add"
        data-id="${produto.id}"
        data-nome="${produto.nome}"
        data-preco="${produto.preco}"
      >
        <i class="fas fa-shopping-bag"></i> Adicionar
      </button>
    </div>
  `;
}

// Usa os "especiais" para o scroll horizontal (pode ser trocado por qualquer lista)
const produtosScroll = [...especiais, ...maisPedidos];

function initScrollPedidos() {
  const track = document.getElementById("scrollTrack");
  if (!track) return;

  // Triplicar os itens: [cópia A | original | cópia B]
  // Assim há sempre conteúdo para os dois lados sem limite visível
  const triplo = [...produtosScroll, ...produtosScroll, ...produtosScroll];
  track.innerHTML = triplo.map(criarScrollCard).join("");

  // Desabilitar scroll-behavior CSS para poder reposicionar sem animação
  track.style.scrollBehavior = "auto";

  // Largura de um "bloco" = total dos itens originais
  // Calculada após render para pegar tamanhos reais
  function getLarguraBlocoOriginal() {
    const cards = track.querySelectorAll(".scroll-card");
    const n = produtosScroll.length;
    if (!cards.length) return 0;
    // Pega posição left do primeiro card do bloco do meio (índice n)
    return cards[n].offsetLeft - cards[0].offsetLeft;
  }

  // Posiciona no meio (bloco original) sem animação
  function posicionarNoMeio() {
    track.scrollLeft = getLarguraBlocoOriginal();
  }

  // Aguarda imagens carregarem para medir corretamente
  requestAnimationFrame(() => {
    posicionarNoMeio();
  });

  // Verifica e reposiciona ciclicamente (sem animação)
  function verificarLoop() {
    const bloco = getLarguraBlocoOriginal();
    if (!bloco) return;
    // Se chegou perto do fim (bloco C), volta pro bloco original silenciosamente
    if (track.scrollLeft >= bloco * 2) {
      track.scrollLeft -= bloco;
    }
    // Se chegou perto do início (antes do bloco A), avança pro bloco original
    if (track.scrollLeft <= 0) {
      track.scrollLeft += bloco;
    }
  }

  track.addEventListener("scroll", verificarLoop, { passive: true });

  const SCROLL_AMOUNT = 240;

  // Botões: ativa scroll suave manualmente
  document.getElementById("scrollPrev")?.addEventListener("click", () => {
    smoothScroll(track, -SCROLL_AMOUNT);
  });
  document.getElementById("scrollNext")?.addEventListener("click", () => {
    smoothScroll(track, SCROLL_AMOUNT);
  });

  // Scroll suave manual (sem CSS scroll-behavior, para não conflitar com o loop)
  function smoothScroll(el, delta) {
    const start = el.scrollLeft;
    const end = start + delta;
    const duration = 320;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      el.scrollLeft = start + (end - start) * ease;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Clique no card (não no botão) abre modal
  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".scroll-card-add");
    if (btn) {
      e.stopPropagation();
      adicionarAoCarrinho(btn.dataset.nome);
      return;
    }
    const card = e.target.closest(".scroll-card");
    if (card) {
      const id = parseInt(card.dataset.id);
      const todos = [...especiais, ...maisPedidos, ...tradicionais];
      const produto = todos.find((p) => p.id === id);
      if (produto) abrirModal(produto);
    }
  });

  // Suporte a arrasto com mouse (drag-to-scroll)
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    track.style.cursor = "grabbing";
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  track.addEventListener("mouseleave", () => { isDown = false; track.style.cursor = ""; });
  track.addEventListener("mouseup", () => { isDown = false; track.style.cursor = ""; });
  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.scrollLeft = scrollLeft - walk;
  });
}

/* ---- MODAL DE PRODUTO ---- */

let modalOverlay = null;

function criarModal() {
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "modalOverlay";
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <button class="modal-close" id="modalClose" aria-label="Fechar">
        <i class="fas fa-times"></i>
      </button>
      <h3 id="modalNome"></h3>
      <p class="preco" id="modalPreco"></p>
      <p id="modalDesc"></p>
      <div class="modal-actions">
        <a href="https://wa.me/5561999999999" class="btn btn-primary" target="_blank">
          <i class="fab fa-whatsapp"></i> Pedir pelo WhatsApp
        </a>
        <button class="btn btn-outline" id="modalAdd">
          <i class="fas fa-shopping-bag"></i> Adicionar ao Carrinho
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) fecharModal();
  });
  overlay.querySelector("#modalClose").addEventListener("click", fecharModal);
  overlay.querySelector("#modalAdd").addEventListener("click", () => {
    const nome = overlay.querySelector("#modalNome").textContent;
    fecharModal();
    adicionarAoCarrinho(nome);
  });

  return overlay;
}

function abrirModal(produto) {
  if (!modalOverlay) modalOverlay = criarModal();
  modalOverlay.querySelector("#modalNome").textContent = produto.nome;
  modalOverlay.querySelector("#modalPreco").textContent = produto.preco;
  modalOverlay.querySelector("#modalDesc").textContent = produto.desc;
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function fecharModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharModal();
});

/* ---- CARRINHO ---- */

let cartCount = 0;

function atualizarContadorCarrinho() {
  const badge = document.querySelector(".cart-count");
  if (badge) badge.textContent = cartCount;
}

function adicionarAoCarrinho(nome) {
  cartCount++;
  atualizarContadorCarrinho();
  mostrarToast(`"${nome}" adicionado ao carrinho!`);
}

/* ---- TOAST ---- */

let toastEl = null;
let toastTimer = null;

function criarToast() {
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<i class="fas fa-check-circle"></i><span id="toastMsg"></span>`;
  document.body.appendChild(t);
  return t;
}

function mostrarToast(msg) {
  if (!toastEl) toastEl = criarToast();
  toastEl.querySelector("#toastMsg").textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
}

/* ---- HERO SLIDER ---- */

let currentSlide = 0;
let sliderInterval = null;
const SLIDE_DURATION = 5000;

function initSlider() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  if (!slides.length) return;

  function goTo(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide]?.classList.remove("active");
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dots[currentSlide]?.classList.add("active");

    const content = slides[currentSlide].querySelector(".slide-content");
    if (content) {
      content.querySelectorAll("[style*='animation']").forEach((el) => {
        el.style.animation = "none";
        el.offsetHeight;
        el.style.animation = "";
      });
    }
  }

  function nextSlide() {
    goTo(currentSlide + 1);
  }

  function startAuto() {
    sliderInterval = setInterval(nextSlide, SLIDE_DURATION);
  }

  function stopAuto() {
    clearInterval(sliderInterval);
  }

  document.getElementById("prevSlide")?.addEventListener("click", () => {
    stopAuto(); goTo(currentSlide - 1); startAuto();
  });
  document.getElementById("nextSlide")?.addEventListener("click", () => {
    stopAuto(); goTo(currentSlide + 1); startAuto();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => { stopAuto(); goTo(i); startAuto(); });
  });

  const slider = document.getElementById("heroSlider");
  if (slider) {
    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) { stopAuto(); goTo(currentSlide + (dx < 0 ? 1 : -1)); startAuto(); }
    });
  }

  startAuto();
}

/* ---- HEADER SCROLL ---- */

function initHeader() {
  const header = document.getElementById("header");
  if (!header) return;
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });
}

/* ---- BACK TO TOP ---- */

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---- HAMBURGER / MOBILE NAV ---- */

function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  if (!hamburger) return;

  const mobileNav = document.createElement("nav");
  mobileNav.className = "mobile-nav";
  mobileNav.id = "mobileNav";
  mobileNav.innerHTML = `
    <a href="#">Nossos Produtos</a>
    <a href="#">Bolos</a>
    <a href="#">Bolos de Pote</a>
    <a href="#">Cupcakes</a>
    <a href="#">Tortas</a>
    <a href="#">Bem Casados</a>
    <a href="#">Docinhos</a>
    <a href="#">Nossa História</a>
    <a href="#">Nosso Café</a>
    <a href="#">Onde Entregamos</a>
    <a href="#">Pontos de Venda</a>
    <a href="#">Para Sua Empresa</a>
    <a href="#">Cardápio</a>
    <div class="mobile-cta">
      <a href="https://wa.me/5561999999999" class="btn btn-primary" target="_blank">
        <i class="fab fa-whatsapp"></i> Falar no WhatsApp
      </a>
    </div>
  `;
  document.body.appendChild(mobileNav);

  function toggleNav() {
    const isOpen = mobileNav.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  hamburger.addEventListener("click", toggleNav);

  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      hamburger.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

/* ---- NEWSLETTER ---- */

function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    if (input && input.value) {
      mostrarToast("Cadastro realizado! Seu cupom de 15% chegará em breve.");
      input.value = "";
    }
  });
}

/* ---- EVENTOS DE PRODUTO (delegação — grade com foto) ---- */

function initProdutoEvents() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".produto-quick-add");
    if (btn) {
      e.stopPropagation();
      adicionarAoCarrinho(btn.dataset.nome);
      return;
    }

    const card = e.target.closest(".produto-card");
    if (card) {
      const id = parseInt(card.dataset.id);
      const todos = [...especiais, ...maisPedidos, ...tradicionais];
      const produto = todos.find((p) => p.id === id);
      if (produto) abrirModal(produto);
    }
  });
}

/* ---- ANIMAÇÃO SCROLL (IntersectionObserver) ---- */

function initScrollReveal() {
  if (!("IntersectionObserver" in window)) return;

  const style = document.createElement("style");
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity .6s ease, transform .6s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    ".produto-card, .scroll-card, .categoria-card, .depoimento-card, .diferencial-item, .section-header"
  );

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    obs.observe(el);
  });
}

/* ---- INIT ---- */

document.addEventListener("DOMContentLoaded", () => {
  // Scroll horizontal sem foto (substitui "Especiais de Junho")
  initScrollPedidos();

  // Grades com foto
  renderizarGrade("maisPedidosGrid", maisPedidos);
  renderizarGrade("tradicionaisGrid", tradicionais);

  const catGrid = document.getElementById("categoriasGrid");
  if (catGrid) catGrid.innerHTML = categorias.map(criarCardCategoria).join("");

  const depSlider = document.getElementById("depoimentosSlider");
  if (depSlider) depSlider.innerHTML = depoimentos.map(criarCardDepoimento).join("");

  // Inicializa funcionalidades
  initSlider();
  initHeader();
  initBackToTop();
  initMobileNav();
  initNewsletter();
  initProdutoEvents();
  initScrollReveal();
});