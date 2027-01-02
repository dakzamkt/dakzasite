// Soluções (Dakza OS, DakzaGO e simulações), resultados e mensagem do WhatsApp editável. Vem do arquivo do cliente.
// Mexe só dentro de #solucoes, #df-end e #rodape, marcados com data-livre no index.html.
;(()=>{
const area=document.querySelector('#solucoes'),el=s=>area.querySelector(s),src=el('#os-source')
const paths={chat:'M21 14a4 4 0 0 1-4 4H9l-6 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3zM8 9h8M8 13h5',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',db:'M4 5a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0',chart:'M4 20V3M4 20h17M8 15l4-5 4 2 5-7M17 5h4v4',go:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',ok:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M8 12l3 3 5-6',add:'M5 12h14M12 5v14',tick:'M4 12l5 5 11-11'}
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const stories=[
{title:'Não sei quais contatos estão prontos para comprar.',icon:'chat',name:'Carla Martins',origin:'WhatsApp · Anúncio no Instagram',tag:['Sem prioridade','Pronta para negociar'],chat:[['Oi! Vi o anúncio. Vocês entregam até sexta?','21:48'],['Oi, Carla! Para qual cidade e quantas unidades?','21:48',1],['Para Caxias do Sul. Preciso de 20 unidades.','21:49']],off:'A mensagem chegou à noite e ficou sem resposta.',on:'A IA identificou quantidade e prazo. Júlia recebeu a conversa.',record:'Pedido de 20 unidades e origem do anúncio',simple:'Contato de Carla e origem do anúncio',pending:'A equipe precisa cadastrar o contato e a origem.',follow:'Retorno agendado para amanhã às 9h com Júlia.',miss:'Ninguém agendou o próximo contato.',benefit:'A IA identifica sinais de compra e entrega ao vendedor a conversa com o contexto do pedido.'},
{title:'Envio orçamentos e esqueço de dar retorno.',icon:'clock',name:'Paulo Ribeiro',origin:'WhatsApp · Orçamento de segunda',tag:['Há 3 dias sem retorno','Cliente respondeu'],chat:[['Vou analisar a proposta e te aviso.','Seg, 15:12'],['Oi, Paulo! Ficou alguma dúvida sobre o orçamento?','Qui, 9:00',1],['Se puder parcelar em três vezes, eu fecho.','Qui, 9:03']],off:'A proposta segue parada desde segunda-feira.',on:'A IA identificou a condição para fechar e avisou Rafael.',record:'Condição de pagamento solicitada',simple:'Proposta enviada na segunda-feira',pending:'Rafael precisa procurar o orçamento na conversa.',follow:'Mensagem de retorno enviada após três dias.',miss:'O retorno depende da memória do vendedor.',benefit:'Você define quando retomar cada conversa. A IA sinaliza a hora de o vendedor negociar.'},
{title:'Minha equipe perde tempo atualizando o sistema.',icon:'db',name:'Ana Souza',origin:'WhatsApp · Pedido de proposta',tag:['Cadastro pendente','Registro atualizado'],chat:[['Pode mandar a proposta de 12 peças para amanhã?','10:16'],['Claro, Ana. É para a unidade do centro?','10:16',1],['Sim! Pode falar com o André na entrega.','10:17']],off:'Um vendedor precisa ler e copiar os dados da conversa.',on:'A IA confirmou a unidade e identificou o responsável pela entrega.',record:'Quantidade, prazo, unidade e responsável',simple:'Quantidade e prazo da proposta',pending:'As informações continuam só no WhatsApp.',follow:'Lembrete de envio da proposta criado para hoje às 15h.',miss:'O vendedor ainda precisa agendar o envio.',benefit:'O DAKZA OS organiza os dados da conversa e atualiza o cadastro sem exigir que o vendedor digite tudo de novo.'},
{title:'Invisto em anúncios e não sei quais geram vendas.',icon:'chart',name:'Bruno Lima',origin:'WhatsApp · Campanha de inverno',tag:['Origem não registrada','Venda atribuída'],chat:[['Vi a oferta no Instagram. Ainda tem o kit?','14:08'],['Temos, Bruno! Quer o kit completo ou o básico?','14:08',1],['O completo. Já fiz o pagamento de R$ 480.','14:14']],off:'O marketing não consegue ligar o contato à venda.',on:'A IA identificou o interesse no kit completo e encaminhou o pedido.',record:'Venda de R$ 480 vinculada à campanha de inverno',simple:'Venda de R$ 480 vinculada à campanha de inverno',pending:'A venda e o anúncio aparecem em relatórios separados.',follow:'Pós-venda programado para dois dias após a entrega.',miss:'A equipe precisa lembrar de fazer o pós-venda.',benefit:'A gestão vê quais campanhas geram receita e pode decidir onde investir com base nas vendas registradas.'}]
const integrations=['Você continua usando seu sistema. A Dakza configura a integração e você escolhe os dados que a IA atualiza.','Continue com sua planilha. A Dakza conecta as colunas que sua equipe usa para acompanhar cada negociação.','Sem CRM? O DAKZA OS reúne os contatos, o histórico e as próximas ações em um painel.']
const where=['no seu sistema','na sua planilha','no painel do DAKZA OS']
let selected=0,features=[false,false,false],interacted=false
const controls=el('.os-tools'),sw=el('.switch'),wall=el('.os-window')
el('.os-select').insertAdjacentHTML('afterbegin',svg('db'))
el('.os-select').insertAdjacentHTML('beforeend',svg('down'))
function button(group,cls,click){
let b=document.createElement('button');b.type='button';b.className=cls;b.onclick=()=>{interacted=true;click()};group.append(b);return b}
stories.forEach((s,i)=>{const b=button(el('.os-pains'),'pain',()=>{selected=i;render()})
b.innerHTML='<span class="os-glyph">'+svg(s.icon)+'</span><span>'+s.title+'</span>'+svg('go')})
for(let j=0;j<3;j++)button(controls,'os-tool',()=>{features[j]=!features[j];render()})
sw.onclick=()=>{interacted=true;features.fill(!features.some(Boolean));render()}
src.onchange=()=>{interacted=true;render()}
function render(initial=false){
const s=stories[selected],idx=src.selectedIndex,tools=['Qualificar com IA',['Atualizar CRM','Atualizar planilha','Organizar contatos'][idx],selected===3?'Pós-venda':'Retorno automático']
const [ia,db,follow]=features,live=features.some(Boolean),replied=selected===1?follow:ia,ranked=ia&&replied
const key=[ia,follow,db,db][selected]
Array.from(el('.os-pains').children).forEach((b,i)=>b.setAttribute('aria-pressed',selected===i))
el('.os-context').textContent=integrations[idx]
sw.setAttribute('aria-checked',live);sw.setAttribute('aria-label',live?'Desligar DAKZA OS na simulação':'Ligar DAKZA OS na simulação')
sw.querySelector('span').textContent=live?'Ligado':'Ligar agora'
el('.os-panel').classList.toggle('os-yes',key)
Array.from(controls.children).forEach((b,i)=>{b.innerHTML=svg(features[i]?'tick':'add')+tools[i];b.setAttribute('aria-pressed',features[i])})
const bubbles=s.chat.slice(0,replied?3:1).map(([text,time,out])=>'<div class="os-bubble '+(out?'out':'')+'">'+text+'<small>'+(out?(selected===1?'Automação':'IA')+' · ':'')+time+'</small></div>').join('')
const log=[[ranked,ranked?s.on:replied?'A equipe precisa avaliar a resposta do cliente.':selected===1&&ia?'A IA identificou uma proposta em aberto.':s.off],[db,db?(replied?s.record:s.simple)+' '+where[idx]+'.':s.pending],[follow,follow?s.follow:s.miss]]
if(selected===1&&ia&&!follow)log[0][0]=true
if(selected===2&&db&&!ia)log[0]=[true,'Quantidade e prazo extraídos da mensagem.']
if(selected===3&&db&&!ia)log[0]=[false,'A equipe ainda precisa responder e confirmar o pedido.']
wall.innerHTML='<div class="os-contact"><div class="os-person"><span class="os-avatar">'+s.name.split(' ').map(v=>v[0]).join('')+'</span><div><b>'+s.name+'</b><small>'+s.origin+'</small></div></div><span class="os-chip">'+s.tag[Number(key)]+'</span></div><div class="os-chat">'+bubbles+(replied?'':'<div class="os-time">'+['11 horas sem resposta','3 dias sem retorno','Cadastro manual pendente','Venda sem origem identificada'][selected]+'</div>')+'</div><div class="os-log">'+log.map(([ok,text])=>'<div class="os-row '+(ok?'ok':'')+'">'+svg(ok?'ok':'clock')+text+'</div>').join('')+'</div>'
wall.classList.toggle('os-change',!initial)
el('.os-benefit').textContent=s.benefit
const chosen=tools.filter((_,i)=>features[i])
el('.talk-os').href='https://wa.me/5554996357707?text='+encodeURIComponent('Olá, Dakza! Quero conhecer a assessoria da Dakza. '+s.title+' Hoje uso '+src.value.toLowerCase()+'. '+(chosen.length?'Quero automatizar as seguintes tarefas: '+chosen.join(', ')+'.':'Quero saber como a IA pode ajudar minha equipe.'))
}

const fields=[...area.querySelectorAll('.os-fields input')]
function estimate(){
const [a,b,c]=fields.map(f=>f.valueAsNumber)
const minutes=a*b*c*5
el('output').textContent=fields.every(f=>f.value&&f.validity.valid)?[Math.floor(minutes/60)?Math.floor(minutes/60).toLocaleString('pt-BR')+'h':'',minutes%60?minutes%60+' min':'','por semana'].filter(Boolean).join(' '):'Confira os valores'
}
fields.forEach(f=>f.oninput=estimate);estimate()
const views=Array.from(area.querySelectorAll('.viewpick button')),tabs=Array.from(area.querySelectorAll('.mg-tabs button'))
const roster=['Marina','Caio','Bia'],rep=el('.mg-title select'),panel=el('.mg-report'),messages=el('.mg-convo')
const dataset=[
[['Pedro',1755,1],['Sofia',1592,1],['Otávio',970,0],['Clara',660,1],['Diego',0,0]],
[['Lívia',2800,0],['Maurício',1430,1],['Alice',990,0],['Lara',650,1],['Rui',430,0]],
[['Lucas',3200,1],['Elisa',1470,0],['Jorge',1200,1],['Davi',755,0],['Mila',0,1]]
]
const sold=[ [2450,1320],[2100],[1750,890,1200] ],lost=[[450],[700],[]]
const sum=xs=>xs.reduce((n,x)=>n+x,0),cash=v=>'R$ '+v.toLocaleString('pt-BR')
let teamView=true,person=0,deal=1,report=1,history=[],reason=false,agenda=false,confirmed=false
const latest=()=>history.at(-1)
const records=p=>history.filter(h=>h.p===p)
const active=(p,d)=>!records(p).some(h=>h.d===d)
const openDeals=(p,start=false)=>dataset[p].filter((r,d)=>start||active(p,d))
const volume=xs=>sum(xs.map(r=>r[1]))
const describe=h=>h.kind===0?'Ganhei '+(h.d+1)+' = '+h.amount:h.kind===1?'Perdi '+(h.d+1):'Não é orçamento '+(h.d+1)
const action=(label,fn)=>{let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;el('.mg-actions').appendChild(b)}
const chat=(t,mine=false)=>'<div class="mg-message '+(mine?'mg-me':'')+'">'+t+'</div>'
const row=arr=>'<tr>'+arr.map(t=>'<td>'+t+'</td>').join('')+'</tr>'
const table=(headers,rows,highlight=true)=>'<table class="mg-table"><thead><tr>'+headers.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>highlight&&i===person?r.replace('<tr>','<tr class="chosen">'):r).join('')+'</tbody></table>'
const metric=(a,b,c)=>'<div class="mg-kpi">'+a+'<b>'+b+'</b><em>'+c+'</em></div>'
const coach=(a,b)=>'<div class="mg-coach"><b>'+a+'</b>'+b+'</div>'
const config=el('.mg-config'),mode=el('#mode'),dest=el('#dest')
const checks=[...config.querySelectorAll('[type=checkbox]')],hours=[...config.querySelectorAll('[type=time]')]
const titles=['Prioridades','Fechamento','Tráfego pago']
const clock=i=>hours[i].value||hours[i].defaultValue
function preferences(){
checks.forEach((v,i)=>{
v.disabled=v.checked&&checks.filter(x=>x.checked).length===1
hours[i].disabled=tabs[i].hidden=!v.checked
tabs[i].textContent=(i===2?'':clock(i).replace(':00','h')+' · ')+titles[i]
})
el('.mg-boss small').textContent=dest.value
if(teamView)el('.talk-os').href='https://wa.me/5554996357707?text='+encodeURIComponent('Olá, Dakza! Quero a assessoria da Dakza para integrar os dados da minha operação ao Dakza OS e personalizar os avisos. Equipe comercial: '+mode.value+'. '+dest.value+': '+titles.map((t,i)=>checks[i].checked?t+' às '+clock(i):'').filter(Boolean).join(', ')+'.')
}
config.onchange=()=>{preferences();update()}
function typeReply(){
let form=document.createElement('form')
form.className='mg-type'
form.innerHTML='<input aria-label="Resposta ao DakzaGO" required maxlength="48" placeholder="Ganhei '+(deal+1)+' = 840"><button>Enviar</button>'
el('.mg-actions').append(form)
const field=form.querySelector('input')
field.oninput=()=>field.setCustomValidity('')
form.onsubmit=e=>{
e.preventDefault()
const match=field.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').match(/^(ganhei|perdi|nao e orcamento) ([1-5])(?: *= *(?:r\$ *)?([1-9]\d{0,7}))?$/)
if(!match||(match[1]==='ganhei')!==!!match[3]||!active(person,+match[2]-1)){
field.setCustomValidity('Use um orçamento em aberto. Exemplo: Ganhei '+(deal+1)+' = 840, com valor em reais inteiros.')
field.reportValidity();return
}
deal=+match[2]-1
if(match[1]==='perdi'){reason=true;update()}else if(match[3])commit(0,0,+match[3]);else commit(2)
}
}
function summary(){
if(!checks[report].checked)report=checks.findIndex(v=>v.checked)
const stats=roster.map((name,p)=>{
const rec=records(p),open=openDeals(p,report===0),wins=sold[p].concat(rec.filter(h=>h.kind===0).map(h=>h.amount)),loss=lost[p].concat(rec.filter(h=>h.kind===1).map(h=>h.amount))
return {name,p,open:open.length,value:volume(open),wins:wins.length,income:sum(wins),loss:loss.length,miss:sum(loss)}})
const total=k=>sum(stats.map(r=>r[k])),big=k=>stats.reduce((a,b)=>a[k]>=b[k]?a:b)
const head=(title,time)=>'<div class="mg-flex">'+title+'<span class="mg-stamp">'+time+'</span></div>'
let html=''
if(report===0){
html=head('Prioridades do dia',clock(0))+'<div class="mg-kpis">'+metric('Em aberto',cash(total('value')),total('open')+' propostas')+metric('Em triagem','4 leads','há mais de 2h')+metric('A receber','R$ 3.690','5 pagamentos')+'</div>'
html+=table(['Equipe','Propostas','Em aberto','Triagem > 2h'],stats.map((r,i)=>row([r.name,r.open,cash(r.value),[1,1,2][i]])))
html+=coach('Por onde começar','Bia tem 2 contatos esperando há mais de 2 horas. Comece por eles. Depois, revise com '+big('value').name+' os '+cash(big('value').value)+' em propostas abertas. Este resumo mostra a posição inicial do dia.')
}else if(report===1){
html=head('Fechamento do dia',clock(1))+'<div class="mg-kpis">'+metric('Ganhas',cash(total('income')),total('wins')+' vendas')+metric('Perdidas',cash(total('miss')),total('loss')+' propostas')+metric('Em aberto',cash(total('value')),total('open')+' propostas')+'</div>'
html+=table(['Vendedor','Ganhas','Perdidas','Em aberto'],stats.map(r=>row([r.name,r.wins+' · '+cash(r.income),r.loss,r.open+' · '+cash(r.value)])))
let h=latest()
if(h)html+='<div class="mg-event">✓ '+roster[h.p]+' · '+dataset[h.p][h.d][0]+' · '+['Venda de '+cash(h.amount),'Perda por '+h.reason,'Fora dos orçamentos'][h.kind]+'</div>'
let top=big('income'),pr=big('value')
let advice=total('open')?pr.name+' tem '+pr.open+' propostas abertas, somando '+cash(pr.value)+'. Revise os próximos contatos com '+pr.name+'.':'Todas as propostas foram revisadas. Confira os pagamentos pendentes.'
if(h&&h.kind===1)advice=['Revise a proposta com '+roster[h.p]+' e mostre o que está incluído antes de discutir preço.','Veja com '+roster[h.p]+' onde a resposta demorou e ajuste a distribuição dos contatos.','Pergunte qual diferencial pesou na decisão e ajuste a próxima oferta.'][h.why]
html+=coach('Destaque e próxima ação',top.name+' lidera com '+top.wins+' vendas e '+cash(top.income)+'. '+advice)
}else{
const paid=history.filter(h=>dataset[h.p][h.d][2]),won=paid.filter(h=>h.kind===0),out=paid.filter(h=>h.kind===1),invalid=paid.filter(h=>h.kind===2).length
const nw=5+won.length,nl=5+out.length,remain=152-nw-nl-invalid
const pct=(nw/152*100).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%'
html=head('Anúncios no mês',clock(2))+'<div class="mg-kpis">'+metric('Receita',cash(10898+sum(won.map(h=>h.amount))),nw+' vendas')+metric('Perdas',nl,'de 152 leads')+metric('Conversão',pct,remain+' em andamento')+'</div>'
html+=table(['Etapas dos contatos em andamento','Leads'],[['Triagem e primeiro contato',25],['Acompanhamento',43],['Avaliações agendadas',31],['Orçamentos enviados',33-paid.length],['Aguardando pagamento',10]].map(row),false)
html+=coach('152 contatos vindos de anúncios',remain+' ainda em andamento, '+nw+' vendas, '+nl+' perdas'+(invalid?' e '+invalid+' fora do perfil':'')+'. Priorize os 10 clientes que já aguardam pagamento. Só as oportunidades de anúncios atualizam este relatório.')
}
panel.innerHTML=html
tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===report))
}
function chooseDeal(d){deal=d;reason=agenda=confirmed=false;update()}
function commit(kind,why=0,custom){
if(!active(person,deal))return
const entry=dataset[person][deal],amount=kind===0?(entry[1]?Math.round(entry[1]*.9):441):entry[1]
history.push({kind,p:person,d:deal,amount:custom||(kind===0&&deal===1&&person===0?840:amount),reason:['preço','demora no atendimento','concorrência'][why],why})
reason=false;confirmed=true;report=1;update(true)}
function update(flash=false){
const open=openDeals(person),name=roster[person],data=dataset[person],sel=data[deal],h=latest()
rep.selectedIndex=person
el('.mg-priority').innerHTML='<b>Bom dia, '+name+'!</b> '+(open.length?'Você tem <b>'+open.length+' '+(open.length===1?'orçamento aberto':'orçamentos abertos')+'</b> · '+cash(volume(open))+'.':'Todas as oportunidades foram revisadas.')
let list=el('.mg-list')
list.innerHTML=''
data.forEach(([n,v,ad],d)=>{
let rec=records(person).find(h=>h.d===d)
let b=document.createElement('button');b.type='button';b.className='mg-item';b.setAttribute('aria-pressed',d===deal&&!agenda)
b.innerHTML='<span>'+(d+1)+'</span><span><b>'+n+'</b><small>'+(ad?'Anúncio':'Indicação')+'</small></span><span>'+(rec?['Ganha · '+cash(rec.amount),'Perdida','Fora da lista'][rec.kind]:v?cash(v):'Sem valor')+'</span>'+svg('go')
b.onclick=()=>chooseDeal(d);list.appendChild(b)})
let rec=records(person).find(h=>h.d===deal)
let txt='',label=''
if(agenda){
const count=[2,3,1][person]
txt=chat('<b>Agenda de hoje</b> · '+count+' '+(count===1?'reunião marcada':'reuniões marcadas')+' e '+(count+3)+' para os próximos dias.')+chat('Há '+[1,1,2][person]+' contatos em triagem há mais de 2h. Confira também os '+open.length+' orçamentos em aberto.')
}else if(rec){
txt=chat(describe(rec),true)
if(rec.kind===1)txt+=chat('Qual foi o motivo da perda de '+sel[0]+'?')+chat('Motivo '+(deal+1)+' '+rec.reason,true)
txt+=chat(['Atualizei, '+name+'! Venda de <b>'+cash(rec.amount)+'</b> registrada para '+sel[0]+'. Pedido de avaliação no Google programado.','Perda registrada. A gestão verá o motivo no fechamento.',sel[0]+' saiu dos orçamentos. Esse contato não conta como venda perdida.'][rec.kind])
}else if(reason){
txt=chat('Perdi '+(deal+1),true)+chat('O que aconteceu com a proposta de '+sel[0]+'?')
label='Escolha o motivo da perda'
}else{
txt=chat('Enviei o retorno automático para <b>'+sel[0]+'</b>. Se houver resposta, a conversa é sua.')
label=mode.selectedIndex?'Digite Ganhei '+(deal+1)+' = 840, Perdi '+(deal+1)+' ou Não é orçamento '+(deal+1):'Responda ao robô com um toque'}
messages.innerHTML=txt
el('.mg-buttons').innerHTML='<div class="mg-mini">'+label+'</div><div class="mg-actions"></div>'
if(agenda)action('Ver orçamentos',()=>chooseDeal(deal))
else if(rec){const next=data.findIndex((r,d)=>active(person,d));if(next>=0)action('Próximo orçamento',()=>chooseDeal(next))}
else if(reason){['Preço','Demora','Concorrência'].forEach((t,i)=>action(t,()=>commit(1,i)));action('Cancelar',()=>chooseDeal(deal))}
else if(mode.selectedIndex)typeReply()
else{
action('Ganhei '+(deal+1)+' = '+(person===0&&deal===1?840:sel[1]?Math.round(sel[1]*.9):441),()=>commit(0))
action('Perdi '+(deal+1),()=>{reason=true;update()})
action('Não é orçamento '+(deal+1),()=>commit(2))}
el('.undo').hidden=!history.length
el('.agenda').textContent=agenda?'Voltar à conversa':'Ver agenda de hoje'
el('.mg-seller .mg-bridge').textContent=flash?'Resumo atualizado · Ver na gestão ↓':'Ver o resumo da gestão ↓'
summary()
if(flash&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
for(const node of [messages,panel])node.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:340})
}
}
function view(team){
teamView=team;el(".try-title").textContent=team?"Veja o DakzaGO no WhatsApp":"Veja a IA em ação na sua operação"
views.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(!team)))
el('#mg-demo').hidden=!team;el('.os-demo').hidden=team;el('.os-est').hidden=team
el('.os-guide').textContent=team?'Simule uma venda e veja o que chega ao gestor. A Dakza adapta os avisos e as respostas do robô à rotina da sua equipe.':'O Dakza OS funciona com seu ERP, CRM ou planilha e também sem um sistema instalado. Escolha uma situação e ligue a IA para ver o que muda.'
el('.os-foot h3').textContent=team?'O que você quer acompanhar de perto?':'Seu time decide. A IA executa.'
if(team){
el('.os-benefit').textContent='Vamos definir juntos o primeiro aviso ou retorno automático que pode ajudar sua equipe a aproveitar mais oportunidades.'
preferences()
}else render(true)
}
rep.onchange=()=>{person=rep.selectedIndex;chooseDeal(Math.max(0,dataset[person].findIndex((r,i)=>active(person,i))))}
tabs.forEach((b,i)=>b.onclick=()=>{report=i;summary()})
views.forEach((b,i)=>b.onclick=()=>view(i===0))
el('.agenda').onclick=()=>{agenda=!agenda;reason=false;update()}
el('.undo').onclick=()=>{const e=history.pop();if(!e)return;person=e.p;report=1;chooseDeal(e.d)}
el('.restart').onclick=()=>{mode.selectedIndex=dest.selectedIndex=0;checks.forEach((v,i)=>{v.checked=true;hours[i].value=hours[i].defaultValue});preferences();person=0;history=[];report=1;chooseDeal(1)}
const order=el('#order')
function trace(){
const i=order.selectedIndex
const detail=[
['Google Ads','Venda ganha','Pedido faturado','a receber','Vencimento amanhã'],
['Indicação · Telefone','Venda ganha','Em separação','a faturar','Confira a previsão de emissão da nota'],
['Campanha de reativação','Venda ganha','Pedido faturado','recebidos','Pagamento confirmado · Inicie o pós-venda']
][i]
el('#trace').innerHTML=[['Origem',detail[0]],['CRM',detail[1]],['ERP',detail[2]],['Financeiro',cash(sold[i][0])+' '+detail[3]]].map((r,j)=>'<div><i>'+['↗','◎','◇','$'][j]+'</i><b>'+r[0]+'</b><span>'+r[1]+'</span></div>').join('')+'<em class="state'+i+'">'+detail[4]+'</em>'
}
order.onchange=trace
el('#nextOrder').onclick=()=>{order.selectedIndex=(order.selectedIndex+1)%3;trace()}
trace()
update();view(true)

})()
;(()=>{
const cases=[
{
 title:'demora no atendimento',client:'Ana',time:'09:28',source:'Anúncio no Instagram',quote:'Vocês têm horário para uma avaliação hoje?',
 tags:['Agendamento','Para hoje'],from:'Novo contato',to:'Triagem',end:'Avaliação agendada',
 agent:'A IA identifica a urgência e direciona a conversa para Marina.',
 next:'A IA atualiza a agenda e programa o lembrete da consulta.',
 rep:'Marina',sendTime:'10:00',headline:'Ana espera há 32 min',queue:'Ela quer uma avaliação hoje. Você tem uma vaga às 15h. Confirme se esse horário funciona.',
 items:[['1','Ana','32 min'],['2','Luísa','24 min'],['3','Rui','18 min']],
 response:'Ana confirmou às 15h',reply:'Avaliação agendada. Luísa é a próxima da fila.',
 kpi:['12','Novos contatos','4','Esperam há mais de 15 min','32 min','Maior espera'],updated:['12','Novos contatos','3','Esperam há mais de 15 min','24 min','Maior espera'],
 graph:'Clientes em atraso por vendedor',bars:[['Marina',3],['Caio',1],['Bia',0]],after:[['Marina',2],['Caio',1],['Bia',0]],
 decision:'Marina concentra 3 dos 4 atrasos. Combine com o gerente quem pode assumir parte da fila agora.',
 decision2:'Ana já agendou. Peça ao gerente para verificar se Bia pode atender Luísa, que espera há 24 minutos.',
 service:'Definimos com sua equipe o prazo de atendimento e ajustamos a distribuição das conversas até reduzir a espera nos horários de pico.',
 blind:['“Achei que alguém já tivesse respondido.”','A mensagem ficou entre outras conversas. Marina não sabe que Ana aguarda uma vaga para hoje.','“Quantos clientes estão esperando?”','O gerente precisa abrir cada conversa para identificar atrasos e distribuir os atendimentos.']
},
{
 title:'orçamento parado',client:'Sofia',time:'09:03',source:'Orçamento de R$ 840',quote:'Se puder parcelar em 3 vezes, eu fecho.',
 tags:['Intenção de compra','Parcelamento'],from:'Orçamento enviado',to:'Negociação',end:'Venda ganha',
 agent:'A IA pausa os lembretes e passa a negociação para Caio.',
 next:'A IA interrompe os retornos e agenda o pedido de avaliação no Google.',
 rep:'Caio',sendTime:'09:04',headline:'Comece pela Sofia',queue:'Ela respondeu ao retorno automático. Confirme a condição de pagamento em 3 vezes.',
 items:[['1','Sofia','R$ 840'],['2','Marcos','R$ 1.755'],['3','Lia','R$ 1.592']],
 response:'Ganhei 1 = 840',reply:'Venda de R$ 840 registrada. Marcos é o próximo da lista.',
 kpi:['R$ 6.300','Em aberto','5','Propostas','3 dias','Desde a proposta mais antiga'],updated:['R$ 5.460','Em aberto','4','Propostas','R$ 840','Venda ganha'],
 graph:'Propostas em aberto por vendedor',bars:[['Caio',4187],['Marina',1193],['Bia',920]],after:[['Caio',3347],['Marina',1193],['Bia',920]],currency:true,
 decision:'Caio concentra 66% do valor em aberto. Alinhe com o gerente as condições de parcelamento que ele pode oferecer hoje.',
 decision2:'Caio fechou R$ 840. Confirme o faturamento no ERP e revise com o gerente as duas propostas que restaram com ele.',
 service:'Ajustamos com o time o momento e o texto de cada retorno. Acompanhamos as respostas e as vendas até chegar à meta combinada.',
 blind:['“Será que a Sofia ainda tem interesse?”','O retorno depende da memória de Caio. A condição para fechar fica escondida na conversa.','“Qual proposta merece atenção?”','A lista de orçamentos não mostra quem está pronto para comprar nem o que falta para fechar.']
},
{
 title:'falta de dados para decidir',client:'Júlia',time:'08:00',source:'Campanha de reativação',quote:'Pode mandar o link de pagamento agora?',
 tags:['Reativação','Pronta para pagar'],from:'Negociação',to:'Pagamento solicitado',end:'Aguardando pagamento',
 agent:'A IA vincula a oportunidade à campanha e confere o pedido no ERP.',
 next:'A IA acompanha o pedido no ERP. A venda só entra na receita após a confirmação.',
 rep:'Bia',sendTime:'08:02',headline:'Fale com Júlia primeiro',queue:'Ela pediu o link. Depois, confira os outros dois pedidos de pagamento da sua carteira.',
 items:[['1','Júlia','R$ 2.400'],['2','Davi','R$ 1.264'],['3','Lucas','R$ 990']],
 response:'Enviei o link para a Júlia',reply:'Etapa atualizada. Vou acompanhar a confirmação do pagamento no ERP.',
 kpi:['152','Leads de anúncios','5 vendas','3,3% de conversão','R$ 10.898','Receita no mês'],updated:['152','Leads de anúncios','5 vendas','3,3% de conversão','R$ 10.898','Receita no mês'],
 graph:'142 leads em andamento · 5 perdidos',bars:[['Em atendimento',45],['Com orçamento',87],['Pagamento',10]],after:[['Em atendimento',45],['Com orçamento',86],['Pagamento',11]],
 decision:'Revise os 87 orçamentos com o gerente. Faça uma campanha só para quem parou de responder e meça as vendas no ERP.',
 decision2:'Júlia aguarda pagamento. Dos 86 com orçamento, selecione quem parou de responder para a campanha.',
 service:'Definimos os sinais de intenção de compra, escolhemos o público com a gestão e testamos campanhas para gerar picos de vendas. O ERP mostra o que virou receita.',
 blind:['“Ligo para quem primeiro?”','Bia vê uma lista de mensagens, sem saber quais clientes já pediram para pagar.','“Qual campanha gerou vendas?”','Sem cruzar anúncios, CRM e ERP, a diretoria vê o custo dos contatos, mas não sabe onde concentrar o investimento.']
}]
const root=document.querySelector('#dk-scenes'),q=s=>root.querySelector(s)
const picks=Array.from(root.querySelectorAll('.fx-pick button')),switches=Array.from(root.querySelectorAll('[role=switch]'))
const ic=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#fx-'+name+'"/></svg>'
let scene=1,mode=2,done=false
const flow=q('.fx-flow'),phone=q('.fx-phone'),dash=q('.fx-dash')
function render(){
 const a=cases[scene]
 root.dataset.mode=mode
 picks.forEach((p,i)=>p.setAttribute('aria-pressed',i===scene))
 switches.forEach((s,i)=>{s.setAttribute('aria-checked',i<mode);s.lastElementChild.textContent=i<mode?'Ligado':'Desligado'})
 const step=(title,icon,text)=>'<div class="fx-step"><label>'+ic(icon)+title+'</label>'+text+'</div>'
 flow.innerHTML='<div class="fx-in"><div>'+ic('whats')+'<b>'+a.client+'</b><small>'+a.time+'</small></div><strong>“'+a.quote+'”</strong><small>'+a.source+'</small></div>'+
 step('IA classifica','tag',mode===2?'<div class="fx-chips">'+(done?[['Agendamento','Parcelamento','Reativação'][scene],['Confirmado','Fechada','Link enviado'][scene]]:a.tags).map(t=>'<span>'+t+'</span>').join('')+'</div>':'As etiquetas dependem de preenchimento manual.')+
 step('IA move no CRM','pipeline',mode===2?'<div class="fx-stage">'+(done?a.to:a.from)+ic('down')+'<b>'+(done?a.end:a.to)+'</b></div>':'O vendedor precisa entrar no CRM para mudar a etapa.')+
 step('Próxima ação','bolt',mode===2?(done?a.next:a.agent):'A equipe precisa lembrar de cada retorno.')
 const heading=(txt,time)=>'<div class="fx-from"><span><img alt="" src="assets/dakza-k.webp"></span><b>'+txt+'</b><small>'+time+'</small></div>'
 const list='<div class="fx-queue">'+a.items.map(([n,name,amount],i)=>'<div class="'+(done&&i===0?'fx-resolved':'')+'"><i>'+(done&&i===0?'✓':n)+'</i>'+name+'<b>'+amount+'</b></div>').join('')+'</div>'
 const kpis=done?a.updated:a.kpi, bars=done?a.after:a.bars,max=Math.max(...a.bars.map(r=>r[1]))
 const stats='<div class="fx-metrics">'+[0,2,4].map(i=>'<div><b>'+kpis[i]+'</b><span>'+kpis[i+1]+'</span></div>').join('')+'</div>'+
 '<div class="fx-legend">'+a.graph+'</div><div class="fx-bars">'+bars.map(([n,v])=>'<div class="'+(v===Math.max(...bars.map(r=>r[1]))?'fx-top':'')+'"><span>'+n+'</span><div><i style="width:'+(v/max*100)+'%"></i></div><b>'+(a.currency?'R$ ':'')+v.toLocaleString('pt-BR')+'</b></div>').join('')+'</div>'
 const empty=(h,p)=>'<div class="fx-empty">'+ic('clock')+'<strong>'+h+'</strong>'+p+'</div>'
 if(mode===2){
 phone.innerHTML=heading('DakzaGO · WhatsApp de '+a.rep,a.sendTime)+'<div class="fx-balloon"><b>'+a.headline+'</b> '+a.queue+list+'</div>'+
 (done?'<div class="fx-sent">'+a.response+ic('checks')+'</div><div class="fx-balloon fx-reply">'+a.reply+'</div><button class="fx-answer">Refazer simulação '+ic('reset')+'</button>':'<button class="fx-answer"><small>Simular resposta</small><b>'+a.response+'</b>'+ic('send')+'</button>')
 q('.fx-answer').onclick=()=>{done=!done;render();q('.fx-answer').focus({preventScroll:true})}
 dash.innerHTML=heading('DakzaGO · Resumo da diretoria',a.sendTime)+stats+'<div class="fx-decision">'+ic('target')+'<div><b>Onde agir agora</b> '+(done?a.decision2:a.decision)+'</div></div>'
 }else if(mode===1){
 phone.innerHTML=heading('Dakza OS · Fila de '+a.rep,'CRM')+list+'<div class="fx-empty">O CRM reúne a carteira. Sem o DakzaGO, '+a.rep+' precisa consultar o painel para descobrir quem priorizar.</div>'
 dash.innerHTML=heading('Dakza OS · Painel da gestão','CRM')+stats+'<div class="fx-decision">Indicadores disponíveis no painel. Os alertas e as recomendações pelo WhatsApp estão desligados.</div>'
 }else{
 phone.innerHTML=empty(...a.blind.slice(0,2));dash.innerHTML=empty(...a.blind.slice(2))
 }
 q('.fx-status').textContent=(done?'CRM atualizado · '+a.end+'. ':'')+['Ligue o Dakza OS para reunir os dados da operação. Ao ligar o DakzaGO, o OS também é ativado.','Ligue o DakzaGO para ver a IA atualizar o CRM e enviar os avisos.','Dados de exemplo. Desligue os recursos para comparar.'][mode]
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) for(const node of [flow,phone,dash])node.animate([{opacity:.65,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:240})
}
picks.forEach((p,i)=>p.onclick=()=>{scene=i;done=false;render()})
switches.forEach((b,i)=>b.onclick=()=>{mode=mode>i?i:i+1;done=false;render()})
document.addEventListener('click',e=>{
 const link=e.target.closest('.see-os')
 if(!link)return
 root.closest('details').open=true;requestAnimationFrame(()=>root.closest('details').scrollIntoView());scene=[0,1,2,2][Number(link.dataset.pain)]??1;mode=2;done=false;render()
})
render()
})()

