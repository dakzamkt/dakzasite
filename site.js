// Textos, dados e interações do site. renderVals() devolve tudo que o index.html mostra em {{chaves}}.
const B = 'assets/';
const IC = {
  bar: 'M12 26V19M19 26V12M26 26V16', alvo: 'M19 11a8 8 0 1 0 0 16a8 8 0 1 0 0-16M19 16a3 3 0 1 0 0 6a3 3 0 1 0 0-6', cai: 'M11 13L17 19L21 16L27 24M27 18.5V24H21.5',
  gente: 'M15 18a3.200 3.200 0 1 0 0-6.400a3.200 3.200 0 1 0 0 6.400M9.500 26c0-3.300 2.400-5.500 5.500-5.500s5.500 2.200 5.500 5.500M23 12.200a3 3 0 0 1 0 5.600M25 21c2.100.600 3.500 2.500 3.500 5', num: 'M12 12H26V26H12ZM16 22V19M19 22V16M22 22V18', preco: 'M12 12H19L27 20L20 27L12 19ZM15.800 15.800V15.900',
  msg: 'M11 13H27V23H18L14 26.500V23H11ZM15 18H15.100M19 18H19.100M23 18H23.100', volta: 'M13 15H23a4 4 0 0 1 0 8H14M16 11.500L12.500 15L16 18.500'
};
// f: onde está a pessoa na foto, em % da largura.
const NICHOS = [
  { r: 'Farmácia de manipulação', img: 'hero-farmacia.webp', f: 76, q: [[IC.bar, 'Quantas receitas ficaram sem orçamento hoje?'], [IC.msg, 'A receita chega no WhatsApp e se perde na conversa?'], [IC.preco, 'O cliente pede o preço da fórmula e some?'], [IC.volta, 'Quem avisa quando a fórmula está acabando?'], [IC.num, 'Quais orçamentos ainda podem virar pedidos?']] },
  { r: 'Recapadora de pneus', img: 'hero-recapadora.webp', f: 73, q: [[IC.gente, 'Quais frotas pararam de mandar pneus?'], [IC.preco, 'O frotista só compara o preço por pneu?'], [IC.cai, 'Quantas cotações ficaram sem retorno?'], [IC.gente, 'Se o vendedor faltar, quem acompanha a frota?'], [IC.num, 'Você sabe quando a frota vai precisar de recapagem?']] },
  { r: 'Funerária', img: 'hero-funeraria.webp', f: 74, q: [[IC.alvo, 'A família consegue falar com o plantão à noite?'], [IC.msg, 'Quem retorna as ligações perdidas no plantão?'], [IC.preco, 'O cliente pergunta pelo plano e fica sem resposta?'], [IC.cai, 'Quantas propostas de plano ficaram em aberto?'], [IC.bar, 'Na troca de turno, algum atendimento se perde?']] },
  { r: 'Clínica de saúde', img: 'hero-clinica.webp', f: 71, q: [[IC.cai, 'Quantos horários ficaram vagos esta semana?'], [IC.msg, 'A recepção dá conta do WhatsApp e do telefone?'], [IC.alvo, 'Quem chama os pacientes que precisam de retorno?'], [IC.volta, 'O paciente cancela e o horário fica vazio?'], [IC.num, 'Quantas conversas viram consultas marcadas?']] },
  { r: 'Odontologia', img: 'hero-odonto.webp', f: 86, q: [[IC.gente, 'O paciente some depois da avaliação?'], [IC.volta, 'Quais orçamentos de tratamento estão em aberto?'], [IC.preco, 'O paciente pergunta se pode parcelar e não volta?'], [IC.msg, 'Quem responde ao WhatsApp durante as consultas?'], [IC.bar, 'Quem lembra o paciente da próxima limpeza?']] },
  { r: 'Seu negócio', img: 'hero-pet.webp', f: 81, q: [[IC.gente, 'Quantos pedidos de banho ficaram sem resposta?'], [IC.preco, 'O cliente pergunta o preço da tosa e some?'], [IC.cai, 'Quem avisa quando a ração está acabando?'], [IC.bar, 'Perdeu o controle de quantas oportunidades tem no seu WhatsApp?'], [IC.num, 'Um horário vagou e ninguém chamou a lista de espera?']] }
];
const INI = 5; // segmento que abre a página
const LOGOS = [
  ['clientes/adidas.webp', 'adidas', 84], ['clientes/globo-com.webp', 'globo.com', 92],
  ['clientes/anhanguera.webp', 'Anhanguera', 82], ['clientes/bestlaser.webp', 'Bestlaser', 70],
  ['clientes/extrafarma.webp', 'Extrafarma', 124], ['clientes/rba.webp', 'RBA', 124],
  ['clientes/hospital-porto-dias.webp', 'Hospital Porto Dias', 62], ['clientes/y-yamada.webp', 'Y.Yamada', 142],
  ['clientes/turvica.webp', 'Turvicam', 118], ['clientes/ceop.webp', 'CEOP', 124],
  ['clientes/personale.webp', 'Personale', 140], ['clientes/beltubo.webp', 'Beltubo', 128],
  ['clientes/marcelino.webp', 'Marcelino', 146], ['clientes/mark-mee.webp', 'Mark.mee', 146],
  ['clientes/jm-pneus.webp', 'JM Pneus', 112], ['clientes/fcat.webp', 'FCAT', 122],
  ['clientes/rui-frazao.webp', 'Rui Frazão Advogados', 152], ['clientes/oqvestir.webp', 'OQVestir', 136],
  ['clientes/escola-dinheiro.webp', 'Escola Dinheiro', 156], ['clientes/coca-cola.webp', 'Coca-Cola', 100],
  ['clientes/caa.webp', 'CAA', 66], ['clientes/loreal.webp', "L'Oréal", 116],
  ['clientes/mitsubishi.webp', 'Mitsubishi', 52], ['clientes/ic.webp', 'IC', 54],
  ['clientes/peugeot.webp', 'Peugeot', 84], ['clientes/grupo-rbs.webp', 'Grupo RBS', 126],
  ['clientes/rolling-stone.webp', 'Rolling Stone', 136], ['clientes/vivo.webp', 'Vivo', 92],
  ['clientes/3m.webp', '3M', 64], ['clientes/heineken.webp', 'Heineken', 132],
  ['clientes/nissan.webp', 'Nissan', 68], ['clientes/marketdata.webp', 'MarketData', 124],
  ['clientes/caloi.webp', 'Caloi', 116]
];
const MSGS = [['Carla M.', 'Consegue entregar até sexta?', 0], ['Marcos T.', 'Só queria saber o preço', 1], ['Paulo R.', 'Bom dia', 2], ['Posto Avenida', 'Preciso de 20 unidades', 0], ['Lúcia R.', 'Vou pensar e te falo', 1], ['Ana P.', 'Se parcelar, eu fecho', 0]];
const CONX = [['Sistema de gestão', 'Ana não compra há 90 dias. Chamar hoje.'], ['Planilha', '320 clientes antigos prontos para retorno.'], ['Agenda', '4 horários vagos amanhã para oferecer.'], ['Loja virtual', 'Carrinho do Paulo parado há 2 horas.'], ['Estoque', 'Chegou o produto que a Carla pediu.'], ['Financeiro', 'Posto Avenida em dia. Pode parcelar.']];
const oi = (t, h) => [0, t, h], nos = (t, h) => [1, t, h], li = (t, s, g, k) => [t, s, g, k];
const REC = [
  { g: 0, n: 'Torre de atendimento', d: 'Todas as conversas da empresa em uma tela só', m: 20, ta: 'O cliente mora no celular do vendedor.', tp: 'Se ele sai de férias, a conversa vai junto.', a: 'Nenhuma conversa escondida.', p: 'Você vê quem está falando com quem, agora.',
    on: { lista: [li('Carla M.', 'WhatsApp', 'Júlia', 1), li('Posto Avenida', 'Instagram', 'Rafael', 1), li('Marcos T.', 'Site', 'IA respondendo', 2)] }, off: { lista: [li('Celular da Júlia', 'conversas que só ela vê', '?', 0), li('Celular do Rafael', 'conversas que só ele vê', '?', 0), li('Instagram da empresa', 'última resposta há 2 dias', '?', 0)] } },
  { g: 0, n: 'Quadro de clientes', d: 'Quem está perto de comprar aparece primeiro', m: 20, ta: 'O vendedor não sabe quem chamar.', tp: 'Gasta a manhã com curioso e esquece quem ia fechar.', a: 'O dia começa por quem vai comprar.', p: 'A equipe sabe para onde olhar.',
    on: { lista: [li('Carla M.', 'perguntou o prazo de entrega', 'Quase lá', 2), li('Posto Avenida', 'recebeu o orçamento ontem', 'Quente', 1), li('Marcos T.', 'ainda pesquisando', 'Depois', 0)] }, off: { lista: [li('Carla M.', 'sem anotação', '?', 0), li('Posto Avenida', 'sem anotação', '?', 0), li('Marcos T.', 'sem anotação', '?', 0)] } },
  { g: 0, n: 'Painel do gestor', d: 'Os números do dia, sem pedir para ninguém', m: 20, ta: 'Reunião sem número na mão.', tp: 'Cada um conta a sua versão do mês.', a: 'Você decide olhando, não perguntando.', p: 'E ninguém para de vender para montar relatório.',
    on: { lista: [li('Contatos', 'chegaram hoje', '40', 3), li('Orçamentos', 'enviados hoje', '24', 3), li('Vendas', 'fechadas hoje', '8', 3)] }, off: { lista: [li('Contatos', 'chegaram hoje', '?', 0), li('Orçamentos', 'enviados hoje', '?', 0), li('Vendas', 'fechadas hoje', '?', 0)] } },
  { g: 1, n: 'Divisão de contatos', d: 'Cada contato novo vai para a pessoa certa', m: 10, ta: 'Contato novo sem dono.', tp: 'Todos acham que o outro respondeu.', a: 'Todo contato tem nome e hora.', p: 'Se um demora, o próximo assume.',
    on: { lista: [li('Contato do Google', '10:02', 'Júlia', 1), li('Contato do Instagram', '10:04', 'Rafael', 1), li('Indicação', '10:07', 'Bruno', 1)] }, off: { lista: [li('Contato do Google', '10:02', 'sem dono', 0), li('Contato do Instagram', '10:04', 'sem dono', 0), li('Indicação', '10:07', 'sem dono', 0)] } },
  { g: 1, n: 'Retorno automático', d: 'Quem não respondeu recebe mensagem no dia certo', m: 30, ta: 'Orçamento enviado e esquecido.', tp: 'Ninguém chamou o Paulo de novo.', a: 'Nenhum orçamento morre no silêncio.', p: 'A mensagem sai sozinha. O vendedor entra para fechar.',
    on: { chat: [nos('Oi, Paulo! Conseguiu ver o orçamento? Ficou alguma dúvida?', '3 dias depois'), oi('Opa, tinha esquecido! Vamos fechar.', '10:12')] }, off: { chat: [nos('Segue o orçamento, Paulo.', 'segunda, 15:30')] } },
  { g: 1, n: 'Reativação', d: 'Quem parou de comprar volta a ser chamado', m: 15, ta: 'Cliente antigo esquecido.', tp: 'A Ana comprou há 6 meses e ninguém percebeu que sumiu.', a: 'Venda para quem já confia em você.', p: 'Sem gastar com anúncio.',
    on: { chat: [nos('Oi, Ana! Já faz 6 meses do seu último pedido. Quer que eu separe o mesmo?', '09:00'), oi('Quero sim, chegou bem na hora.', '09:12')] }, off: { lista: [li('Ana P.', 'última compra há 6 meses', 'sumiu', 0), li('Oficina Central', 'última compra há 8 meses', 'sumiu', 0), li('Lúcia R.', 'última compra há 1 ano', 'sumiu', 0)] } },
  { g: 2, n: 'SDR de IA', d: 'Responde na hora e entende o que a pessoa quer', m: 35, ta: 'Cliente perdido em uma noite.', tp: 'E ninguém ficou sabendo.', a: 'Júlia assume às 8h', p: 'com a conversa toda na tela e o orçamento encaminhado.',
    on: { chat: [oi('Oi, ainda estão atendendo?', '21:48'), nos('Oi, Carla! Estamos sim. Me conta o que você precisa?', '21:48'), oi('Um orçamento para semana que vem', '21:50')] }, off: { chat: [oi('Oi, ainda estão atendendo?', '21:48'), nos('Bom dia! Como posso ajudar?', '09:12 do dia seguinte'), oi('Já resolvi com outra empresa. Obrigada!', '09:15')] } },
  { g: 2, n: 'Closer de IA', d: 'Tira dúvidas e ajuda a fechar', m: 20, ta: 'Dúvida simples parando a venda.', tp: 'A resposta levava um minuto. O cliente esperou uma hora.', a: 'A dúvida não esfria a venda.', p: 'Se precisar de gente, a IA chama o vendedor.',
    on: { chat: [oi('Vocês parcelam?', '18:40'), nos('Parcelamos sim! Quer que eu já deixe o seu pedido reservado?', '18:40'), oi('Pode reservar.', '18:41')] }, off: { chat: [oi('Vocês parcelam?', '18:40'), oi('Oi?', '19:25'), oi('Deixa, vou ver em outro lugar.', '19:41')] } },
  { g: 2, n: 'Resumo', d: 'O vendedor pega o cliente já sabendo de tudo', m: 10, ta: 'O cliente repete a mesma história.', tp: 'E sente que ninguém está ouvindo.', a: 'O vendedor começa pelo fim.', p: 'Sabe o que o cliente quer antes de dizer bom dia.',
    on: { lista: [li('O que quer', '4 pneus para a caminhonete', 'pedido', 1), li('Quando', 'até sexta-feira', 'prazo', 1), li('O que falta', 'confirmar o parcelamento', 'fechar', 2)] }, off: { chat: [nos('Bom dia! O que você precisa?', '08:30'), oi('Já expliquei tudo ontem para outra pessoa…', '08:34')] } }
];
const h = (min) => { const a = Math.floor(min / 60), b = Math.round(min % 60); return a + 'h' + (b ? String(b).padStart(2, '0') : ''); };
class Site extends Pagina {
  constructor(props) { super(props); this.state = { i: INI, lista: false, menu: false, noTopo: true, rolou: false, parado: false, m: {}, diag: null, aviso: false, noQuiz: false, cliPara: false, sit: 0, lido: 0, cx: { 0: true }, fase: 0, os: {}, sel: 6, eq: 4, img: {}, carga: 'lazy' }; }
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.muda = () => { if (this.mq.matches) this.setState({ parado: true, cliPara: true }); };
    this.muda();
    this.mq.addEventListener('change', this.muda);
    // Só a foto de abertura vem na abertura; o resto vem depois, sem atrasar a página.
    const fotos = () => NICHOS.forEach((x, k) => k !== INI && this.trazer(x.img));
    if (document.readyState === 'complete') fotos(); else window.addEventListener('load', fotos, { once: true });
    this.perto('#clientes', '300px', () => this.setState({ carga: 'eager' }));
    this.clientes();
    // No celular, o botão fixo só aparece depois que o topo sai da parte de baixo da tela.
    new IntersectionObserver((v) => this.setState({ noTopo: v[v.length - 1].isIntersecting }), { rootMargin: '-88% 0px 0px 0px' }).observe(document.getElementById('inicio'));
    // E some enquanto o diagnóstico está na tela, para não cobrir as respostas.
    new IntersectionObserver((v) => this.setState({ noQuiz: v[v.length - 1].isIntersecting }), { rootMargin: '-88% 0px 0px 0px' }).observe(document.querySelector('.quiz'));
    // Ao rolar, o menu fixo ganha fundo. A barra de progresso é do CSS; aqui só para navegador que ainda não a suporta.
    const prog = document.querySelector('.prog'), semCss = !CSS.supports('animation-timeline: scroll()');
    if (semCss) prog.style.animation = 'none';
    const rola = () => {
      const r = window.scrollY > 12;
      if (r !== this.state.rolou) this.setState({ rolou: r });
      if (semCss) prog.style.transform = 'scaleX(' + window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight) + ')';
    };
    window.addEventListener('scroll', rola, { passive: true });
    rola();
    const fora = (e) => {
      if (this.state.lista && !e.target.closest('.picker')) this.setState({ lista: false });
      if (this.state.menu && (!e.target.closest('.topo') || (e.type === 'click' && e.target.closest('.topo a')))) this.setState({ menu: false });
    };
    document.addEventListener('click', fora);
    document.addEventListener('focusin', fora);
    document.addEventListener('keydown', (e) => this.tecla(e));
    this.n = 0;
    this.rel = setInterval(() => {
      if (this.state.parado || this.state.lista || document.querySelector('.cards:is(:hover, :focus-within)')) { this.n = 0; return; }
      this.n += 1;
      if (this.n >= (this.props.segundos ?? 7)) { this.n = 0; this.setState((s) => ({ i: (s.i + 1) % NICHOS.length })); }
    }, 1000);
  }
  // Baixa a imagem e só então libera para a tela. Enquanto isso, fica a anterior.
  trazer(nome) {
    return new Promise((fim) => {
      const im = new Image();
      im.onload = () => { this.setState((s) => ({ img: { ...s.img, [nome]: true } })); fim(); };
      im.onerror = fim;
      im.src = B + nome;
    });
  }
  perto(alvo, margem, faz) {
    const o = new IntersectionObserver((v) => { if (v.some((e) => e.isIntersecting)) { o.disconnect(); faz(); } }, { rootMargin: margem });
    o.observe(document.querySelector(alvo));
  }
  // Põe o foco em um elemento depois que a tela foi redesenhada.
  foca(alvo) { queueMicrotask(() => { const e = document.querySelector(alvo); if (e) e.focus({ preventScroll: true }); }); }
  // Segmento que o visitante escolheu: a mesa do diagnóstico abre com a loja dele.
  visita(k) { this.seg = k; if (this.mostraLoja) this.mostraLoja(k); }
  escolher(k) { this.n = 0; this.visita((k + NICHOS.length) % NICHOS.length); this.setState({ i: (k + NICHOS.length) % NICHOS.length, parado: true, lista: false }); }
  tecla(e) {
    if (e.key === 'Escape' && this.state.lista) { this.setState({ lista: false }); this.foca('.current'); }
    if (e.key === 'Escape' && this.state.menu) { this.setState({ menu: false }); this.foca('.menu'); }
    if (this.state.lista && e.target.closest('.picker') && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const b = [...document.querySelectorAll('.tabs button')];
      b[(b.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : b.length - 1)) % b.length].focus();
    }
  }
  componentWillUnmount() { clearInterval(this.rel); clearInterval(this.liga); clearTimeout(this.le); this.mq.removeEventListener('change', this.muda); }
  // Faixa de logos: anda sozinha, para com o mouse em cima e aceita arrastar com o dedo.
  clientes() {
    const raiz = document.getElementById('clientes'), rail = raiz.querySelector('.rail'), lista = raiz.querySelector('ul');
    let vista = false, sobre = false, x = 0, antes = 0, quadro, volta;
    const move = (t) => {
      const w = lista.offsetWidth;
      if (antes && w) x = (x + w * Math.min(t - antes, 80) / 90000) % w;
      antes = t; rail.scrollLeft = x; quadro = requestAnimationFrame(move);
    };
    this.rolaCli = () => {
      cancelAnimationFrame(quadro); antes = 0; x = rail.scrollLeft;
      if (vista && !sobre && !this.state.cliPara && !document.hidden) quadro = requestAnimationFrame(move);
    };
    const para = (v) => { clearTimeout(volta); sobre = v; this.rolaCli(); };
    const manual = () => { this.setState({ cliPara: true }); this.rolaCli(); };
    const solta = (e) => { if (e.pointerType !== 'mouse') { clearTimeout(volta); volta = setTimeout(() => para(false), 2000); } };
    rail.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') para(true); });
    rail.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') para(false); });
    rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') para(true); });
    rail.addEventListener('pointerup', solta);
    rail.addEventListener('pointercancel', solta);
    rail.addEventListener('wheel', (e) => { if (e.deltaX) manual(); }, { passive: true });
    rail.addEventListener('keydown', (e) => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) manual(); });
    new IntersectionObserver((v) => { vista = v[v.length - 1].isIntersecting; this.rolaCli(); }).observe(raiz);
    document.addEventListener('visibilitychange', this.rolaCli);
  }
  ler() {
    if (this.state.lido === 2) { this.setState({ lido: 0 }); return; }
    this.setState({ lido: 1 }); clearTimeout(this.le);
    this.le = setTimeout(() => this.setState({ lido: 2 }), this.mq && this.mq.matches ? 0 : 1300);
  }
  tudo() {
    clearInterval(this.liga);
    if (REC.every((r, k) => this.state.os[k])) { this.setState({ os: {}, sel: 6 }); return; }
    if (this.mq && this.mq.matches) { this.setState({ os: Object.fromEntries(REC.map((r, k) => [k, true])), sel: 6 }); return; }
    let k = 0;
    this.liga = setInterval(() => {
      const j = k; k += 1;
      if (j >= REC.length) { clearInterval(this.liga); this.setState({ sel: 6 }); return; }
      this.setState((s) => ({ os: { ...s.os, [j]: true }, sel: j }));
    }, 220);
  }
  renderVals() {
    const { i, parado, diag, sit, lido, cx, fase, os, sel, eq } = this.state;
    const link = (t) => 'https://wa.me/5554996357707?text=' + encodeURIComponent(t), zap = (t) => link('Oi, equipe DAKZA! ' + t);
    const veio = (k) => k === INI || !!this.state.img[NICHOS[k].img], foto = veio(i) ? i : INI, { lista, menu } = this.state;
    // Com o diagnóstico pronto, todo botão geral de WhatsApp leva o resultado.
    const msg = diag || 'Oi, equipe DAKZA! Vi o site e quero destravar minhas vendas. Quando podemos falar?';
    const quente = [['#0059E0', '#FFFFFF', '#E8F0FF', '#0066FF', 'Quente'], ['#F0E8DD', '#5C5242', '#FFFFFF', '#DCD0BE', 'Morno'], ['#E6EAF2', '#4A5B84', '#FFFFFF', '#DCE4F5', 'Frio']];
    const ons = REC.map((r, k) => !!os[k]), nOn = ons.filter(Boolean).length, livre = REC.reduce((s, r, k) => s + (ons[k] ? r.m : 0), 0);
    const todos = nOn === REC.length, R = REC[sel], lig = ons[sel], cena = lig ? R.on : R.off;
    const semana = Math.round(livre / 60 * 5 * eq);
    const tag = [['#F0E8DD', '#5C5242'], ['#E3EDFF', '#05308C'], ['#0059E0', '#FFFFFF'], ['transparent', '#05308C']];
    return {
      wa: link(msg), waTxt: msg.replaceAll('*', ''),
      cenas: NICHOS.map((x, k) => ({ r: x.r, src: B + x.img, on: k === i, mini: k === foto, tem: veio(k), cls: 'f' + k + (k === foto ? ' active' : ''),
        st: '--shift:' + (73 - x.f) + '%;--focus:' + x.f + '%', stm: 'object-position:' + Math.min(100, (x.f * 1.78 - 50) / 0.78) + '% 25%',
        go: () => { this.escolher(k); this.foca('.current'); }, leva: () => this.visita(k), chips: x.q.map((y, n) => ({ i: y[0], t: y[1], n, cls: 'c' + n })) })),
      seg: NICHOS[i].r, lista, abreLista: () => { this.setState({ lista: !lista }); if (!lista) this.foca('.tabs [aria-pressed=true]'); },
      segAntes: () => this.escolher(i - 1), segDepois: () => this.escolher(i + 1),
      pausaTxt: parado ? 'Reproduzir carrossel' : 'Pausar carrossel', pausaIc: parado ? 'M7 4v16l13-8z' : 'M9 5v14m6-14v14', pausaSt: parado ? 'stroke-width:1.8' : 'stroke-width:3',
      pausar: () => { this.n = 0; this.setState((s) => ({ parado: !s.parado, lista: false })); },
      menuOn: menu, menuCls: menu ? 'open' : '', menuIc: menu ? 'M5 5L19 19M5 19L19 5' : 'M3 8H21M3 16H21', abreMenu: () => { this.setState({ menu: !menu }); if (!menu) this.foca('#menu a'); },
      topoCls: this.state.rolou || menu ? 'topo rolou' : 'topo',
      fixoCls: 'fixo' + (this.state.noTopo ? ' no-topo' : '') + (this.state.noQuiz ? ' no-quiz' : ''),
      carga: this.state.carga, faixas: ['false', 'true'].map((copia) => ({ copia, l: LOGOS.map((l) => ({ src: B + l[0], nome: l[1], w: l[2] + 'px' })) })),
      cliTxt: this.state.cliPara ? 'Iniciar rolagem de clientes' : 'Pausar rolagem de clientes', cliIc: this.state.cliPara ? 'M8 5v14l11-7Z' : 'M9 6v12m6-12v12',
      cliPausa: () => { this.setState((s) => ({ cliPara: !s.cliPara })); this.rolaCli(); },
      aviso: this.state.aviso, avisoCls: 'aviso' + (this.state.noQuiz ? ' no-quiz' : ''), aceita: () => decide('sim'), recusa: () => decide('nao'),
      verCookies: () => { this.setState({ aviso: true }); this.foca('.aviso button'); },
      fixo: diag ? 'Enviar meu diagnóstico' : 'Falar no WhatsApp',
      sits: [['Não enxergo minhas oportunidades', '3d-chat.webp'], ['Já tenho um sistema', '3d-ima.webp'], ['Tenho contato, falta venda', '3d-barras.webp']].map(([t, g], k) => ({ t, img: B + g, on: k === sit, go: () => this.setState({ sit: k }), bg: k === sit ? '#FFFFFF' : 'rgba(255,255,255,.1)', c: k === sit ? '#05308C' : '#FFFFFF', bd: k === sit ? '#FFFFFF' : 'rgba(255,255,255,.3)' })),
      s0: sit === 0, s1: sit === 1, s2: sit === 2, lendo: lido === 1,
      ler: { t: ['6 conversas. Qual fecha hoje?', 'A IA está lendo...', 'Comece por estas 3'][lido], b: ['Deixar a IA ler', 'Lendo', 'Misturar de novo'][lido], go: () => this.ler(),
        l: (lido === 2 ? [...MSGS].sort((x, y) => x[2] - y[2]) : MSGS).map(([n, t, g]) => { const z = lido === 2 ? quente[g] : ['#F7F2EB', '#5C5242', '#FFFFFF', '#DCE4F5', '?']; return { n, t, g: z[4], tb: z[0], tc: z[1], bg: z[2], bd: z[3] }; }) },
      conx: CONX.map(([n], k) => ({ n, on: !!cx[k], bg: cx[k] ? '#0059E0' : '#FFFFFF', c: cx[k] ? '#FFFFFF' : '#05308C', bd: cx[k] ? '#0059E0' : '#DCE4F5', go: () => this.setState((e) => ({ cx: { ...e.cx, [k]: !e.cx[k] } })) })),
      hub: ((n) => ({ g: 10 + n * 14, t: n === 0 ? 'à espera' : n === 1 ? '1 conectado' : n + ' conectados' }))(CONX.filter((x, k) => cx[k]).length),
      acha: CONX.filter((x, k) => cx[k]).slice(-3).map((x) => x[1]), semConx: !CONX.some((x, k) => cx[k]),
      fases: [['40', 'chegaram'], ['40', 'a IA atendeu'], ['8', 'prontos para o pedido']].map(([n, t], k) => ({ n, t, on: k === fase, go: () => this.setState({ fase: k }), bg: k === fase ? '#05308C' : '#FFFFFF', c: k === fase ? '#FFFFFF' : '#05308C', bd: k === fase ? '#05308C' : '#DCE4F5' })),
      pts: Array.from({ length: 40 }, (x, k) => { const qt = [3, 7, 12, 18, 21, 26, 33, 38].includes(k); return { bg: fase === 0 ? '#8E9BB8' : fase === 1 ? '#5E93E8' : qt ? '#0066FF' : '#CBD7EE', o: fase === 2 && !qt ? 0.450 : 1, z: fase === 2 ? (qt ? 1.120 : 0.700) : 0.940, d: k * 0.012 + 's' }; }),
      faseT: ['Todos esperando o mesmo vendedor', 'Ninguém ficou sem resposta', 'O vendedor só tira o pedido'][fase],
      sitCta: ['Quero enxergar minhas oportunidades', 'Quero conectar meu sistema', 'Quero só lead quente'][sit],
      sitWa: zap(['Quero que a IA leia as conversas da minha equipe e mostre as oportunidades.', 'Já tenho um sistema e quero saber como integrar com o DAKZA OS.', 'Tenho contatos, mas preciso converter mais. Quero receber só lead quente.'][sit]),
      osWa: zap('Quero o DAKZA OS na minha equipe. Somos ' + eq + (eq === 1 ? ' pessoa.' : ' pessoas.')), waB: zap('Vi o resultado da Beltubo e quero algo assim na minha empresa.'),
      metodo: [['Entramos', 'Com quem atende, vende e decide.'], ['Organizamos', 'Todo contato com dono e próximo passo.'], ['Automatizamos', 'A IA faz o repetido e separa os quentes.'], ['Ficamos', 'Números na mesa e ajuste com a equipe.']].map(([n, t], k) => ({ k: k + 1, n, t })),
      todos, ligaTudo: () => this.tudo(), chama: nOn ? '' : 'chama', eq, mudaEq: (e) => this.setState({ eq: Number(e.target.value) }),
      sw: { bg: todos ? '#0066FF' : '#6F82AD', x: todos ? '54px' : '0px', t: todos ? 'Ligado' : nOn ? nOn + ' de 9 ligados' : 'Desligado. Toque aqui' },
      dia: { a: (300 - livre) / 480 * 100 + '%', ah: h(300 - livre) + ' de tarefa repetida', bh: h(180 + livre) + ' com quem vai comprar' },
      eqT: eq === 1 ? '1 pessoa' : eq + ' pessoas', ganho: livre ? '+' + semana + ' horas por semana' : '',
      grupos: ['Sistema', 'Automação', 'IA'].map((n, g) => ({ n, r: REC.map((r, k) => ({ g: r.g, n: r.n, d: r.d, on: ons[k], sel: k === sel, bg: ons[k] ? '#0059E0' : '#FFFFFF', cor: ons[k] ? '#FFFFFF' : '#05308C', bd: k === sel ? '#05308C' : ons[k] ? '#0059E0' : '#E3D8C8', c: ons[k] ? '#A9C8FF' : '#8E9BB8', k: ons[k] ? '#05308C' : '#FFFFFF', x: ons[k] ? '22px' : '0px',
        t: () => this.setState((s) => ({ os: { ...s.os, [k]: !s.os[k] }, sel: k })) })).filter((r) => r.g === g) })),
      jn: { n: R.n, e: lig ? 'ligado' : 'desligado', dot: lig ? '#0066FF' : '#8A7A60', sh: lig ? '0 0 90px 0 rgba(0,102,255,.95)' : '0 20px 50px -20px rgba(1,16,52,.8)', bg: lig ? '#05308C' : '#F7F2EB', c: lig ? '#FFFFFF' : '#0B1F4D', at: lig ? R.a : R.ta,
        cenas: REC.flatMap((r, k) => [false, true].map((x) => ({ v: k === sel && x === lig, r: x ? r.on : r.off }))).map((z) => ({ v: z.v,
          chat: (z.v && z.r.chat || []).map(([e, t, hh], k) => ({ t, h: hh, at: k * 0.300 + 's', lado: e ? 'flex-end' : 'flex-start', bg: e ? (lig ? '#0059E0' : '#5B6885') : '#F0E8DD', c: e ? '#FFFFFF' : '#0B1F4D', r: e ? '18px 6px 18px 18px' : '6px 18px 18px 18px' })),
          lista: (z.v && z.r.lista || []).map(([t, s, g, k], j) => ({ t, s, g, at: j * 0.150 + 's', bg: tag[k][0], c: tag[k][1], fs: k === 3 ? '26px' : '15px' })) })) },
      compara: [
        { t: 'Com uma agência comum', bg: 'rgba(255,255,255,.08)', c: '#E6EEFF', bd: 'rgba(255,255,255,.2)', sh: 'none', f: 'rgba(255,255,255,.16)', s: '#FFFFFF', d: 'M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5',
          l: ['Entrega os contatos e para por ali', 'Mostra curtidas e cliques', 'Fala só com o dono, uma vez por mês', 'Indica uma ferramenta e deseja boa sorte'] },
        { t: 'Cuidando de tudo sozinho', bg: 'rgba(255,255,255,.08)', c: '#E6EEFF', bd: 'rgba(255,255,255,.2)', sh: 'none', f: 'rgba(255,255,255,.16)', s: '#FFFFFF', d: 'M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5',
          l: ['Cada decisão passa por você', 'Marketing só quando sobra tempo', 'A equipe vende sem apoio', 'Os números ficam na sua cabeça'] },
        { t: 'Com a DAKZA dentro', bg: '#FFFFFF', c: '#05308C', bd: '#FFFFFF', sh: '0 0 80px -6px rgba(0,102,255,.95)', f: '#0066FF', s: '#FFFFFF', d: 'M7 12.5L10.5 16L17 9',
          l: ['Acompanha cada contato até a venda', 'Mostra orçamentos, vendas e o que travou', 'Trabalha com os vendedores no dia a dia', 'Instala, ensina e cuida do DAKZA OS'] }
      ],
      faixa: (() => { const f = ['Resposta na hora, até de madrugada', 'Cliente chegando por vários caminhos', 'Equipe acompanhada de perto', 'Seus números em uma tela só', 'Mensagem de retorno no dia certo', 'Ninguém esquecido na conversa']; return [...f, ...f, ...f, ...f]; })(),
      funil: [['Contatos interessados', '1.535', 1535], ['Orçamentos feitos', '1.313', 1313], ['Vendas registradas', '1.218', 1218]].map(([n, v, x]) => ({ n, v, w: x / 1535 * 100 + '%' }))
    };
  }
}

