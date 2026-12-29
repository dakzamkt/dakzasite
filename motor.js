// Motor mínimo de template, sem dependências.
// {{a.b}} mostra um valor; <sc-for list as> repete; <sc-if value> mostra ou esconde.
// :href e :src recebem {{valor}}; sem os dois-pontos, o Google lê {{valor}} como endereço de página.
// data-livre: o motor desenha uma vez e não mexe mais dentro do elemento.
// Cada setState() redesenha só o que mudou, então animações e foco são preservados.
class Pagina {
  constructor(props) { this.props = props; this.state = {}; }
  setState(novo) {
    Object.assign(this.state, typeof novo === 'function' ? novo(this.state) : novo);
    if (this.alvo && !this.fila) { this.fila = true; queueMicrotask(() => { this.fila = false; this.desenhar(); }); }
  }
  montar(modelo, alvo) { this.modelo = modelo.content; this.alvo = alvo; this.desenhar(); if (this.componentDidMount) this.componentDidMount(); }
  desenhar() { const f = document.createDocumentFragment(); criar(this.modelo, f, this.renderVals(), ''); ajustar(this.alvo, f); }
}
const ler = (c, p) => p.trim().split('.').reduce((a, k) => (a == null ? a : a[k]), c);
const texto = (t, c) => t.replace(/\{\{(.*?)\}\}/g, (x, p) => { const v = ler(c, p); return v == null ? '' : v; });
const so = /^\{\{(.*?)\}\}$/;
function criar(de, para, c, chave) {
  [...de.childNodes].forEach((n, i) => {
    const k = chave + '/' + i;
    if (n.nodeType === 3) { const t = document.createTextNode(texto(n.data, c)); t.chave = k; para.append(t); return; }
    if (n.nodeType !== 1) return;
    const tag = n.localName;
    if (tag === 'sc-if') { if (ler(c, so.exec(n.getAttribute('value'))[1])) criar(n, para, c, k); return; }
    if (tag === 'sc-for') { const as = n.getAttribute('as'); (ler(c, so.exec(n.getAttribute('list'))[1]) || []).forEach((v, j) => criar(n, para, { ...c, [as]: v }, k + ':' + j)); return; }
    const e = document.createElementNS(n.namespaceURI, tag); e.chave = k;
    for (const a of n.attributes) {
      const m = so.exec(a.value);
      if (a.name.startsWith('on') && m) e[a.name] = ler(c, m[1]);
      else e.setAttribute(a.name.replace(':', ''), texto(a.value, c));
    }
    criar(n, e, c, k); para.append(e);
  });
}
function ajustar(velho, novo) {
  const antes = new Map([...velho.childNodes].map((n) => [n.chave, n]));
  let pos = velho.firstChild;
  for (const n of [...novo.childNodes]) {
    let v = antes.get(n.chave);
    if (v) {
      antes.delete(n.chave);
      if (n.nodeType === 3) { if (v.data !== n.data) v.data = n.data; }
      else {
        for (const a of n.attributes) if (v.getAttribute(a.name) !== a.value) { v.setAttribute(a.name, a.value); if (a.name === 'value') v.value = a.value; }
        for (const ev of ['onclick', 'oninput', 'onchange']) v[ev] = n[ev];
        if (!n.hasAttribute('data-livre')) ajustar(v, n);
      }
    } else v = n;
    if (v === pos) pos = pos.nextSibling; else velho.insertBefore(v, pos);
  }
  antes.forEach((n) => n.remove());
}