;(()=>{
 const root=document.getElementById('dakza-os'),q=s=>root.querySelector(s)
 const all=s=>Array.from(root.querySelectorAll(s))
 const dashboards=all('.dk-payload'),run=q('.dk-run')
 let sold=false
 const currency=n=>'R$ '+n.toLocaleString('pt-BR')
 const channels=all('.dk-sources .dk-choice')
 const sources=[
  {name:'Lia',origin:'Anúncio no Instagram',lead:'Bia',amount:1190,
   message:'Oi, Lia! Conseguiu ver a proposta? Posso conferir o prazo de entrega pra você?',
   reply:'Se chegar até sexta, eu fecho.',next:'Confirme o prazo com a expedição. A IA já marcou a entrega como prioridade.',
   bars:[2280,1440,1850],counts:[2,2,2],
   owner:'<b>5 vendas em 152 contatos.</b> Compare a conversão por anúncio antes de redistribuir a verba.',
   manager:'<b>Dois pedidos com a Bia.</b> Confirme com a expedição se o prazo solicitado pela Lia é viável.',
   follow:'Fale com Rui sobre a proposta de R$ 660.',directorDone:'A campanha passou de 5 para 6 vendas em 152 contatos. Confira o faturamento.',
   leadDone:'Confira com a Bia a entrega até sexta e o retorno para Rui.'},
  {name:'João',origin:'Busca no Google e visita à loja',lead:'Marina',amount:1450,
   message:'Oi, João! Gostou do modelo que viu na loja? Quer que eu confira se ainda tem em estoque?',
   reply:'Pode reservar? Passo hoje às 17h.',next:'Confirme a reserva. A IA já registrou a visita de hoje às 17h no CRM.',
   bars:[1200,2210,960],counts:[1,2,1],
   owner:'<b>Da busca à loja.</b> Confira quantas visitas geraram propostas e planeje uma ação para quem ainda não voltou.',
   manager:'<b>Marina tem duas propostas.</b> Libere a reserva para João e organize a retirada com a loja.',
   follow:'Retome a proposta da Luísa, de R$ 760.',directorDone:'A IA vinculou a venda à busca e à visita. Confira o pedido no ERP.',
   leadDone:'Organize a retirada com a loja e revise a proposta da Luísa com Marina.'},
  {name:'Sofia',origin:'Reativação da base',lead:'Caio',amount:840,
   message:'Oi, Sofia! Quer que eu veja as opções de pagamento daquele orçamento?',
   reply:'Se puder parcelar em 3 vezes, eu fecho.',next:'Confirme as condições pelo WhatsApp. A IA já moveu a proposta para negociação.',
   bars:[4187,1193,920],counts:[3,1,1],
   owner:'<b>Há 3 dias sem avanço.</b> Avalie com o gerente uma campanha de parcelamento para reativar essa carteira.',
   manager:'<b>Caio concentra 66% do valor.</b> Confirme com ele se pode oferecer 3 parcelas à Sofia.',
   follow:'Retome a proposta de R$ 1.755 do Marcos.',directorDone:'Confira o faturamento no ERP antes de medir o retorno da campanha.',
   leadDone:'Revise com Caio as duas propostas que continuam em aberto.'},
  {name:'Renata',origin:'Indicação de cliente',lead:'Marina',amount:920,
   message:'Oi, Renata! A Júlia indicou você. Posso reservar a visita no horário que conversamos?',
   reply:'Pode reservar para amanhã? Já quero fechar.',next:'Confirme o horário e envie o link de pagamento.',
   bars:[1310,2640,1080],counts:[1,3,1],
   owner:'<b>5 propostas por indicação.</b> Veja quais clientes trouxeram as oportunidades de maior valor.',
   manager:'<b>3 indicações com Marina.</b> Confira a disponibilidade da equipe para as visitas.',
   follow:'Confirme as outras duas visitas da semana.',directorDone:'A IA vinculou a compra à indicação de Júlia.',
   leadDone:'Confirme com Marina as duas visitas pendentes.'},
  {name:'Bruno',origin:'Prospecção fria com IA',lead:'Caio',amount:3200,
   message:'Oi, Bruno! Sua equipe já avaliou a proposta? Posso ajustar as condições para as duas filiais.',
   reply:'Pode enviar o contrato para as duas unidades?',next:'Envie o contrato. A IA já classificou a empresa como lead quente.',
   bars:[5280,2110,1430],counts:[2,1,1],
   owner:'<b>4 empresas com proposta.</b> Compare o retorno por setor para orientar a próxima prospecção.',
   manager:'<b>Caio atende duas empresas.</b> Confira se as condições para as duas filiais estão aprovadas.',
   follow:'Priorize a proposta de R$ 2.080.',directorDone:'Use o perfil da empresa que fechou para refinar a próxima busca.',
   leadDone:'Revise o prazo da proposta de R$ 2.080 com Caio.'}
 ]
 let channel=2
 const staff=['Caio','Marina','Bia']
 const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#fx-'+id+'"/></svg>'
 const morning='<div class="dk-time">'+icon('sun')+'<b>08:00 · Day In</b><span>Início do dia</span></div>'
 const evening='<div class="dk-time">'+icon('moon')+'<b>18:00 · Day Off</b><span>Fim do dia</span></div>'
 const parts=(start,end)=>'<div class="dk-in">'+morning+start+'</div><div class="dk-off">'+evening+end+'</div>'
 function display(){
  const c=sources[channel],amount=currency(c.amount),rep=staff.indexOf(c.lead)
  const count=c.counts.reduce((a,b)=>a+b,0),total=c.bars.reduce((a,b)=>a+b,0)
  const remaining=count-Number(sold),open=total-(sold?c.amount:0),pending=c.counts[rep]-Number(sold)
  const repOpen=currency(c.bars[rep]-(sold?c.amount:0))
  const wins=[5,3,2,4,2][channel]+Number(sold),losses=[5,1,3,1,2][channel]
  const revenue=[10898,3750,8342,4100,6290][channel]+(sold?c.amount:0)
  const bars=c.bars.map((n,i)=>'<div><span>'+staff[i]+'</span><div><i style="width:'+n/Math.max(...c.bars)*100+'%"></i></div><strong>'+currency(n)+'</strong></div>').join('')
  channels.forEach((b,i)=>b.setAttribute('aria-pressed',i===channel))
  const message=sold?'Agradeço a compra, '+c.name+'! Posso ajudar em mais alguma coisa?':c.message
  q('#dk-contact').innerHTML='<div class="dk-task">'+icon(sold?'checks':'send')+(sold?'Pós-venda automático':'Follow-up automático')+' · Em nome de '+c.lead+'</div><div class="dk-outbound">“'+message+'”</div>'
  dashboards[0].innerHTML=parts(
   '<div class="dk-amount">'+currency(total)+'</div><div class="dk-caption">em '+count+' orçamentos em aberto</div><p>'+c.owner+'</p>',
   '<div class="dk-day"><span>'+wins+' vendas · '+currency(revenue)+'</span><span>'+losses+(losses===1?' perdida':' perdidas')+'</span></div><p><b>'+currency(open)+'</b> em '+remaining+' propostas em aberto. '+(sold?c.directorDone:'Revise os motivos das perdas com a gerência.')+'</p>')
  dashboards[1].innerHTML=parts(
   '<div class="dk-bars">'+bars+'</div><p>'+c.manager+'</p>',
   '<strong>'+c.lead+' · '+repOpen+' em aberto</strong><p>'+(sold?amount+' em venda confirmada. '+c.leadDone:'A proposta de '+c.name+' ainda está em negociação. Confira o próximo passo com '+c.lead+'.')+'</p>')
  dashboards[2].innerHTML=parts(
   '<div class="dk-subject">'+c.lead+' · '+c.counts[rep]+' orçamentos · '+currency(c.bars[rep])+'</div><div class="dk-chat"><strong>10:15 · '+c.name+' respondeu · '+amount+'</strong>“'+c.reply+'”</div><p><b>'+c.lead+', assuma a conversa.</b> '+c.next+'</p>',
   '<strong>'+(sold?'Venda registrada · '+amount:c.name+' · '+amount+' em negociação')+'</strong><p>'+(sold?'<b>CRM atualizado pela IA.</b> '+c.follow:'O DakzaGO agendou o próximo retorno. Você tem '+pending+' propostas em aberto.')+'</p>')
  q('.dk-simulator span').textContent='Dados simulados · '+c.origin
  run.innerHTML=(sold?'Reiniciar simulação':'Simular venda de '+amount)+icon(sold?'reset':'link')
 }
 channels.forEach((b,i)=>b.onclick=()=>{
  channel=i;sold=false;display();connect()
  if(!reduce.matches)for(const el of [q('#dk-contact'),...dashboards])el.animate([{opacity:.52,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260})
 })
 const map=q('.dk-map'),lines=q('.dk-links'),compact=matchMedia('(max-width:850px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
 function connect(){
  const r=map.getBoundingClientRect()
  if(!r.width)return
  const rect=e=>{const b=e.getBoundingClientRect(),x=b.left-r.left,y=b.top-r.top;return {x,y,width:b.width,end:x+b.width,bottom:y+b.height,cx:x+b.width/2,cy:y+b.height/2}}
  const os=rect(q('.dk-engine')),go=rect(q('.dk-signal')),cards=all('.dk-alert').map(rect),brief=rect(q('.dk-brief'))
  lines.setAttribute('viewBox','0 0 '+r.width+' '+r.height)
  let str=''
  function link(d,delay,head='v',end=true,fraca=false){
   str+='<path d="'+d+'" class="dk-line'+(fraca?' dk-fraca':'')+'" />'
   if(fraca)return
   if(!reduce.matches)str+='<path d="'+d+'" pathLength="100" class="dk-wave" style="animation-delay:'+delay+'s"/>'
   if(end){
    const [x,y]=d.trim().split(/[ ,]/).slice(-2).map(Number)
    str+='<path d="M-5 -5 L0 0 L-5 5" transform="translate('+x+' '+y+') rotate('+(head==='v'?90:0)+')" class="dk-head"/>'
   }
  }
  // Todas as origens chegam ao OS. O GO envia os alertas às três funções.
  if(!compact.matches){
   const entries=channels.map(rect),y=entries[0].bottom+22
   const destination=os.cx
   for(const n of entries.toSorted((a,b)=>(entries.indexOf(a)===channel)-(entries.indexOf(b)===channel))){
    const delta=destination-n.cx, dir=Math.sign(delta),bend=Math.min(10,Math.abs(delta)/2)
    link('M '+n.cx+' '+n.bottom+' V '+(y-bend)+' Q '+n.cx+' '+y+' '+(n.cx+bend*dir)+' '+y+' H '+(destination-dir*bend)+' Q '+destination+' '+y+' '+destination+' '+(y+bend)+' L '+destination+' '+(os.y-6),0,'v',true,n!==entries[channel])
   }
   link('M '+os.end+' '+os.cy+' L '+(go.x-6)+' '+go.cy,1.1,'h')
   const yy=go.bottom+20
   link('M '+go.cx+' '+go.bottom+' V '+(yy-10)+' Q '+go.cx+' '+yy+' '+(go.cx-10)+' '+yy+' H '+(brief.cx+10)+' Q '+brief.cx+' '+yy+' '+brief.cx+' '+(yy+10)+' L '+brief.cx+' '+(brief.y-9),1.6)
   for(const c of cards){
    const x=brief.cx,t=brief.bottom+19
    if(Math.abs(c.cx-x)<1){link('M '+x+' '+brief.bottom+' L '+x+' '+(c.y-6),2.7); continue}
    const d=Math.sign(c.cx-x)
    link('M '+x+' '+brief.bottom+' V '+(t-10)+' Q '+x+' '+t+' '+(x+10*d)+' '+t+' H '+(c.cx-10*d)+' Q '+c.cx+' '+t+' '+c.cx+' '+(t+10)+' L '+c.cx+' '+(c.y-6),2.7)
   }
  }else{
   const strip=rect(q('.dk-sources'))
   link('M '+os.cx+' '+strip.bottom+' L '+os.cx+' '+(os.y-6),0)
   link('M '+os.cx+' '+os.bottom+' L '+os.cx+' '+(go.y-6),.85)
   link('M '+go.cx+' '+go.bottom+' L '+go.cx+' '+(brief.y-7),1.5)
   const bend=brief.bottom+15,left=6
   link('M '+brief.cx+' '+brief.bottom+' Q '+brief.cx+' '+bend+' '+(brief.cx-14)+' '+bend+' H '+(left+12)+' Q '+left+' '+bend+' '+left+' '+(bend+12)+' L '+left+' '+cards[2].cy,2,'h',false)
   cards.forEach((c,i)=>link('M '+left+' '+c.cy+' L '+(c.x-5)+' '+c.cy,2.35+i*.35,'h'))
  }
  lines.innerHTML=str
 }
 run.onclick=()=>{sold=!sold;display();if(!reduce.matches)all('.dk-off').forEach(n=>n.animate([{transform:'translateY(4px)',opacity:.6},{transform:'none',opacity:1}],{duration:320}))}
 display()
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{for(const entry of entries)map.classList.toggle('dk-visible',entry.isIntersecting)})
  io.observe(map)
 }else map.classList.add('dk-visible')
 const observer=new ResizeObserver(connect)
 ;[map,q('.dk-sources'),q('.dk-engine'),q('.dk-signal'),q('.dk-input'),q('.dk-brief'),...all('.dk-alert')].forEach(n=>observer.observe(n))
 reduce.addEventListener('change',connect)
 connect()
})()

