/* Gênesis House: cards, filtros, carrossel e página de detalhe */
(function () {
  // Lógica do Carrossel da Home (Hero)
  const heroImg = document.getElementById("hero-img");
  if (heroImg) {
    // Escolhe 5 imagens aleatórias do catálogo
    const imagensRandom = [...PRODUTOS].sort(() => 0.5 - Math.random()).slice(0, 5).map(p => p.imagens[0]);
    let indexHero = 0;
    
    // Define a primeira imagem
    heroImg.src = imagensRandom[indexHero]; 
    
    // Pré-carrega as imagens para não haver flashes brancos na troca
    imagensRandom.forEach(src => { const img = new Image(); img.src = src; });

    setInterval(() => {
      // Efeito de fade out
      heroImg.style.opacity = 0;
      
      setTimeout(() => {
        // Troca a imagem e faz fade in
        indexHero = (indexHero + 1) % imagensRandom.length;
        heroImg.src = imagensRandom[indexHero];
        heroImg.style.opacity = 1;
      }, 600); // Sincronizado com a transição do CSS
      
    }, 4500); // Muda a cada 4.5 segundos
  }
  const { ICON, waLink, preco } = window.GH;
  const $ = (s, r = document) => r.querySelector(s);
  const sem = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const msgBase = (p) => `Olá! Tenho interesse no produto: ${p.nome} (${preco(p.preco)}). Ainda está disponível?`;

  function cardHTML(p) {
    const url = `produto-detalhe.html?id=${p.id}`;
    return `<article class="card">
      <a class="card-img" href="${url}" aria-label="Ver detalhes de ${p.nome}"><img src="${p.imagens[0]}" alt="${p.nome}" data-nome="${p.nome}" loading="lazy"></a>
      <div class="card-body">
        <p class="card-cat">${p.categoria}, ${p.genero}</p>
        <h3><a href="${url}">${p.nome}</a></h3>
        <p class="price">${preco(p.preco)}</p>
        <a class="btn btn-wa btn-sm" href="${waLink(msgBase(p))}" target="_blank" rel="noopener" aria-label="Encomendar ${p.nome} pelo WhatsApp">${ICON.whatsapp} Encomendar</a>
      </div></article>`;
  }

  // Home: carrossel de destaques
  const track = $("#carrossel-track");
  if (track) {
    const destaques = ["Roupa", "Acessórios", "Perfumes", "Calçado"].flatMap((c) => PRODUTOS.filter((p) => p.categoria === c).slice(0, 2));
    track.innerHTML = destaques.map(cardHTML).join("");
    const passo = () => track.clientWidth * 0.8;
    $("#car-prev").addEventListener("click", () => track.scrollBy({ left: -passo(), behavior: "smooth" }));
    $("#car-next").addEventListener("click", () => track.scrollBy({ left: passo(), behavior: "smooth" }));
  }

  // Home: grelha de categorias
  const cats = $("#categorias-grid");
  if (cats) {
    cats.innerHTML = ["Roupa", "Acessórios", "Perfumes", "Calçado"].map((c) => {
      const p = PRODUTOS.find((x) => x.categoria === c);
      return `<a class="cat-card" href="produtos.html?cat=${encodeURIComponent(c)}" aria-label="Ver ${c}"><img src="${p.imagens[1]}" alt="Categoria ${c}" data-nome="${c}" loading="lazy"><span>${c}</span></a>`;
    }).join("");
  }

  // Catálogo com pesquisa e filtros
  const grid = $("#grelha-produtos");
  if (grid) {
    const CATS = ["Todos", "Roupa", "Acessórios", "Perfumes", "Calçado"], GENS = ["Todas", "Feminina", "Masculina", "Unissexo"];
    const inicial = new URLSearchParams(location.search).get("cat");
    const estado = { cat: CATS.includes(inicial) ? inicial : "Todos", gen: "Todas", q: "" };

    const chips = (el, lista, chave) => {
      el.innerHTML = lista.map((v) => `<button type="button" class="chip" aria-pressed="${estado[chave] === v}" data-v="${v}">${v}</button>`).join("");
      el.addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        estado[chave] = b.dataset.v;
        el.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
        render();
      });
    };
    chips($("#chips-cat"), CATS, "cat");
    chips($("#chips-gen"), GENS, "gen");
    $("#busca").addEventListener("input", (e) => { estado.q = sem(e.target.value.trim()); render(); });

    function render() {
      const lista = PRODUTOS.filter((p) => (estado.cat === "Todos" || p.categoria === estado.cat) && (estado.gen === "Todas" || p.genero === estado.gen) && sem(p.nome).includes(estado.q));
      $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
      grid.innerHTML = lista.length ? lista.map(cardHTML).join("") : `<p class="empty">Nenhum produto corresponde à tua pesquisa. Experimenta outro filtro ou limpa a pesquisa.</p>`;
    }
    render();
  }

  // Página de detalhe
  const det = $("#detalhe");
  if (det) {
    const COR = { Branco: "#FFFFFF", Preto: "#1A1A1A", Azul: "#2F4B7C", Bege: "#D9C7A7", Cinzento: "#9A9AA5", Castanho: "#6B4423", Dourado: "#B8860B", Prateado: "#C0C0C8", "Frasco dourado": "#B8860B", "Frasco transparente": "#E6EEF2", "Frasco preto": "#1A1A1A", "Frasco rosa": "#E8A9B5" };
    const id = Number(new URLSearchParams(location.search).get("id"));
    const p = PRODUTOS.find((x) => x.id === id);
    if (!p) {
      det.innerHTML = `<div class="empty"><h1>Produto não encontrado</h1><p>Este produto não existe ou foi removido.</p><a class="btn btn-gold" href="produtos.html">Ver todos os produtos</a></div>`;
    } else {
      document.title = `${p.nome} | Gênesis House`;
      const meta = $('meta[name="description"]'); if (meta) meta.content = p.descricao;
      const sel = { img: 0, cor: p.cores[0], tam: p.tamanhos[0] };
      det.innerHTML = `
        <div class="gallery"><div class="gallery-main"><img id="gal-main" alt="${p.nome}" data-nome="${p.nome}"></div><div class="gallery-thumbs" id="gal-thumbs"></div></div>
        <div class="detail-info">
          <p class="card-cat">${p.categoria}, ${p.genero}</p>
          <h1>${p.nome}</h1>
          <p class="price">${preco(p.preco)}</p>
          <p>${p.descricao}</p>
          <fieldset class="opt"><legend>Cor: <span id="cor-sel"></span></legend><div class="swatches" role="radiogroup" aria-label="Escolher cor">${p.cores.map((c) => `<button type="button" class="swatch" role="radio" data-v="${c}" aria-label="${c}" title="${c}" style="background:${COR[c] || "#D9C7A7"}"></button>`).join("")}</div></fieldset>
          <fieldset class="opt"><legend>Tamanho: <span id="tam-sel"></span></legend><div class="sizes" role="radiogroup" aria-label="Escolher tamanho">${p.tamanhos.map((t) => `<button type="button" class="size" role="radio" data-v="${t}">${t}</button>`).join("")}</div></fieldset>
          <a id="btn-enc" class="btn btn-wa" target="_blank" rel="noopener" aria-label="Encomendar ${p.nome} pelo WhatsApp">${ICON.whatsapp} Encomendar pelo WhatsApp</a>
        </div>`;
      const thumbs = $("#gal-thumbs");
      const galeria = () => {
        $("#gal-main").src = p.imagens[sel.img];
        $("#gal-main").removeAttribute("data-fb");
        thumbs.innerHTML = p.imagens.map((src, i) => i === sel.img ? "" : `<button type="button" class="thumb" data-i="${i}" aria-label="Ver imagem ${i + 1} de ${p.nome}"><img src="${src}" alt="${p.nome}, imagem ${i + 1}" data-nome="${p.nome}"></button>`).join("");
      };
      const opcoes = () => {
        $("#cor-sel").textContent = sel.cor; $("#tam-sel").textContent = sel.tam;
        det.querySelectorAll(".swatch").forEach((b) => b.setAttribute("aria-checked", b.dataset.v === sel.cor));
        det.querySelectorAll(".size").forEach((b) => b.setAttribute("aria-checked", b.dataset.v === sel.tam));
        $("#btn-enc").href = waLink(`Olá! Tenho interesse no produto: ${p.nome} (${preco(p.preco)}). Cor: ${sel.cor}. Tamanho: ${sel.tam}. Ainda está disponível?`);
      };
      thumbs.addEventListener("click", (e) => { const b = e.target.closest(".thumb"); if (b) { sel.img = Number(b.dataset.i); galeria(); } });
      det.addEventListener("click", (e) => {
        const c = e.target.closest(".swatch"), t = e.target.closest(".size");
        if (c) sel.cor = c.dataset.v; if (t) sel.tam = t.dataset.v;
        if (c || t) opcoes();
      });
      galeria(); opcoes();
    }
  }
})();