// Medição. Só liga com um código aqui e depois que o visitante aceita os cookies. O nome da empresa nunca é enviado.
const MEDIR = { google: 'G-E36YPQQE9V', meta: '1441421668071133' }; // google: 'G-...' (Analytics 4); meta: número do pixel
const mede = (nome, dados = {}) => {
  if (!site.medindo) return;
  if (MEDIR.google) window.gtag('event', nome, dados);
  if (MEDIR.meta) window.fbq('trackCustom', nome, dados);
};
const carrega = (src) => { const e = document.createElement('script'); e.async = true; e.src = src; document.head.append(e); };
const ligaMedicao = () => {
  if (site.medindo) return;
  site.medindo = true;
  if (MEDIR.google) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', MEDIR.google);
    carrega('https://www.googletagmanager.com/gtag/js?id=' + MEDIR.google);
  }
  if (MEDIR.meta) {
    const f = window.fbq = window._fbq = function () { if (f.callMethod) f.callMethod(...arguments); else f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    // Sem a coleta automática, que mandaria à Meta cada resposta do diagnóstico e o texto do WhatsApp.
    f.disablePushState = true; f('set', 'autoConfig', false, MEDIR.meta);
    f('init', MEDIR.meta); f('track', 'PageView');
    carrega('https://connect.facebook.net/en_US/fbevents.js');
  }
};
// A escolha fica guardada no navegador. Quem recusa depois de aceitar tem os cookies apagados e a página recarregada.
const COOKIES = 'dakza-cookies';
const escolha = () => { try { return localStorage.getItem(COOKIES); } catch (e) { return null; } };
const decide = (v) => {
  try { localStorage.setItem(COOKIES, v); } catch (e) { /* navegador sem armazenamento: vale só nesta visita */ }
  site.setState({ aviso: false });
  if (v === 'sim') { ligaMedicao(); return; }
  if (!site.medindo) return;
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_(ga|gid|fbp|fbc)/.test(n)).forEach((n) => ['', ';domain=.' + location.hostname.replace(/^www\./, '')].forEach((d) => { document.cookie = n + '=;path=/;max-age=0' + d; }));
  location.reload();
};
// A mensagem do WhatsApp tem o nome da empresa e as respostas: durante o clique, o Google e a Meta só enxergam o link sem o texto.
const semTexto = (e) => {
  const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
  if (!a || a.dataset.cheio) return;
  const cheio = a.href, volta = () => { if (a.dataset.cheio) { delete a.dataset.cheio; if (a.href === limpo) a.href = cheio; } }, limpo = cheio.split('?')[0];
  a.dataset.cheio = 'sim'; a.href = limpo;
  window.addEventListener(e.type, volta, { once: true }); // último passo antes de o navegador abrir o link
  setTimeout(volta, 0);
  if (e.type === 'click') mede('whatsapp_clique', { com_diagnostico: site.state.diag ? 'sim' : 'nao' });
};
window.addEventListener('click', semTexto, true);
window.addEventListener('auxclick', semTexto, true);

const site = new Site({ segundos: 7 });
site.montar(document.getElementById('modelo'), document.getElementById('site'));
if (MEDIR.google || MEDIR.meta) { if (escolha() === 'sim') ligaMedicao(); if (!escolha() || location.hash === '#cookies') site.setState({ aviso: true }); }