;(()=>{
 const root=document.querySelector('#dakza-os'), popup=root.querySelector('#dk-help')
 const close=popup.querySelector('.dk-close'), triggers=Array.from(root.querySelectorAll('button[data-info]'))
 const notes=[
  ['Tráfego pago','Da criação do anúncio à venda',
   'A Dakza automatiza a produção dos criativos e a gestão do tráfego pago. Cuidamos das peças, da publicação e dos ajustes nas campanhas. Sua equipe se concentra em vender.',
   'O Dakza OS liga cada anúncio aos contatos e às vendas que ele gerou.'],
  ['Tráfego orgânico e loja','Da busca à visita à loja',
   'O Dakza OS registra quem chegou pelas buscas na internet ou entrou na loja física. Acompanhamos cada contato da primeira conversa até o pedido.',
   'Você identifica quais canais trazem clientes que compram.'],
  ['Sua base de contatos','Novas vendas na sua própria base',
   'Integramos o ERP, a planilha ou o controle que sua equipe criou. A IA usa o histórico de compras para classificar os contatos e identificar quem pode voltar a comprar.',
   'Criamos campanhas de reativação e distribuímos as oportunidades entre os vendedores.'],
  ['Programa de indicações','Seu cliente pode trazer o próximo',
   'Combinamos com sua equipe quando pedir indicações. O DakzaGO faz o convite e o Dakza OS liga cada novo contato a quem o indicou, até o fechamento da venda.',
   'Você acompanha quantas indicações viraram propostas e quais geraram receita.'],
  ['Prospecção fria com IA','Quais empresas têm perfil para comprar?',
   'Definimos com você o perfil do cliente ideal. A IA pesquisa empresas em bases de dados, filtra por setor, localização e porte e ajuda a personalizar a primeira abordagem.',
   'O DakzaGO identifica sinais de interesse nas respostas e encaminha a oportunidade ao vendedor certo.'],
  ['CRM','O CRM se atualiza sozinho',
   'A IA do DakzaGO classifica os leads, aplica etiquetas e move cada oportunidade para a etapa certa da venda. O vendedor atende o cliente sem precisar abrir ou preencher o CRM.',
   'Se o cliente pede para parcelar, a IA identifica a intenção de compra e move a proposta para negociação.'],
  ['Gestão de atendimento','Uma IA treinada para cada função',
   'Treinamos a IA com os produtos, as regras e a linguagem da sua empresa. Cada função recebe um treinamento próprio, da pré-venda (SDR) ao fechamento (closer), incluindo suporte técnico e atendimento administrativo.',
   'A IA de pré-venda qualifica o contato. A de suporte identifica o problema e orienta o cliente.'],
  ['Torre de atendimento','Veja onde o cliente está esperando',
   'A torre reúne as filas, os responsáveis e os tempos de resposta. Você enxerga os atendimentos que passaram do prazo e quem está com a agenda sobrecarregada.',
   'O gerente pode redistribuir a fila antes de perder uma oportunidade.'],
  ['Classificação de oportunidades','Saiba quem está pronto para comprar',
   'A IA cruza o histórico do cliente com sinais da conversa, como a quantidade desejada, a urgência ou um pedido de pagamento. O Dakza OS prioriza e distribui os contatos conforme as regras da sua equipe.',
   'Quem pede um link de pagamento ganha prioridade na fila do vendedor.'],
  ['Automação comercial','Cada retorno no momento certo',
   'Definimos com você o que dispara cada ação, o intervalo e quando parar. O Dakza OS confere os pedidos e o DakzaGO retoma propostas em aberto no tom do vendedor.',
   'Quando o cliente responde, o follow-up pausa e o vendedor recebe a conversa com o contexto.'],
  ['Notificações inteligentes','Cada pessoa recebe o que precisa',
   'Personalizamos os indicadores, os destinatários e os horários do DakzaGO. A diretoria recebe o resultado, o gerente vê onde há atrasos e o vendedor sabe com quem falar.',
   'A equipe pode responder pelo WhatsApp. A IA registra o resultado no CRM.'],
  ['DakzaGO · CRM automático','Da conversa à etapa certa no CRM',
   'O DakzaGO entende o que o vendedor combinou com o cliente, identifica a intenção de compra e classifica o lead. A IA aplica as etiquetas e atualiza a etapa no CRM do Dakza OS sem digitação.',
   '“Pode me mandar o link para pagar?” A IA marca o lead como quente, muda a etapa para pagamento e avisa o vendedor.'],
  ['DakzaGO · Follow-up automático','O cliente recebe o retorno no prazo',
   'O DakzaGO acompanha o prazo combinado e envia a mensagem em nome do vendedor, com a linguagem e o contexto daquela conversa. Você define as regras e os horários junto com a Dakza.',
   'Quando o cliente responde, o follow-up para e o vendedor recebe o resumo da conversa.'],
  ['DakzaGO · Recuperação de orçamentos','Propostas que ainda podem virar vendas',
   'A IA identifica orçamentos parados, confere no ERP se a compra já aconteceu e retoma a conversa com quem ainda não fechou. A resposta vira uma ação para o vendedor.',
   'Se a dúvida é o prazo de entrega, o vendedor recebe o valor da proposta e o prazo que precisa confirmar.'],
  ['DakzaGO · Campanhas de reativação','Da base inativa ao lead quente',
   'Segmentamos sua base e o DakzaGO envia uma campanha para os contatos selecionados. A IA atende quem responde, esclarece dúvidas e qualifica o interesse de compra.',
   'O vendedor recebe o lead quente com o histórico, a oferta e o próximo passo para fechar a venda.']
 ]
 let current=null,pinned=false,timer,delay,returning=false
 const narrow=matchMedia('(max-width:600px)')
 function position(){
  if(!current)return
  const r=(current.closest('.dk-channel')||current).getBoundingClientRect(),w=document.documentElement.clientWidth,h=window.innerHeight
  if(r.bottom<=0||r.top>=h){hide();return}
  const icon=current.querySelector('.dk-i').getBoundingClientRect(),middle=icon.left+icon.width/2
  const width=popup.offsetWidth,below=h-r.bottom-20,over=r.top-20
  const body=popup.querySelector('.dk-help-body')
  body.style.maxHeight=Math.min(460,Math.max(145,below,over))+'px'
  const height=popup.offsetHeight
  const x=narrow.matches?(w-width)/2:Math.min(w-width-10,Math.max(10,middle-width/2))
  const above=below<height && over>below
  let y=above?r.top-height-10:r.bottom+10
  if(!above && y+height>h-8)y=Math.max(8,h-height-10)
  popup.classList.toggle('dk-above',above)
  popup.style.left=x+'px';popup.style.top=y+'px'
  popup.style.setProperty('--arrow',Math.max(21,Math.min(width-21,middle-x))+'px')
 }
 function hide(restore=false){
  clearTimeout(timer);clearTimeout(delay)
  if(!current)return
  const last=current
  current=null;pinned=false;popup.hidden=true
  last.setAttribute('aria-expanded','false')
  if(restore){returning=true;last.focus({preventScroll:true});returning=false}
 }
 function show(b,idx,pin=false){
  clearTimeout(timer);clearTimeout(delay)
  if(current!==b){
   if(pinned&&!pin)return
   hide()
   current=b;popup.hidden=false
   popup.querySelector('.dk-help-body').scrollTop=0
   const [topic,title,text,tip]=notes[idx]
   popup.querySelector('.dk-help-topic').textContent=topic
   popup.querySelector('#dk-help-title').textContent=title
   popup.querySelector('#dk-help-text').textContent=text
   popup.querySelector('.dk-tip span').textContent=tip
   b.setAttribute('aria-expanded','true')
  }
  pinned=pinned||pin
  position()
 }
 function leave(){clearTimeout(delay);if(!pinned)timer=setTimeout(()=>hide(),190)}
 triggers.forEach((b,idx)=>{
  b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','dk-help')
  b.addEventListener('pointerenter',e=>{
   if(e.pointerType==='touch'||pinned)return
   clearTimeout(timer);clearTimeout(delay);delay=setTimeout(()=>show(b,idx),120)
  })
  b.addEventListener('pointerleave',leave)
  b.addEventListener('focus',()=>{if(!returning&&b.matches(':focus-visible'))show(b,idx)})
  b.addEventListener('click',e=>{
   if(b===current&&pinned){hide();return}
   show(b,idx,true)
   if(e.detail===0)close.focus({preventScroll:true})
  })
 })
 popup.addEventListener('pointerenter',()=>clearTimeout(timer))
 popup.addEventListener('pointerleave',leave)
 close.onclick=()=>hide(true)
 document.addEventListener('keydown',e=>{if(current&&e.key==='Escape'){e.preventDefault();hide(popup.contains(document.activeElement))}})
 document.addEventListener('pointerdown',e=>{if(current&&!current.contains(e.target)&&!popup.contains(e.target))hide()},true)
 document.addEventListener('focusin',e=>{if(current&&!current.contains(e.target)&&!popup.contains(e.target))hide()})
 window.addEventListener('resize',position)
 window.addEventListener('scroll',position,{passive:true})
})()

