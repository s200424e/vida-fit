/* =========================================================
   VIDA FIT ACADEMIA · 2 unidades em Ceilândia/DF — protótipo
   Fontes (nov/2026): Google Maps das duas unidades, Linktree,
   hotsite do sistema Pacto, página de planos do Pacto (unidade Norte)
   e contrato do plano Liberty. "CONFIRMAR" = falta o dono confirmar.
   ========================================================= */
window.VF = {
  marca: "Vida Fit",
  mote: "#SuaVidaFit",
  demo: true, // true: WhatsApp mostra a mensagem antes de abrir; fotos de banco ganham etiqueta

  unidades: {
    norte: {
      nome: "Ceilândia Norte",
      curto: "Norte",
      endereco: "QNN 23, Conjunto B, Lote 43",
      bairro: "Ceilândia Norte · Brasília – DF",
      cep: "72225-232",
      lat: -15.804993, lon: -48.1224317,
      fixo: "(61) 3965-8865",
      whatsapp: "556193589056",
      nota: "4,4", avaliacoes: 251,
      maps: "https://maps.app.goo.gl/yruE1aXgduVmfaWy9",
      fachada: "https://cdn1.pactorian.net/d2457895750a09682bead86334cf02dc/HCCDMC2lha83Tv8xJmPKdznYsZq3lo3Hl@Yr8*q@0I4=/mdt2s2IwzZS9c7WAxlKrcw==.jpg",
      cor: "#9d5cff",
      assinar: "https://vendas.online.sistemapacto.com.br/planos?un=1&k=d2457895750a09682bead86334cf02dc",
      destaque: "Fachada em neon roxo e salão em dois andares.",
    },
    sul: {
      nome: "Ceilândia Sul",
      curto: "Sul",
      endereco: "QNN 08, Conjunto A, Lote 02",
      bairro: "Ceilândia Sul · Brasília – DF",
      cep: "72220-081",
      lat: -15.8343022, lon: -48.1004137,
      fixo: "(61) 3965-1234",
      whatsapp: "5561992717064",
      nota: "4,4", avaliacoes: 245,
      maps: "https://www.google.com/maps/search/?api=1&query=Vida+Fit+Academia+QNN+08+Ceil%C3%A2ndia+Sul",
      fachada: "https://cdn1.pactorian.net/d2457895750a09682bead86334cf02dc/HCCDMC2lha83Tv8xJmPKdznYsZq3lo3Hl@Yr8*q@0I4=/plzjeUJJ5LnUWx8VpJt9BA==.jpg",
      cor: "#b8f23f",
      assinar: "https://vendas.online.sistemapacto.com.br/planos?un=2&k=d2457895750a09682bead86334cf02dc", // pede CPF antes de mostrar os planos
      destaque: "Prédio de vários andares todo contornado em LED.",
    },
  },

  // As duas unidades (Google Maps). Dom = 0 ... Sáb = 6. Domingo vale para feriado.
  horarios: { 1: ["05:00", "23:00"], 2: ["05:00", "23:00"], 3: ["05:00", "23:00"], 4: ["05:00", "23:00"], 5: ["05:00", "23:00"], 6: ["08:00", "14:00"], 0: ["09:00", "13:00"] },

  // Fotos de banco (Pexels) só para o protótipo: trocar pelas do ensaio.
  fotos: {
    salao: 16957870, cardio: 20418606, bike: 28731791, neon: 3912510,
    danca: 6526773, coletiva: 4090012, pilates: 3900798, jump: 7312372,
    exclusive: 6551439, melhor: 6815661, melhor2: 6539793, vestiario: 34201254,
  },

  // Planos reais da unidade Norte (página de vendas do Pacto). Todos com 12 meses de recorrência e adesão R$ 0.
  // CONFIRMAR: o que muda entre Liberty e Focus, e se a unidade Sul tem os mesmos valores.
  planos: [
    { id: "liberty", nome: "Liberty", preco: 139.90, inclui: "Musculação + pacote de coletivas Liberty", selo: "Mais vendido" },
    { id: "focus", nome: "Focus", preco: 119.90, inclui: "Musculação + pacote de coletivas Focus", selo: "2º mais vendido" },
    { id: "premium", nome: "Premium Promocional", preco: 89.90, de: 109.90, inclui: "Musculação + coletivas", selo: "Promoção" },
    { id: "melhor", nome: "Melhor Idade", preco: 79.90, de: 89.90, inclui: "Musculação + coletivas", selo: "60+" },
  ],
  planosObs: "Planos de 12 meses no cartão, sem taxa de adesão. Valores da unidade Norte.",
  apps: ["Wellhub", "TotalPass"],

  // Para quem já é aluno (do Linktree deles). O botão "App Treino" do Linktree leva ao site comercial
  // do Pacto, não ao app: aqui vão os links certos das lojas.
  aluno: {
    appNome: "Treino",
    appAndroid: "https://play.google.com/store/apps/details?id=com.pacto",
    appIos: "https://apps.apple.com/br/app/treino/id862662527",
    grupoVip: "https://bit.ly/3BdJHv8", // convite do grupo de WhatsApp (CONFIRMAR se continua ativo)
  },

  // Do contrato da academia ("taxa de manutenção"): o que o aluno tem.
  beneficios: [
    { ic: "rosto", t: "Entrada por reconhecimento facial", d: "Sem carteirinha e sem fila na catraca." },
    { ic: "app", t: "Treino no aplicativo", d: "Ficha de treino no celular pelo App Treino." },
    { ic: "aval", t: "Avaliação e prescrição", d: "Com horário agendado com o professor." },
    { ic: "coletiva", t: "Todas as aulas coletivas", d: "Fit dance, jump, pilates solo e bike indoor." },
    { ic: "chuveiro", t: "Vestiário com chuveiro quente", d: "Saia do treino direto para o compromisso." },
    { ic: "armario", t: "Armários rotativos", d: "Guarde suas coisas enquanto treina." },
    { ic: "wifi", t: "Wi-Fi", d: "Para a playlist não parar no meio da série." },
    { ic: "programa", t: "Programas Life e FIT15", d: "Programas da casa para quem quer ir além. (CONFIRMAR)" },
  ],

  // Wellhub: aulas listadas na unidade Sul. CONFIRMAR grade e unidade de cada aula.
  coletivas: [
    { nome: "Fit Dance", foto: "danca", txt: "Coreografia de música pop e funk para suar dançando." },
    { nome: "Jump", foto: "jump", txt: "Mini trampolim, luz baixa e música alta. Queima muita caloria." },
    { nome: "Bike Indoor", foto: "bike", txt: "Pedal em grupo no ritmo da música, do leve ao sprint." },
    { nome: "Pilates Solo", foto: "pilates", txt: "Força, postura e alongamento no colchonete." },
  ],

  exclusive: {
    titulo: "Vida Fit Exclusive",
    texto: "Você chega com horário marcado e treina com um profissional só para você, do aquecimento ao último exercício.",
    itens: ["Horário marcado", "Professor 100% exclusivo", "Treino montado para o seu objetivo"],
  },

  // Trechos de avaliações reais do Google (nov/2026).
  depoimentos: [
    { nome: "Lucas", un: "norte", txt: "Bem estruturada, super espaçosa, aparelhos bons e conservados. O que me chamou atenção foi o nível de limpeza e organização." },
    { nome: "Fabiano", un: "norte", txt: "Geralmente é bem vazia, o que permite treinar sem esperar na maioria dos aparelhos." },
    { nome: "Aluno no Google", un: "norte", txt: "Aparelhos novos, bom atendimento, ótima localização e professores atenciosos." },
    { nome: "Aluno no Google", un: "norte", txt: "Ambiente limpo, agradável, instrutores prestativos, recepção cativante." },
    { nome: "Aluno no Google", un: "sul", txt: "Professores atenciosos e ambiente limpo." },
    { nome: "Aluno no Google", un: "sul", txt: "Academia boa, equipamentos bons, equipe 👏" },
  ],

  faq: [
    ["Posso treinar nas duas unidades?", "Pergunte na recepção qual plano libera as duas unidades. (CONFIRMAR)"],
    ["Aceitam Wellhub e TotalPass?", "Aceitamos os dois. Faça o check-in pelo app na recepção da unidade."],
    ["Preciso de CPF para a aula grátis?", "Não. Escolha a unidade, o dia e o período aqui na página e mande a mensagem pronta no WhatsApp."],
    ["Abre em feriado?", "Abre. Nos domingos e feriados as duas unidades funcionam das 9h às 13h."],
    ["Tem taxa de adesão?", "Não. Os planos de 12 meses estão com adesão R$ 0,00."],
    ["Como funciona a entrada?", "Por reconhecimento facial: você cadastra o rosto na primeira visita e entra sem carteirinha."],
  ],
};
