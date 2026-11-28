/* Vida Fit · lógica da página (lê window.VF de js/dados.js) */
(() => {
  const V = window.VF;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reais = (v, c = true) => "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: c ? 2 : 0, maximumFractionDigits: c ? 2 : 0 });
  const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const DIAS3 = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const UN = V.unidades;
  if (V.demo) document.body.classList.add("demo-on");

  /* ---------- fotos ---------- */
  const urlFoto = (k, w = 1400) => { const f = V.fotos[k]; return typeof f === "number" ? `https://images.pexels.com/photos/${f}/pexels-photo-${f}.jpeg?auto=compress&cs=tinysrgb&w=${w}` : f; };
  const pinta = (el, k, w) => { el.style.backgroundImage = `url("${urlFoto(k, w)}")`; el.classList.add("foto"); if (V.demo && typeof V.fotos[k] === "number") el.classList.add("foto-demo"); };
  $$("[data-foto]").forEach((el) => pinta(el, el.dataset.foto, 1200));
  $$("[data-fachada]").forEach((el) => (el.style.backgroundImage = `url("${UN[el.dataset.fachada].fachada}")`));

  /* ---------- hora de Brasília e status ---------- */
  const agora = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute };
  };
  const emMin = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  const hh = (h) => h.replace(":00", "h").replace(":", "h");
  function status() {
    const { dia, min } = agora(), h = V.horarios[dia];
    if (h && min >= emMin(h[0]) && min < emMin(h[1])) {
      const falta = emMin(h[1]) - min;
      return { aberto: true, txt: falta <= 60 ? `Aberta · fecha em ${falta} min` : `Aberta agora · até ${hh(h[1])}` };
    }
    if (h && min < emMin(h[0])) return { aberto: false, txt: `Fechada · abre hoje ${hh(h[0])}` };
    for (let i = 1; i < 8; i++) { const d = (dia + i) % 7, x = V.horarios[d]; if (x) return { aberto: false, txt: `Fechada · abre ${i === 1 ? "amanhã" : DIAS[d].toLowerCase()} ${hh(x[0])}` }; }
    return { aberto: false, txt: "Fechada" };
  }
  function pintaStatus() {
    const s = status();
    $$("[data-status-un]").forEach((el) => { el.className = s.aberto ? "st-aberto" : ""; el.innerHTML = `<i class="st-ponto"></i>${esc(s.txt)}`; });
    $$(".unid-st").forEach((el) => { el.classList.toggle("st-aberto", s.aberto); el.innerHTML = `<i class="st-ponto"></i>${esc(s.txt)}`; });
    $("#barraSt").textContent = s.txt;
  }

  /* ---------- apps de benefício (Wellhub / TotalPass) ---------- */
  var appSel = V.apps[0];
  function desenhaApps() {
    const box = $("#apps"); if (!box || !V.apps.length) return;
    const u = UN[un] || UN.norte;
    box.innerHTML = `
      <div class="apps-txt">
        <p class="apps-sobre">App de benefício</p>
        <h3>Tem ${V.apps.map(esc).join(" ou ")}? <span>Você já treina aqui.</span></h3>
        <div class="apps-tiles" role="radiogroup" aria-label="Qual app você tem">
          ${V.apps.map((a) => `<button type="button" class="app-tile" role="radio" data-app="${esc(a)}" aria-checked="${a === appSel}"><b>${esc(a)}</b><small>Aceito nas 2 unidades</small></button>`).join("")}
        </div>
      </div>
      <div class="apps-passos">
        <ol>
          <li><i>1</i><span>Abra o app do <b>${esc(appSel)}</b></span></li>
          <li><i>2</i><span>Busque <b>Vida Fit ${esc(u.nome)}</b></span></li>
          <li><i>3</i><span>Faça o check-in e mostre na recepção</span></li>
        </ol>
        <a class="btn btn-vidro" href="#" data-wa data-msg-app="${esc(appSel)}">Tirar dúvida sobre o ${esc(appSel)}</a>
      </div>`;
  }

  /* ---------- já é aluno: app, grupo VIP, assinar online ---------- */
  const ehIos = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const ICA = {
    app: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 6h4M9.5 11h5M9.5 14h3"/>',
    vip: '<path d="M4 18l1.2-3.6A7.5 7.5 0 1 1 8 17.5z"/><path d="M9 10h6M9 13h4"/>',
    cartao: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  };
  function desenhaAluno() {
    const box = $("#alunoCards"), A = V.aluno; if (!box || !A) return;
    const u = UN[un] || UN.norte;
    $("#alunoUn").textContent = u.nome;
    const lojas = [["Android", A.appAndroid, !ehIos], ["iPhone", A.appIos, ehIos]].sort((a, b) => b[2] - a[2]);
    const cards = [
      { ic: "app", t: `App ${A.appNome}`, d: "Sua ficha de treino no celular, lembrete de água e reserva de aula. Entre com o e-mail cadastrado na recepção.",
        btns: lojas.map(([n, l, rec]) => `<a class="btn ${rec ? "btn-acc" : "btn-vidro"}" href="${esc(l)}" target="_blank" rel="noopener">${n}</a>`).join("") },
      A.grupoVip && { ic: "vip", t: "Grupo VIP no WhatsApp", d: "Promoções, avisos de feriado e novidades das duas unidades antes de todo mundo.",
        btns: `<a class="btn btn-vidro" href="${esc(A.grupoVip)}" target="_blank" rel="noopener">Entrar no grupo</a>` },
      u.assinar && { ic: "cartao", t: "Assine ou renove online", d: "Escolha o plano e pague pelo sistema da própria academia, sem fila na recepção.",
        btns: `<a class="btn btn-vidro" href="${esc(u.assinar)}" target="_blank" rel="noopener">Assinar na ${esc(u.curto)}</a>` },
    ].filter(Boolean);
    box.innerHTML = cards.map((c) => `<article class="aluno-card"><svg viewBox="0 0 24 24" aria-hidden="true">${ICA[c.ic]}</svg><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p><div class="aluno-btns">${c.btns}</div></article>`).join("");
    const linha = $("#assinarLinha");
    if (linha) linha.innerHTML = u.assinar ? `Prefere fechar sozinho? <a href="${esc(u.assinar)}" target="_blank" rel="noopener">Assine online na unidade ${esc(u.nome)} →</a>` : "";
  }

  /* ---------- unidade escolhida ---------- */
  let un = localStorage.getItem("vf-unidade") || "norte";
  if (!UN[un]) un = "norte";
  function escolhe(novo, avisar) {
    if (!UN[novo]) return;
    un = novo;
    localStorage.setItem("vf-unidade", un);
    document.documentElement.dataset.un = un;
    $$(".troca button").forEach((b) => b.setAttribute("aria-checked", b.dataset.un === un));
    $$(".fachada").forEach((f) => f.classList.toggle("ativa", f.dataset.un === un));
    $$(".unid").forEach((u) => u.classList.toggle("ativa", u.dataset.un === un));
    $("#barraUn").textContent = UN[un].nome;
    const m = $("#mapa"), q = `${UN[un].lat},${UN[un].lon} (Vida Fit ${UN[un].nome})`;
    m.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
    m.title = `Mapa da Vida Fit ${UN[un].nome}`;
    if (passe) passe.marcaUn();
    desenhaApps();
    desenhaAluno();
    const neon = $("[data-neon]"); neon.classList.remove("ligando"); void neon.offsetWidth; neon.classList.add("ligando");
    if (avisar) toast(`Unidade ${UN[un].nome} selecionada`);
  }
  $$(".troca button").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.un, true)));
  $$(".fachada").forEach((f) => f.addEventListener("click", () => {
    escolhe(f.dataset.un, true);
    if (matchMedia("(max-width: 760px)").matches) return;
    $("#estrutura").scrollIntoView({ behavior: "smooth" });
  }));

  /* ---------- a mais perto de mim (a localização fica só no aparelho) ---------- */
  const distKm = (a, b, c, d) => { const r = (x) => (x * Math.PI) / 180, R = 6371; const dl = r(c - a), dn = r(d - b); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  $("#maisPerto").addEventListener("click", () => {
    const nota = $("#pertoNota");
    if (!navigator.geolocation) { nota.textContent = "Seu navegador não informa a localização. Escolha a unidade numa das fotos."; return; }
    nota.textContent = "Procurando a unidade mais perto…";
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude: la, longitude: lo } = pos.coords;
      const ds = Object.entries(UN).map(([k, u]) => [k, distKm(la, lo, u.lat, u.lon)]).sort((a, b) => a[1] - b[1]);
      escolhe(ds[0][0]);
      const fmt = (k) => (k < 1 ? `${Math.round(k * 1000)} m` : `${k.toFixed(1).replace(".", ",")} km`);
      nota.textContent = `A ${UN[ds[0][0]].nome} fica a ${fmt(ds[0][1])} de você (a ${UN[ds[1][0]].curto} fica a ${fmt(ds[1][1])}).`;
    }, () => { nota.textContent = "Sem acesso à localização. Toque na foto da unidade que você prefere."; }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  });

  /* ---------- faixa de confiança ---------- */
  const total = UN.norte.avaliacoes + UN.sul.avaliacoes;
  const itens = [`<b>4,4 ★</b> nas duas unidades`, `<b>${total}</b> avaliações no Google`, `Aberta <b>domingo e feriado</b>`, `Aceita <b>Wellhub</b> e <b>TotalPass</b>`, `Entrada por <b>reconhecimento facial</b>`, `Adesão <b>R$ 0</b>`, `<b>5h às 23h</b> de segunda a sexta`];
  $("#confia").innerHTML = [...itens, ...itens].map((t) => `<span>${t}</span>`).join("");
  $("#depTotal").textContent = `${total} avaliações no Google, nas duas unidades`;

  /* ---------- estrutura (bento) ---------- */
  const tiles = [
    ["salao", "Salão de musculação", "Aparelhos novos e bem conservados", "t1"],
    ["coletiva", "Aulas coletivas", "Sala própria com luz e som", "t2"],
    ["bike", "Bike indoor", "Pedal no escuro, no ritmo", "t3"],
    ["cardio", "Cardio", "Esteiras e bikes", "t4"],
    ["vestiario", "Vestiário", "Chuveiro quente e armários", "t5"],
  ];
  $("#bento").innerHTML = tiles.map(([k, t, d, c]) => `<figure class="tile ${c}"><div class="foto" data-f="${k}"></div><figcaption><b>${t}</b><small>${d}</small></figcaption></figure>`).join("");
  $$("#bento .foto").forEach((el) => pinta(el, el.dataset.f, 1000));

  /* ---------- benefícios ---------- */
  const IC = {
    rosto: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="9.5" cy="10" r=".6"/><circle cx="14.5" cy="10" r=".6"/><path d="M9 15c1.5 1.3 4.5 1.3 6 0M12 10v3"/>',
    app: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 6h4M9.5 11h5M9.5 14h3"/>',
    aval: '<path d="M8 3h8l1 3H7z"/><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 12l2 2 4-4M9 17h6"/>',
    coletiva: '<circle cx="7" cy="7" r="2.3"/><circle cx="17" cy="7" r="2.3"/><circle cx="12" cy="5" r="2.3"/><path d="M3 20c0-3 2-5 4-5s4 2 4 5M13 20c0-3 2-5 4-5s4 2 4 5M8 15c.8-2 2.3-3 4-3s3.2 1 4 3"/>',
    chuveiro: '<path d="M4 20V8a4 4 0 0 1 8 0"/><path d="M8.5 10h7l-1 2h-5z"/><path d="M10 15v1.5M12 15v2.5M14 15v1.5M11 19.5v.5M13 19.5v.5"/>',
    armario: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M9 10v2M15 10v2M6 6h3M15 6h3"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
    programa: '<path d="M12 2l2.6 6.3L21 9l-5 4.4L17.5 20 12 16.7 6.5 20 8 13.4 3 9l6.4-.7z"/>',
  };
  $("#benef").innerHTML = V.beneficios.map((b) => `<li class="revela"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[b.ic] || IC.programa}</svg><b>${esc(b.t)}</b><span>${esc(b.d.replace(/\s*\(CONFIRMAR\)/, ""))}</span></li>`).join("");

  /* ---------- aulas coletivas ---------- */
  $("#aulas").innerHTML = V.coletivas.map((a) => `
    <a class="aula-card revela" href="#" data-wa data-msg-aula="${esc(a.nome)}">
      <div class="foto" data-f="${a.foto}"></div>
      <div class="aula-in"><h3>${esc(a.nome)}</h3><p>${esc(a.txt)}</p><em>Ver horários <span aria-hidden="true">→</span></em></div>
    </a>`).join("");
  $$("#aulas .foto").forEach((el) => pinta(el, el.dataset.f, 900));

  /* ---------- planos ---------- */
  let ver = "mes";
  const menor = Math.min(...V.planos.map((p) => p.preco));
  $("#aPartir").textContent = `${reais(menor / 30)} por dia.`;
  $("#planosObs").textContent = V.planosObs;
  function desenhaPlanos() {
    $("#planosLista").innerHTML = V.planos.map((p, i) => {
      const v = ver === "mes" ? p.preco : p.preco / 30;
      const de = p.de ? `de <s>${reais(ver === "mes" ? p.de : p.de / 30)}</s> por` : (ver === "dia" ? `${reais(p.preco)} por mês` : "&nbsp;");
      return `<article class="plano${i === 0 ? " top" : ""}">
        <span class="plano-selo">${esc(p.selo)}</span>
        <h3>${esc(p.nome)}</h3>
        <p class="plano-de${de === "&nbsp;" ? " vazio" : ""}">${de}</p>
        <p class="plano-preco"><small class="rs">R$</small><strong>${v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong><small>/${ver === "mes" ? "mês" : "dia"}</small></p>
        <p class="plano-inc">${esc(p.inclui)}</p>
        <a class="btn ${i === 0 ? "btn-acc" : "btn-vidro"}" href="#" data-wa data-msg-plano="${p.id}">Quero o ${esc(p.nome.split(" ")[0])}</a>
      </article>`;
    }).join("");
  }
  $$(".ver button").forEach((b) => b.addEventListener("click", () => { ver = b.dataset.ver; $$(".ver button").forEach((x) => x.setAttribute("aria-checked", x === b)); desenhaPlanos(); }));
  desenhaPlanos();
  $("#apps").addEventListener("click", (e) => {
    const b = e.target.closest(".app-tile"); if (!b) return;
    appSel = b.dataset.app; desenhaApps();
  });
  const mi = V.planos.find((p) => p.id === "melhor");
  if (mi) { $("#melhorPor").textContent = reais(mi.preco); $("#melhorDe").textContent = reais(mi.de || mi.preco); }

  /* ---------- exclusive ---------- */
  $("#exclTexto").textContent = V.exclusive.texto;
  $("#exclItens").innerHTML = V.exclusive.itens.map((t) => `<li>${esc(t)}</li>`).join("");

  /* ---------- passe da aula grátis ---------- */
  const PER = [["Manhã", 300, 720], ["Tarde", 720, 1080], ["Noite", 1080, 1380]];
  const sel = { dia: null, per: null };
  const chip = (txt, val, sub = "", on = false) => `<button type="button" class="chip" data-v="${val}" aria-pressed="${on}">${esc(txt)}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
  const dias = [];
  (() => {
    const { dia, min } = agora();
    for (let i = 0; dias.length < 7 && i < 10; i++) {
      const wd = (dia + i) % 7, h = V.horarios[wd]; if (!h) continue;
      if (i === 0 && min > emMin(h[1]) - 60) continue;
      const d = new Date(Date.now() + i * 864e5);
      dias.push({ wd, rot: i === 0 ? "Hoje" : i === 1 ? "Amanhã" : DIAS3[wd], data: d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "America/Sao_Paulo" }) });
    }
  })();
  const passe = {
    marcaUn() { $("#pUn").innerHTML = Object.entries(UN).map(([k, u]) => chip(u.nome, k, u.endereco.split(",")[0], k === un)).join(""); resumo(); },
  };
  $("#pDia").innerHTML = dias.map((d, i) => chip(d.rot, i, d.data)).join("");
  function desenhaPer() {
    const d = sel.dia != null ? dias[sel.dia] : null, h = V.horarios[d ? d.wd : 1];
    const lista = PER.map(([n, a, b]) => { const ini = Math.max(a, emMin(h[0])), fim = Math.min(b, emMin(h[1])); return fim - ini >= 60 ? [n, `${Math.floor(ini / 60)}h–${Math.floor(fim / 60)}h`] : null; }).filter(Boolean);
    if (sel.per && !lista.some(([n]) => n === sel.per)) sel.per = null;
    $("#pPer").innerHTML = lista.map(([n, f]) => chip(n, n, f, n === sel.per)).join("");
  }
  desenhaPer();
  $("#pUn").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) escolhe(c.dataset.v); });
  $("#pDia").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (!c) return; sel.dia = sel.dia === +c.dataset.v ? null : +c.dataset.v; $$("#pDia .chip").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.v === sel.dia)); desenhaPer(); resumo(); });
  $("#pPer").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (!c) return; sel.per = sel.per === c.dataset.v ? null : c.dataset.v; $$("#pPer .chip").forEach((x) => x.setAttribute("aria-pressed", x.dataset.v === sel.per)); resumo(); });
  $("#pNome").addEventListener("input", resumo);
  const quando = (d) => (d.rot === "Hoje" || d.rot === "Amanhã" ? d.rot.toLowerCase() : DIAS[d.wd].toLowerCase()) + ` (${d.data})`;
  function resumo() {
    const el = $("#pResumo"); if (!el) return;
    const d = sel.dia != null ? dias[sel.dia] : null;
    if (!d || !sel.per) { el.textContent = !d ? "Escolha o dia e o período." : "Agora escolha o período."; return; }
    el.innerHTML = `Aula grátis na <b>${esc(UN[un].nome)}</b>, ${esc(quando(d))}, de <b>${esc(sel.per.toLowerCase())}</b>.`;
  }
  $("#passe").addEventListener("submit", (e) => {
    e.preventDefault();
    if (sel.dia == null || !sel.per) { toast(sel.dia == null ? "Escolha o dia da aula" : "Escolha o período"); return; }
    const nome = $("#pNome").value.trim();
    zap(`Olá! ${nome ? `Sou ${nome} e ` : ""}quero agendar uma aula grátis na Vida Fit ${UN[un].nome}.\nDia: ${quando(dias[sel.dia])}\nPeríodo: ${sel.per.toLowerCase()}`);
  });

  /* ---------- depoimentos ---------- */
  const dep = V.depoimentos.map((d) => `<blockquote class="dep"><p>“${esc(d.txt)}”</p><footer>${esc(d.nome)}<span>${esc(UN[d.un].nome)} · ★★★★★</span></footer></blockquote>`).join("");
  $("#depTrilho").innerHTML = dep + dep;
  $$("#depTrilho .dep").slice(V.depoimentos.length).forEach((el) => el.setAttribute("aria-hidden", "true"));

  /* ---------- unidades ---------- */
  const { dia: hoje } = agora();
  $("#unids").innerHTML = Object.entries(UN).map(([k, u]) => `
    <article class="unid revela" data-un="${k}">
      <div class="unid-foto" style="background-image:url('${u.fachada}')"></div>
      <div class="unid-in">
        <div class="unid-topo">
          <div><h3>${esc(u.nome)}</h3><p class="unid-end">${esc(u.endereco)} · ${esc(u.bairro)}</p></div>
          <span class="unid-st"></span>
        </div>
        <p class="unid-nota"><span>★</span> ${u.nota} · ${u.avaliacoes} avaliações no Google</p>
        <table class="horas"><tbody>${[[1, "Segunda a sexta", [1, 2, 3, 4, 5]], [6, "Sábado", [6]], [0, "Domingo e feriado", [0]]].map(([d, n, ds]) => `<tr class="${ds.includes(hoje) ? "hoje" : ""}"><td>${n}</td><td>${hh(V.horarios[d][0])} – ${hh(V.horarios[d][1])}</td></tr>`).join("")}</tbody></table>
        <div class="unid-btns">
          <a class="btn btn-acc" href="#" data-wa data-un-wa="${k}">WhatsApp</a>
          <a class="btn btn-vidro" href="https://www.google.com/maps/dir/?api=1&destination=${u.lat},${u.lon}" target="_blank" rel="noopener">Como chegar</a>
          <a class="btn btn-vidro" href="tel:+55${u.fixo.replace(/\D/g, "")}">Ligar</a>
        </div>
      </div>
    </article>`).join("");
  $$(".unid").forEach((el) => el.addEventListener("click", (e) => { if (!e.target.closest("a")) escolhe(el.dataset.un); }));

  /* ---------- faq + rodapé ---------- */
  $("#faq").innerHTML = V.faq.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(r.replace(/\s*\(CONFIRMAR\)/g, ""))}</p></details>`).join("");
  $("#rodape").textContent = `Vida Fit Ceilândia Norte · ${UN.norte.endereco} · ${UN.norte.fixo}  —  Vida Fit Ceilândia Sul · ${UN.sul.endereco} · ${UN.sul.fixo}`;

  /* ---------- WhatsApp (sempre da unidade escolhida) ---------- */
  const MSG = {
    geral: () => `Olá! Vim pelo site e quero saber mais sobre a Vida Fit ${UN[un].nome}.`,
    exclusive: () => `Olá! Quero saber como funciona o Vida Fit Exclusive na unidade ${UN[un].nome}.`,
    melhor: () => `Olá! Quero saber do plano Melhor Idade na Vida Fit ${UN[un].nome}.`,
    duvida: () => `Olá! Tenho uma dúvida sobre a Vida Fit ${UN[un].nome}:`,
  };
  function zap(msg, alvo = un) {
    const link = `https://wa.me/${UN[alvo].whatsapp}?text=${encodeURIComponent(msg)}`;
    if (!V.demo) { window.open(link, "_blank", "noopener"); return; }
    $("#demoUn").textContent = UN[alvo].nome; $("#demoMsg").textContent = msg; $("#demoAbrir").href = link; $("#demo").showModal();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-wa]"); if (!a) return;
    e.preventDefault();
    if (a.dataset.msgAula) return zap(`Olá! Quero ver a grade de horários de ${a.dataset.msgAula} na Vida Fit ${UN[un].nome}.`);
    if (a.dataset.msgPlano) { const p = V.planos.find((x) => x.id === a.dataset.msgPlano); return zap(`Olá! Quero o plano ${p.nome} (${reais(p.preco)}/mês) na Vida Fit ${UN[un].nome}. Como faço?`); }
    if (a.dataset.msgApp) return zap(`Olá! Tenho ${a.dataset.msgApp} e quero treinar na Vida Fit ${UN[un].nome}. Qual plano do app é aceito e como faço o check-in?`);
    if (a.dataset.unWa) return zap(MSG.geral().replace(UN[un].nome, UN[a.dataset.unWa].nome), a.dataset.unWa);
    zap((MSG[a.dataset.msgChave] || MSG.geral)());
  });
  $("#demoFechar").onclick = () => $("#demo").close();
  $("#demoAbrir").addEventListener("click", () => $("#demo").close());
  $("#demo").addEventListener("click", (e) => { if (e.target.id === "demo") $("#demo").close(); });

  let tT; function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("vis"); clearTimeout(tT); tT = setTimeout(() => el.classList.remove("vis"), 2400); }

  /* ---------- topo, menu, barra, luz do mouse ---------- */
  const topo = $("#topo"), menu = $("#menu"), mb = $("#menuBtn");
  const fecha = () => { menu.classList.remove("aberto"); topo.classList.remove("menu-aberto"); mb.setAttribute("aria-expanded", "false"); };
  mb.onclick = () => { const a = !menu.classList.contains("aberto"); menu.classList.toggle("aberto", a); topo.classList.toggle("menu-aberto", a); mb.setAttribute("aria-expanded", a); };
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) fecha(); });
  const rola = () => topo.classList.toggle("solido", scrollY > 30);
  addEventListener("scroll", rola, { passive: true }); rola();
  new IntersectionObserver(([en]) => $("#barra").classList.toggle("some", en.isIntersecting), { threshold: .2 }).observe($("#aula"));
  if (matchMedia("(pointer: fine)").matches) {
    const luz = $(".luz-cursor");
    addEventListener("pointermove", (e) => { document.body.classList.add("mouse"); luz.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; }, { passive: true });
  }

  /* ---------- revelar ao rolar ---------- */
  $$(".sec-cab, .bento, .planos, .apps, .excl-foto, .excl-txt, .melhor-txt, .melhor-fotos, .aula-txt, .passe, .dep-cab, .faq, .mapa-box").forEach((el) => el.classList.add("revela"));
  const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("vis"); io.unobserve(en.target); } }), { threshold: .1, rootMargin: "0px 0px -30px 0px" });
  $$(".revela").forEach((el) => io.observe(el));

  /* ---------- começar ---------- */
  escolhe(un);
  pintaStatus(); setInterval(pintaStatus, 60000);
})();