;(()=>{
 const lab=document.querySelector('#dk-lab')
 if(!lab)return
 const cards=Array.from(lab.querySelectorAll('.dk-lab-card'))
 const panels=Array.from(document.querySelectorAll('#solucoes details.fx-more'))
 if(!cards.length||cards.length!==panels.length)return
 const titles=['Com e sem a Dakza','Da venda ao pagamento','Rotina da equipe e da gestão']
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const scroll=(el,block='start')=>el.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block})
 function select(index) {
  cards.forEach((card,i)=>{
   const selected=i===index
   panels[i].open=selected
   card.setAttribute('aria-expanded',String(selected))
   card.querySelector('.dk-lab-cta span').textContent=selected?'Voltar à simulação':'Iniciar simulação'
  })
 }
 function open(index){
  select(index)
  panels[index].querySelector('.dk-lab-bar h3').focus({preventScroll:true})
  scroll(panels[index])
 }
 function close(index) {
  select(-1)
  cards[index].focus({preventScroll:true})
  scroll(lab.offsetHeight>innerHeight-100?cards[index]:lab,'center')
 }
 panels.forEach((panel,index)=>{
  const card=cards[index]
  panel.id=card.getAttribute('aria-controls')
  panel.classList.add('dk-lab-panel')
  panel.setAttribute('aria-labelledby',panel.id+'-titulo')
  const bar=document.createElement('div')
  bar.className='dk-lab-bar'
  bar.innerHTML='<h3 id="'+panel.id+'-titulo" tabindex="-1">'+titles[index]+'</h3><button type="button" aria-label="Fechar simulação"><span>Fechar</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button>'
  panel.querySelector('summary').after(bar)
  const back=document.createElement('button')
  back.type='button'
  back.className='dk-lab-back'
  back.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4m-7 7 7-7 7 7"/></svg>Voltar às simulações'
  panel.append(back)
  card.addEventListener('click',()=>open(index))
  bar.querySelector('button').addEventListener('click',()=>close(index))
  back.addEventListener('click',()=>close(index))
  panel.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!e.defaultPrevented&&!e.target.closest('select,input,textarea')){e.preventDefault();close(index)}
  })
  panel.addEventListener('toggle',()=>{if(panel.open&&card.getAttribute('aria-expanded')!=='true')select(index)})
 })
 // O diagnóstico escolhe o cenário e abre o primeiro painel no script de comparação.
 document.addEventListener('click',e=>{
  if(e.target.closest('.see-os')){
   select(0)
   panels[0].querySelector('.dk-lab-bar h3').focus({preventScroll:true})
  }
 })
 select(panels.findIndex(panel=>panel.open))
 lab.hidden=false
})()
;(()=>{
 const root=document.getElementById('df-end')
 const find=s=>root.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const ribbon=find('[data-ribbon]'), flow=find('.df-roll')
 function moveStrip(hold){
  ribbon.dataset.paused=String(hold)
  ribbon.setAttribute('aria-label',(hold?'Reproduzir':'Pausar')+' faixa de benefícios')
  flow.style.animationPlayState=hold?'paused':'running'
 }
 moveStrip(reduced.matches)
 ribbon.onclick=()=>moveStrip(ribbon.dataset.paused!=='true')
 reduced.addEventListener('change',e=>moveStrip(e.matches))

 // Resultados. Nenhum cliente é identificado: sem nome, logo, faturamento ou volume, só proporções (a cada 100).
 // `antes` e `depois` mostram a progressão. No caso real, `antes` só entra com o dado que o cliente passar.
 const cases=[
  {tab:'Construção',sector:'Materiais de construção',icon:'M4 21V9l8-6 8 6v12M9 21v-7h6v7',simulated:false,
   head:'79 em cada 100',period:'contatos viraram vendas em 3 meses',story:'De cada 100 orçamentos feitos, cerca de 93 terminaram em venda.',
   antes:'',depois:[['Contatos interessados',100],['Receberam orçamento',86],['Compraram',79]],goal:'acompanhar a conversão de contatos em vendas'},
  {tab:'Pneus',sector:'Pneus e serviços',icon:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21',simulated:true,
   head:'23 em cada 100',period:'orçamentos parados viraram vendas em 60 dias',story:'A assessoria define com a equipe quando retomar cada proposta. O Dakza OS confere os pedidos no ERP e o DakzaGO faz o retorno em nome do vendedor.',
   antes:'Orçamentos enviados e sem retorno da equipe.',depois:[['Orçamentos parados',100],['Negociações retomadas',59],['Vendas recuperadas',23]],goal:'recuperar orçamentos parados com follow-up automático'},
  {tab:'Estética',sector:'Clínica de estética',icon:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2ZM19 3v4M17 5h4',simulated:true,
   head:'30 em cada 100',period:'clientes da base agendaram avaliação em 45 dias',story:'A Dakza segmenta a base, a IA atende quem responde à campanha e o DakzaGO lembra cada cliente da avaliação agendada.',
   antes:'Base de clientes parada, sem nenhum contato.',depois:[['Clientes contatados',100],['Avaliações agendadas',30],['Pacotes vendidos',11]],goal:'reativar contatos e transformar avaliações em vendas'},
  {tab:'Funerário',sector:'Setor funerário',icon:'M12 21v-9M12 12c-5 0-7-3-7-8 5 0 7 3 7 8ZM12 15c0-4 2-7 7-7 0 5-2 7-7 7Z',simulated:true,
   head:'18 em cada 100',period:'contatos dos anúncios fecharam contrato em 90 dias',story:'O Dakza OS liga os anúncios aos contratos. Com os alertas do DakzaGO, a equipe prioriza as famílias que já pediram condições de pagamento.',
   antes:'Anúncios no ar, sem saber quais geravam contratos.',depois:[['Contatos dos anúncios',100],['Visitas agendadas',40],['Contratos confirmados',18]],goal:'identificar quais campanhas geram vendas e priorizar os contatos certos'}
 ]
 const area=find('#resultado'), stage=find('.df-stage'), positions=find('.df-positions'), pause=find('[data-toggle]')
 const duration=8000
 const pad=n=>String(n).padStart(2,'0')
 const slides=cases.map((c,i)=>{
  const page=document.createElement('article')
  page.setAttribute('aria-label',(i+1)+' de '+cases.length+' · '+c.sector)
  page.setAttribute('aria-roledescription','caso')
  const bars=c.depois.map(([label,n])=>'<div><div class="df-bar-label"><span>'+label+'</span><b>'+n+'</b></div><div class="df-track"><i style="width:'+n+'%"></i></div></div>').join('')
  page.innerHTML='<div class="df-facts"><div class="df-id"><div class="df-company"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+c.icon+'"/></svg></div>'+
   '<div><h3>'+c.sector+'</h3><small>'+(c.simulated?'Exemplo ilustrativo':'Nome preservado')+'</small></div></div>'+
   '<strong class="df-money">'+c.head+'</strong><div class="df-period">'+c.period+'</div><p>'+c.story+'</p></div>'+
   '<div class="df-chart">'+(c.antes?'<div class="df-antes"><b>Antes</b><span>'+c.antes+'</span></div>':'')+
   '<div class="df-depois"><b>Com a Dakza</b><span>a cada 100</span></div><div class="df-bars">'+bars+'</div></div>'
  stage.append(page)
  const tab=document.createElement('button')
  tab.type='button'
  tab.setAttribute('aria-label',c.tab+(c.simulated?' · exemplo ilustrativo':''))
  tab.innerHTML='<span>'+c.tab+'</span><i></i>'
  positions.append(tab)
  tab.addEventListener('click',()=>jump(i,true))
  return {tab,page}
 })
 let index=0,playing=true,inView=false,started=null,remaining=duration,clock
 function stopClock(){
  clearTimeout(clock)
  if(started!==null)remaining=Math.max(0,remaining-(performance.now()-started))
  started=null
  positions.classList.remove('df-playing')
 }
 function play(){
  if(started!==null||document.hidden||!inView||!playing)return
  started=performance.now()
  positions.classList.add('df-playing')
  clock=setTimeout(()=>jump(index+1),remaining)
 }
 function jump(n,manual=false){
  if(manual&&n===index)return
  stopClock()
  remaining=duration
  index=(n+slides.length)%slides.length
  stage.setAttribute('aria-live',manual?'polite':'off')
  slides.forEach(({tab,page},j)=>{
   const selected=index===j
   page.setAttribute('aria-hidden',String(!selected))
   tab.setAttribute('aria-pressed',String(selected))
  })
  find('.df-count').textContent=pad(index+1)+' / '+pad(cases.length)
  area.dataset.client=cases[index].tab
  play()
 }
 function pauseAuto(hold){
  playing=!hold
  pause.setAttribute('aria-label',hold?'Reproduzir resultados':'Pausar resultados')
  pause.dataset.paused=String(hold)
  if(hold)stopClock();else play()
 }
 find('[data-next]').onclick=()=>jump(index+1,true)
 find('[data-prev]').onclick=()=>jump(index-1,true)
 pause.onclick=()=>pauseAuto(playing)
 area.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   jump(index+(e.key==='ArrowRight'?1:-1),true)
   if(positions.contains(e.target))slides[index].tab.focus({preventScroll:true})
  }
 })
 let swipe=null
 stage.addEventListener('touchstart',e=>{swipe=e.touches[0]},{passive:true})
 stage.addEventListener('touchend',e=>{
  if(!swipe)return
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)jump(index+(dx<0?1:-1),true)
  swipe=null
 },{passive:true})
 positions.style.setProperty('--df-time',duration+'ms')
 jump(0)
 new IntersectionObserver(entries=>{
  const entry=entries.at(-1)
  inView=entry.isIntersecting&&entry.intersectionRatio>=.25
  if(inView)play();else stopClock()
 },{threshold:[0,.25]}).observe(area)
 document.addEventListener('visibilitychange',()=>document.hidden?stopClock():play())

 // Somente escolhas explícitas feitas nesta página entram no texto.
 const state={answers:[],interests:new Map(),sector:'',question:'',goal:null,company:''}
 const note=find('#mensagem-dakza'),send=find('#enviar-dakza'),reset=find('#refazer-dakza'),hint=find('#df-why'),rebuild=find('.df-rebuild')
 const quiz=document.getElementById('tripe')
 const actions=['retomar orçamentos','acompanhar as negociações da equipe','evitar mensagens sem resposta','mostrar o valor da minha oferta','atrair clientes além das indicações','medir o retorno dos anúncios','reativar clientes inativos','organizar o pós-venda','reunir o histórico de atendimento','consolidar os dados das vendas']
 const list=items=>items.length<2?items.join(''):items.slice(0,-1).join(', ')+' e '+items.at(-1)
 let changed=false
 function suggest(){
  const a=state.answers,parts=[]
  const points=actions.slice(0,9).filter((_,i)=>a[i]===0)
  if(state.company)parts.push('Minha empresa é: '+state.company+'.')
  if(state.sector&&state.sector!=='Seu negócio')parts.push('Meu segmento é '+state.sector.toLocaleLowerCase('pt-BR')+'.')
  if(state.question)parts.push('Me identifiquei com a pergunta “'+state.question+'”')
  if(a.length===10){
   if(points.length)parts.push('Meu diagnóstico apontou '+points.length+(points.length===1?' ponto de atenção.':' pontos de atenção.')+' Preciso '+list(points)+'.')
   if(a[9]===0)parts.push((points.length?'Também preciso ':'Fiz o diagnóstico e preciso ')+actions[9]+' em um único painel.')
   if(!points.length&&a[9]!==0)parts.push('Concluí o diagnóstico sem alertas e quero saber onde ainda posso melhorar as vendas.')
  }
  else if(a.length)parts.push('Respondi '+a.length+' de 10 perguntas do diagnóstico.'+(points.length?' Já identifiquei que preciso '+list(points)+'.':''))
  const context=parts.join(' ')
  const interests=[]
  if(state.interests.size)interests.push('Tenho interesse em '+list([...new Set(state.interests.values())])+'.')
  if(state.goal){
   const c=state.goal
   interests.push('Vi '+(c.simulated?'o exemplo':'o caso')+' '+(c.tab==='Funerário'?'do ':'de ')+c.sector.toLowerCase()+' e quero '+c.goal+'.')
  }
  if(!context&&!interests.length)return 'Olá, equipe Dakza! Quero entender como a assessoria de vocês pode ajudar minha empresa a aproveitar melhor as oportunidades e vender mais. Quando podemos conversar?'
  return 'Olá, equipe Dakza! '+[context,interests.join(' '),'Podemos conversar sobre como aplicar isso na minha empresa?'].filter(Boolean).join('\n\n')
 }
 function sizeNote(){
  note.style.height='auto'
  note.style.height=note.scrollHeight+2+'px'
 }
 function sync(){
  const text=note.value, valid=!!text.trim()
  if(valid){
   send.href='https://wa.me/5554996357707?text='+encodeURIComponent(text)
   send.removeAttribute('aria-disabled')
  }else{
   send.removeAttribute('href')
   send.setAttribute('aria-disabled','true')
  }
  const choices=state.goal||state.interests.size||state.question||(state.sector&&state.sector!=='Seu negócio')
  hint.textContent=!valid?'Escreva uma mensagem antes de enviar.':changed?'Você editou a mensagem. Só este texto será compartilhado.':
   state.answers.length?'Texto baseado nas suas respostas'+(choices?' e escolhas no site.':'.'):choices?'Texto baseado nas suas escolhas no site.':'Você pode editar a mensagem antes de enviar.'
  rebuild.hidden=!changed
  sizeNote()
 }
 function refresh(force=false){
  if(force)changed=false
  if(!changed)note.value=suggest()
  const n=state.answers.length
  reset.querySelector('span').textContent=n===10?'Refazer o diagnóstico':n?'Continuar o diagnóstico':'Fazer o diagnóstico'
  sync()
 }
 function remember(key,subject){
  if(!subject)return
  state.interests.set(key,subject)
  refresh()
 }
 quiz.addEventListener('dakza:answers',e=>{
  state.answers=e.detail.respostas
  state.company=e.detail.empresa
  refresh()
 })
 reset.addEventListener('click',()=>{
  if(state.answers.length===10)quiz.dispatchEvent(new Event('dakza:restart'))
 })
 note.addEventListener('input',()=>{changed=note.value!==suggest();sync()})
 find('.df-edit').onclick=()=>{note.focus();note.setSelectionRange(note.value.length,note.value.length)}
 rebuild.onclick=()=>{refresh(true);note.focus()}
 find('[data-want]').onclick=()=>{
  state.goal=cases[index]
  refresh()
 }
 // O site avisa qual segmento o visitante escolheu no banner.
 document.addEventListener('dakza:segmento',e=>{
  if(state.sector!==e.detail)state.question=''
  state.sector=e.detail
  refresh()
 })
 document.addEventListener('click',e=>{
  const t=e.target
  const source=t.closest('.dk-channel')
  const lab=t.closest('.dk-lab-card')
  const feature=t.closest('.dk-features button,.dk-smart')
  const floating=t.closest('.cards .card')
  if(floating){
   state.question=floating.querySelector('.float>span').firstChild.textContent.trim()
   refresh()
  }else if(source){
   remember('channel',['tráfego pago','tráfego orgânico e loja física','reativação da base de contatos','programa de indicações','prospecção fria com IA'][[...document.querySelectorAll('.dk-channel')].indexOf(source)])
  }else if(feature){
   remember('feature',['CRM','gestão de atendimento','torre de atendimento','classificação de oportunidades','automação comercial','notificações inteligentes','atualização automática do CRM','follow-up automático','recuperação de orçamentos','campanhas de reativação'][[...document.querySelectorAll('.dk-features button,.dk-smart')].indexOf(feature)])
  }else if(lab){
   const option=lab.getAttribute('aria-controls')
   if(option==='dk-sim-erp')remember('erp','integração com o ERP')
   if(option==='dk-sim-avisos')remember('alerts','notificações e automações personalizadas')
   if(option==='dk-sim-cenarios')remember('demo','comparar a operação com e sem o Dakza OS')
  }else if(t.closest('.fx-pick button')){
   remember('demo',['reduzir a demora no atendimento','recuperar orçamentos parados','usar dados para tomar decisões'][Number(t.closest('.fx-pick button').dataset.g)])
  }else if(t.closest('.mg-tabs button,.mg-link.agenda')){
   const what=t.closest('button').innerText
   remember('alerts',/agenda/i.test(what)?'agenda da equipe':/tráfego/i.test(what)?'relatórios de tráfego pago':/fechamento/i.test(what)?'relatórios de fechamento do dia':'prioridades da equipe pela manhã')
  }else if(t.closest('.dk-run')){
   remember('flow','acompanhar as vendas pelo DakzaGO')
  }
 })
 document.addEventListener('change',e=>{
  if(e.target.matches('#os-source'))remember('tools',['integração com o CRM','integração com planilhas','gestão das conversas e ligações'][e.target.selectedIndex])
 })
 document.querySelector('#rodape .ck').onclick=()=>{site.setState({aviso:true});site.foca('.aviso button')}
 window.addEventListener('resize',sizeNote)
 document.fonts.ready.then(sizeNote)
 refresh()
})()
