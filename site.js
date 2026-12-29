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
  ['clientes/turvica.webp', 'Turvicam', 118], ['clientes/ceop.webp', 'CEOP', 124], ['clientes/max-domini.webp', 'Max Domini', 116],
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
class Site extends Pagina {
  constructor(props) { super(props); this.state = { i: INI, lista: false, menu: false, noTopo: true, rolou: false, parado: false, m: {}, diag: null, aviso: false, noQuiz: false, coberto: false, cliPara: false, img: {}, carga: 'lazy' }; }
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
    // E some no diagnóstico, na mensagem e no rodapé, para não cobrir respostas e botões.
    const cobre = new Set(), some = new IntersectionObserver((v) => { v.forEach((e) => cobre[e.isIntersecting ? 'add' : 'delete'](e.target)); this.setState({ noQuiz: [...cobre].some((e) => e.className === 'quiz'), coberto: cobre.size > 0 }); }, { rootMargin: '-88% 0px 0px 0px' });
    document.querySelectorAll('.quiz, #contato, #rodape').forEach((e) => some.observe(e));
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
  visita(k) { this.seg = k; document.dispatchEvent(new CustomEvent('dakza:segmento', { detail: NICHOS[k].r })); if (this.mostraLoja) this.mostraLoja(k); }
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
  componentWillUnmount() { clearInterval(this.rel); this.mq.removeEventListener('change', this.muda); }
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
  renderVals() {
    const { i, parado, diag } = this.state;
    const link = (t) => 'https://wa.me/5554996357707?text=' + encodeURIComponent(t);
    const veio = (k) => k === INI || !!this.state.img[NICHOS[k].img], foto = veio(i) ? i : INI, { lista, menu } = this.state;
    // Com o diagnóstico pronto, todo botão geral de WhatsApp leva o resultado.
    const msg = diag || 'Oi, equipe DAKZA! Vi o site e quero destravar minhas vendas. Quando podemos falar?';
    return {
      wa: link(msg),
      cenas: NICHOS.map((x, k) => ({ r: x.r, src: B + x.img, on: k === i, mini: k === foto, tem: veio(k), cls: 'f' + k + (k === foto ? ' active' : ''),
        st: '--shift:' + (73 - x.f) + '%;--focus:' + x.f + '%', stm: 'object-position:' + Math.min(100, (x.f * 1.78 - 50) / 0.78) + '% 25%',
        go: () => { this.escolher(k); this.foca('.current'); }, leva: () => this.visita(k), chips: x.q.map((y, n) => ({ i: y[0], t: y[1], n, cls: 'c' + n })) })),
      seg: NICHOS[i].r, lista, abreLista: () => { this.setState({ lista: !lista }); if (!lista) this.foca('.tabs [aria-pressed=true]'); },
      segAntes: () => this.escolher(i - 1), segDepois: () => this.escolher(i + 1),
      pausaTxt: parado ? 'Reproduzir carrossel' : 'Pausar carrossel', pausaIc: parado ? 'M7 4v16l13-8z' : 'M9 5v14m6-14v14', pausaSt: parado ? 'stroke-width:1.8' : 'stroke-width:3',
      pausar: () => { this.n = 0; this.setState((s) => ({ parado: !s.parado, lista: false })); },
      menuOn: menu, menuCls: menu ? 'open' : '', menuIc: menu ? 'M5 5L19 19M5 19L19 5' : 'M3 8H21M3 16H21', abreMenu: () => { this.setState({ menu: !menu }); if (!menu) this.foca('#menu a'); },
      topoCls: this.state.rolou || menu ? 'topo rolou' : 'topo',
      fixoCls: 'fixo' + (this.state.noTopo ? ' no-topo' : '') + (this.state.coberto ? ' no-quiz' : ''),
      carga: this.state.carga, faixas: ['false', 'true'].map((copia) => ({ copia, l: LOGOS.map((l) => ({ src: B + l[0], nome: l[1], w: l[2] + 'px' })) })),
      cliTxt: this.state.cliPara ? 'Iniciar rolagem de clientes' : 'Pausar rolagem de clientes', cliIc: this.state.cliPara ? 'M8 5v14l11-7Z' : 'M9 6v12m6-12v12',
      cliPausa: () => { this.setState((s) => ({ cliPara: !s.cliPara })); this.rolaCli(); },
      aviso: this.state.aviso, avisoCls: 'aviso' + (this.state.noQuiz ? ' no-quiz' : ''), aceita: () => decide('sim'), recusa: () => decide('nao'),
      fixo: diag ? 'Enviar meu diagnóstico' : 'Falar no WhatsApp'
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
