// Diagnóstico: 10 perguntas, cada uma com um cliente na porta da loja 3D; resultado, mensagem do WhatsApp e PDF.
// `site` é a página, criada em site.js.
;(()=>{
const LOJAS=['CLÍNICA','PNEUS','FARMÁCIA','FUNERÁRIA','ODONTOLOGIA','PET SHOP'],PLACAS=['#0756c9','#143c85','#007c72','#203560','#0b54ca','#13366d']
const SEGMENTO=[2,1,3,0,4,5] // loja de cada segmento do banner (NICHOS, em site.js)
function rua(canvas){
const T=THREE
const probe=document.createElement("canvas").getContext("webgl2");const info=probe?.getExtension("WEBGL_debug_renderer_info");const cpu=info&&/swiftshader|llvmpipe/i.test(probe.getParameter(info.UNMASKED_RENDERER_WEBGL));probe?.getExtension("WEBGL_lose_context")?.loseContext();const R=new T.WebGLRenderer({canvas,antialias:!cpu,alpha:true,powerPreference:"low-power"})
R.shadowMap.enabled=true;R.shadowMap.type=cpu?T.BasicShadowMap:T.PCFSoftShadowMap
const soft=cpu
const scene=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,.1,80)
const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group;parent.add(g);g.position.set(x,y,z);return g}
const office=group(scene)
const mat=(color,shine=.36)=>soft?new T.MeshLambertMaterial({color}):new T.MeshStandardMaterial({color,roughness:shine,metalness:.09})
const white=mat(0xf4f9ff),edge=mat(0xb6c9ef),dark=mat(0x092e78),blue=mat(0x1155fc),steel=mat(0x89abd6),ice=mat(0xc8e8ff),amber=mat(0xff8740),glass=mat(0x1955ab),green=mat(0x158a84)
const mesh=(p,g,m,x,y,z)=>{let a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p.add(a);return a}
const box=(p,w,h,d,m,x,y,z)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
function disc(p,r,h,m,x,y,z,b=.018){
let path=new T.Path();b=Math.min(b,h/2.01)
path.moveTo(.001,-h/2);path.lineTo(r-b,-h/2);path.quadraticCurveTo(r,-h/2,r,-h/2+b);path.lineTo(r,h/2-b);path.quadraticCurveTo(r,h/2,r-b,h/2);path.lineTo(.001,h/2)
return mesh(p,new T.LatheGeometry(path.getPoints(3),44),m,x,y,z)}
function glow(p,x,y,z,w,d,opacity){
const a=document.createElement('canvas');a.width=a.height=128;let c=a.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#01205a');g.addColorStop(1,'#01205a00');c.fillStyle=g;c.fillRect(0,0,128,128)
let s=mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(a),transparent:true,opacity,depthWrite:false}),x,y,z);s.rotation.x=-Math.PI/2;s.castShadow=false}
const windows=[glass,mat(0x357ed1),mat(0x235cba),mat(0x699deb),mat(0x0a337e)]
function block(x,z,w,d,h,floors){
const a=group(skyline,x,0,z)
box(a,w,h,d,glass,0,h/2,0)
for(let f=0;f<floors;f++){
let step=h/floors
for(let j=0;j<5;j++){
box(a,w/5-.019,step-.047,.016,windows[(j*3+f+Math.floor(f/2))%5],(j-2)*w/5,(f+.5)*step,d/2)
box(a,w/5-.019,step-.047,.016,windows[(j+f)%5],(j-2)*w/5,(f+.5)*step,-d/2)
for(const side of [-1,1])box(a,.016,step-.047,d/5-.018,windows[(j+f)%3],side*(w/2+.043),(f+.5)*step,(j-2)*d/5)}
box(a,w+.07,.04,d+.07,white,0,step*(f+1),0)}
for(let t of [-1,1])box(a,.072,h+.08,d+.1,white,t*w/2,h/2,0)
box(a,w+.12,.085,d+.12,white,0,h+.05,0)
box(a,w*.79,.04,d*.75,steel,0,h+.1,0)
glow(skyline,x,.019,z,w*2.3,d*2.3,.42)}
const pi=Math.PI,tau=2*pi
const basic=c=>new T.MeshBasicMaterial({color:c})
const ink=mat(0x142746),leather=mat(0x362835),rubber=mat(0x152039),gold=mat(0xffb42b),scrub=mat(0x00ad9c),cream=mat(0xffedcb)
const sphere=new T.SphereGeometry(1,12,10)
function bead(p,x,y,z,w,h,d,m){const node=mesh(p,sphere,m,x,y,z);node.scale.set(w,h,d);return node}
function tile(p,x,y,z,w,h,label,bg){
const a=document.createElement('canvas');a.width=1024;a.height=176
const c=a.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,1024,176)
c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.font='bold 130px Arial, sans-serif';c.fillText(label,512,97,970)
const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
let m=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}),x,y,z);m.castShadow=false;return m}
function tire(g,x,y,z,r){
const w=group(g,x,y,z)
mesh(w,new T.TorusGeometry(.73*r,.27*r,10,24),rubber,0,0,0)
mesh(w,new T.TorusGeometry(.51*r,.05*r,6,24),steel,0,0,.17*r)
box(w,.09*r,.23*r,.028,amber,0,.77*r,.265*r)
return w}
function flowers(g,x,y,z,scale){
const pot=group(g,x,y,z);pot.scale.setScalar(scale)
mesh(pot,new T.CylinderGeometry(.12,.075,.19,12),white,0,.095,0)
for(let j=0;j<7;j++){
let a=j*2.4,h=.3+.09*Math.sin(j*4)
bead(pot,.09*Math.cos(a),h-.06,.08*Math.sin(a),.055,.1,.046,green)
bead(pot,.11*Math.cos(a),h+.025,.09*Math.sin(a),.057,.06,.055,j%3?cream:gold)}
return pot}
function cross(g,x,y,z,size,m){box(g,size,.32*size,.04,m,x,y,z);box(g,.32*size,size,.041,m,x,y,z)}
function person(parent,shirt,skin,hair,accessory){
const root=group(parent),body=group(root),feet=[],hands=[]
glow(root,0,.008,0,.4,.32,.54)
const face=mat(skin),pants=mat(0x18356a)
bead(body,0,.315,0,.115,.151,.079,shirt)
mesh(body,new T.CylinderGeometry(.098,.099,.123,12),shirt,0,.292,0).scale.z=.77
bead(body,0,.516,0,.085,.097,.082,face)
bead(body,0,.565,-.018,.093,.071,.088,hair)
bead(body,0,.52,-.054,.089,.078,.055,hair)
if(accessory==='bag'||accessory==='flowers')bead(body,0,.515,-.116,.054,.084,.054,hair)
for(const s of [-1,1]){
bead(body,s*.033,.509,.077,.009,.012,.008,ink)
const leg=group(body,s*.05,.226,0);feet.push(leg)
mesh(leg,new T.CylinderGeometry(.042,.033,.188,9),pants,0,-.089,0)
bead(leg,0,-.185,.018,.045,.034,.068,ink)
const arm=group(body,s*.109,.392,0);hands.push(arm)
bead(arm,0,-.082,0,.039,.111,.041,shirt)
bead(arm,0,-.187,0,.035,.042,.036,face)}
if(accessory==='bag'){
box(hands[1],.075,.126,.129,white,.033,-.235,0)
}else if(accessory==='flowers'){flowers(hands[1],.025,-.26,.06,.53)}
else if(accessory==='file')box(hands[1],.045,.169,.11,blue,.012,-.207,0)
else if(accessory==='cap')box(body,.17,.028,.16,blue,0,.572,.04)
function pose(phase,walk,wave=0){
body.position.y=.012+walk*(.011-.011*Math.cos(phase*2))
feet.forEach((f,i)=>{let swing=Math.sin(phase+i*pi)*walk
f.rotation.x=swing*.53;hands[i].rotation.x=-swing*.48-(i===0?wave*1.32:0)
hands[i].rotation.z=(i?1:-1)*(.12+(i===0?wave*.78:0))})
body.rotation.y=Math.sin(phase)*walk*.08}
return {root,pose}}
box(office,2.23,.91,2.23,glass,0,.54,0)
box(office,2.45,.12,2.45,white,0,1.007,0)
box(office,2.26,.044,2.26,edge,0,1.086,0)
const skyline=group(office,0,1.09,0)
block(-.43,-.21,1.04,1.05,1.35,4)
block(.52,.09,.84,1.16,.85,3)
const shopNames=LOJAS
const signColors=PLACAS
const shops=shopNames.map((name,i)=>{
const axis=group(office)
const wall=group(axis,0,.024,1.12)
box(wall,2.2,.66,.028,dark,0,.335,0)
box(wall,.62,.653,.04,basic(0xffe6b2),0,.334,.04)
const doors=[-1,1].map(s=>{
box(wall,.72,.63,.043,glass,.743*s,.34,.03)
for(let q of [.36,1.08])box(wall,.06,.75,.095,white,q*s,.375,.053)
const door=group(wall,0,.33,.083)
box(door,.316,.62,.035,ice,0,0,0)
box(door,.29,.535,.036,glass,0,.009,.009)
box(door,.016,.146,.034,white,-s*.12,-.017,.036)
return door})
box(wall,2.34,.349,.17,white,0,.816,.039)
tile(wall,0,.816,.128,2.25,.305,name,signColors[i])
box(wall,2.36,.042,.21,white,0,.636,.035)
box(wall,.74,.025,.63,edge,0,.006,.43)
if(i===0){
cross(wall,-.726,.367,.097,.379,basic(0xf2fbff))
box(wall,.609,.226,.13,white,.764,.116,.144)
box(wall,.216,.125,.035,dark,.86,.306,.114)
}else if(i===1){
tire(wall,-.738,.308,.12,.26)
for(let k=0;k<3;k++)mesh(wall,new T.CylinderGeometry(.2,.2,.115,22),rubber,.756,.073+k*.132,.247)
}else if(i===2){
cross(wall,-.73,.35,.117,.394,basic(0x54ffcb))
for(let n=0;n<2;n++){box(wall,.63,.029,.1,white,.72,.09+.226*n,.116)
for(let j=0;j<5;j++)box(wall,.09,.11+.025*(j%3),.083,[cream,white,scrub,gold][(n+j)%4],.48+.12*j,.169+n*.226,.136)}
}else if(i===4){
const d=group(wall,-.735,.375,.115)
for(const s of [-1,1]){bead(d,s*.062,.055,0,.092,.093,.05,white);bead(d,s*.07,-.1,0,.045,.115,.04,white)}
bead(d,0,-.005,.004,.125,.1,.05,white)
const c=group(wall,.77,0,.24)
box(c,.2,.03,.17,steel,0,.02,0);box(c,.06,.13,.06,steel,0,.09,0);box(c,.34,.055,.17,scrub,0,.18,0)
const e=box(c,.055,.3,.17,scrub,.2,.29,0);e.rotation.z=-.42;box(c,.05,.09,.12,white,.275,.45,0).rotation.z=-.42
box(c,.02,.5,.02,steel,-.2,.27,-.05);box(c,.2,.02,.02,steel,-.11,.52,-.05);bead(c,-.02,.5,-.03,.06,.03,.06,gold)
}else if(i===5){
const d=group(wall,-.735,.33,.115)
bead(d,0,-.02,0,.105,.082,.04,white)
for(const [x,y] of [[-.125,.05],[-.05,.125],[.05,.125],[.125,.05]])bead(d,x,y,0,.041,.055,.035,white)
box(wall,.2,.33,.12,amber,.6,.175,.17);box(wall,.12,.11,.125,white,.6,.2,.172);box(wall,.2,.25,.12,scrub,.84,.135,.17);box(wall,.12,.09,.125,white,.84,.15,.172)
mesh(wall,new T.CylinderGeometry(.075,.095,.05,14),blue,.74,.035,.36);mesh(wall,new T.CylinderGeometry(.06,.06,.02,14),leather,.74,.056,.36)
}else{
flowers(wall,-.782,0,.22,1.28);flowers(wall,.861,0,.205,1.04)
mesh(wall,new T.TorusGeometry(.183,.046,8,20),green,-.759,.406,.13)
for(let j=0;j<12;j++)bead(wall,-.759+.185*Math.sin(j*pi/6),.406+.185*Math.cos(j*pi/6),.171,.036,.036,.033,cream)}
const staff=person(wall,[white,blue,scrub,dark,scrub,blue][i],[0xb57048,0xf5be94,0x92492b,0xe09467,0xe5a27c,0xf5be94][i],leather,i===1?'cap':'')
staff.root.position.set(.558,.018,.402);staff.root.rotation.y=-.95
doors.forEach((d,n)=>d.position.x=(n?1:-1)*.42)
// a lateral que aparece para a câmera leva o mesmo letreiro
const lado=group(axis);lado.rotation.y=-pi/2
const parede=group(lado,0,.024,1.12)
box(parede,2.34,.349,.17,white,0,.816,.039);tile(parede,0,.816,.128,2.25,.305,name,signColors[i])
for(let q=-2;q<3;q++)box(parede,.06,.75,.095,white,q*.55,.375,.053)
return {axis,staff}})
for(let s of [-1,1])for(let d of [-1,1]){
let x=1.3*s,z=1.29*d
glow(office,x,.029,z,.65,.65,.42)
disc(office,.035,.39,dark,x,.205,z)
bead(office,x,.567,z,.174,.274,.174,green)}
const flat=(m,x,z,w,d,y,h)=>{box(scene,w,h,d,m,x,y,z).castShadow=false}
flat(mat(0xe9f1ff,.9),0,2,60,1.75,-.02,.08);flat(white,0,2.92,60,.1,-.01,.1)
flat(mat(0x0b2f80,.95),0,4.02,60,2.1,-.05,.04)
flat(white,0,5.12,60,.1,-.01,.1);flat(mat(0xdbe7fb,.95),0,8.2,60,6.1,-.02,.08)
for(let x=-21;x<21;x+=1.05)if(Math.abs(x)>1)flat(white,x,4.02,.5,.06,-.027,.008)
for(let j=0;j<6;j++)flat(white,0,3.17+j*.34,1.25,.17,-.027,.008)
const chao=new T.Mesh(new T.PlaneGeometry(60,40),new T.ShadowMaterial({opacity:.13,color:0x0b2f80}));chao.rotation.x=-pi/2;chao.position.y=-.03;chao.receiveShadow=true;scene.add(chao)
for(const x of [-12.5,-10.4,-8.3,3.2,5.2]){disc(scene,.05,.6,dark,x,.32,2.72);bead(scene,x,.78,2.72,.2,.33,.2,green)}
// os nove clientes e, por último, quem cuida da loja
const gente=[[0x0066ff,0xf5be94,0x3a2415,'file'],[0xffb42b,0x92492b,0x17110f,''],[0x7560dc,0xe5a27c,0x5a3218,'bag'],[0xff8740,0xc98253,0x1d1512,''],[0x00ad9c,0xffc497,0x8a5a2c,'bag'],[0xf4f9ff,0x7a4128,0x120d0c,'cap'],[0xe96e40,0xf0b78e,0x9a9aa6,''],[0x357ed1,0xb57048,0x2a1a12,'flowers'],[0x607fad,0xe09467,0x40302a,'file'],[0x05308c,0xe5a27c,0x2a1a12,'']].map(([c,p,h,ac],i)=>{
const q=person(scene,mat(c,.7),p,mat(h,.7),ac);q.root.scale.setScalar(1.42)
q.anel=new T.Mesh(new T.RingGeometry(.2,.27,36),new T.MeshBasicMaterial({color:0x0066ff}));q.anel.rotation.x=-pi/2;scene.add(q.anel)
return Object.assign(q,{x:0,z:1.7,giro:0,rota:[],alvo:null,fase:i*2,novo:true})})
scene.add(new T.HemisphereLight(0xffffff,0xcfe0ff,1.75))
const light=new T.DirectionalLight(0xfff6ee,2.2),lado=soft||canvas.clientWidth<1100?1024:2048;light.position.set(-6,9,7);light.castShadow=true;light.shadow.mapSize.set(lado,lado);light.shadow.normalBias=.02;Object.assign(light.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(light)
R.shadowMap.autoUpdate=false
// Leva cada pessoa ao lugar novo; quem troca de calçada passa pela faixa.
function arruma(alvos,ja){
alvos.forEach((a,i)=>{const q=gente[i]
if(q.alvo&&q.alvo.x===a.x&&q.alvo.z===a.z){q.alvo=a;return}
q.alvo=a
if(q.novo||ja||reduce){q.novo=false;q.x=a.x;q.z=a.z;q.giro=a.giro;q.rota=[];return}
const desvio=(i%3-1)*.26,la=a.z>4.1
q.rota=[[a.x,a.z]]
if(la&&q.z<4.1)q.rota.unshift(...(q.z<2.9?[[desvio,2.85]]:[]),[desvio,5.35])
if(!la&&q.z>=4.1)q.rota.unshift(...(q.z>5.2?[[desvio,5.35]]:[]),[desvio,2.85])})
if(!enabled||reduce||document.hidden)desenha()}
function anda(dt,t){
gente.forEach(q=>{
let livre=dt*3.3,andou=false
while(q.rota.length&&livre>0){const [x,z]=q.rota[0],dx=x-q.x,dz=z-q.z,d=Math.hypot(dx,dz)
if(d>.02)q.quer=Math.atan2(dx,dz)
if(d<=livre){q.x=x;q.z=z;q.rota.shift();livre-=d}else{q.x+=dx/d*livre;q.z+=dz/d*livre;livre=0}
andou=true}
if(!andou)q.quer=q.alvo.giro
let v=(q.quer-q.giro)%tau;if(v>pi)v-=tau;if(v<-pi)v+=tau
q.giro+=v*Math.min(1,dt*9)
if(andou)q.fase+=dt*11
const fala=q.alvo.fala&&!andou
q.pose(andou?q.fase:t*1.6+q.fase,andou?1:.03,fala?.55+.3*Math.sin(t*5):0)})}
function desenha(){
gente.forEach(q=>{q.root.position.set(q.x,.02,q.z);q.root.rotation.y=q.giro;q.anel.position.set(q.x,.03,q.z);q.anel.visible=!!q.alvo?.anel;if(q.alvo?.anel)q.anel.material.color.set(q.alvo.anel)})
R.shadowMap.needsUpdate=true;R.render(scene,cam);rotulos()}
function mede3d(){
const {w,h,l,b,u}=quadro()
R.setPixelRatio(soft?1:Math.min(2,devicePixelRatio||1));R.setSize(w,h,false)
Object.assign(cam,{left:l,right:l+w/u,bottom:b,top:b+h/u});cam.position.set(-5.2,9.2,20.6);cam.lookAt(0,0,2.6);cam.updateProjectionMatrix()}
let enabled=false,last=0,id=0
function step(now){
if(!enabled||document.hidden||reduce){last=0;return}
if(!last)last=now
if(now-last>=(soft?83:33)){anda(Math.min(.2,(now-last)/1000),now/1000);last=now;desenha()}
id=requestAnimationFrame(step)}
function play(){cancelAnimationFrame(id);last=0;if(enabled&&!document.hidden&&!reduce)id=requestAnimationFrame(step)}
new IntersectionObserver(v=>{enabled=v.at(-1).isIntersecting;play()}).observe(canvas)
document.addEventListener('visibilitychange',play)
return {arruma,onde:i=>gente[i],medida(){mede3d();desenha()},loja(k){shops.forEach((q,i)=>q.axis.visible=i===k);shops[k].staff.pose(0,0);desenha()},mede3d}
}

const root=document.querySelector('#tripe'),quiz=root.querySelector('.quiz'),qa=root.querySelector('.qa'),palco=root.querySelector('.rua'),canvas=root.querySelector('canvas'),fala=root.querySelector('.fala'),chama=root.querySelector('.chama')
const names=['Vendas','Posicionamento','Fidelização','Gestão']
const questions=[
['Depois do orçamento, sua equipe espera o cliente voltar sozinho?','Retomar orçamentos','Agende o retorno ao enviar cada orçamento.'],
['Você precisa perguntar a cada vendedor quais negócios ainda podem fechar?','Dar visibilidade às negociações','Reúna propostas, responsáveis e próximos passos em um painel.'],
['Você só percebe que o WhatsApp ficou sem resposta quando o cliente reclama?','Evitar mensagens sem resposta','Crie um alerta para conversas sem resposta.'],
['Seus clientes comparam só o preço, mesmo quando você oferece mais?','Mostrar o diferencial','Mostre o que está incluído antes de falar de preço.'],
['Quando as indicações diminuem, faltam clientes novos?','Atrair clientes além das indicações','Teste uma campanha com um caso real de cliente.'],
['Você investe em anúncios, mas não sabe quais geram vendas?','Medir o retorno dos anúncios','Registre a origem de cada venda e compare as campanhas.'],
['Você leva meses para notar que um cliente parou de comprar?','Identificar clientes inativos','Sinalize clientes que passaram do prazo de recompra.'],
['Depois da venda, sua equipe só fala com o cliente se ele reclamar?','Criar uma rotina de pós-venda','Agende um contato após a entrega para ouvir o cliente.'],
['Quando muda o atendente, o cliente precisa explicar tudo de novo?','Reunir o histórico','Centralize o histórico de cada cliente para toda a equipe.'],
['Você precisa juntar planilhas e mensagens para saber quanto vendeu hoje?','Reunir as vendas do dia','Consolide as vendas do dia por vendedor em um único painel.']]
const falas=['Pedi o orçamento e ninguém me chamou de novo.','Eu ia fechar. Só faltava alguém perceber.','Mandei mensagem ontem e ainda estou esperando.','Achei mais barato ali. Qual é a diferença?','Moro aqui perto e nunca ouvi falar de vocês.','Vim pelo anúncio. Ninguém me perguntou.','Faz meses que não volto. Alguém notou?','Comprei e nunca mais tive notícia.','Já expliquei tudo isso para outra pessoa.','Quanto vendemos hoje? Espera, vou abrir a planilha.']
const curtos=['Orçamento','Negociações','WhatsApp','Preço','Indicações','Anúncios','Inativos','Pós-venda','Histórico','Vendas do dia']
const choices=['Sim, percebo isso claramente!','Não, isso não acontece aqui!']
const topics=["Equipe espera o cliente voltar após o orçamento","Preciso consultar cada vendedor para prever vendas","Só noto mensagens sem resposta quando o cliente reclama","Clientes comparam só o preço","Faltam clientes quando caem as indicações","Não sei quais anúncios geram vendas","Demoro a notar quem parou de comprar","Pós-venda só quando há reclamação","Cliente repete a história ao mudar de atendente","Preciso reunir planilhas e mensagens para apurar as vendas"]
// Só os pontos de atenção e o que fazer com cada um. As 10 respostas ficam no PDF.
function link(ids,tip){
const linhas=['Olá, Dakza! Quero conversar sobre meu diagnóstico comercial.']
if(empresa)linhas.push('Empresa: *'+empresa.replace(/[*_~`]/g,'')+'*')
linhas.push('',ids.length?'*'+ids.length+(ids.length===1?' ponto':' pontos')+' de atenção em 10 respostas*':'*Nenhum ponto de atenção em 10 respostas*')
names.forEach((nome,j)=>{const meus=ids.filter(i=>Math.floor(i/3)===j);if(meus.length)linhas.push('','*'+nome+'*',...meus.flatMap(i=>['• '+topics[i],'→ '+questions[i][2]]))})
if(!ids.includes(9))linhas.push('','*Gestão*','→ '+tip)
const texto=linhas.join('\n')
site.setState({diag:texto})
return 'https://wa.me/5554996357707?text='+encodeURIComponent(texto)
}
let cena=null,empresa='',perguntou=false,answers=[],fix=new Set,ultimo=null,busy=false,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches

// Bibliotecas pesadas: a rua 3D só vem quando o diagnóstico está perto da tela; o PDF, quando a pessoa termina.
const traz=src=>new Promise((ok,erro)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=erro;document.head.append(e)})
const cedo=new IntersectionObserver(v=>{if(!v.some(e=>e.isIntersecting))return;cedo.disconnect()
traz('assets/lib/three-160.min.js').then(()=>{const c=rua(canvas);c.mede3d();c.loja(SEGMENTO[site.seg??5]);cena=c;arruma(true);palco.classList.add('pronta')}).catch(e=>{console.warn(e);cena=null;result.on&&result()})
},{rootMargin:'600px'})
site.mostraLoja=k=>cena?.loja(SEGMENTO[k])
const observa=()=>cedo.observe(quiz)
if(document.readyState==='complete')observa();else window.addEventListener('load',observa,{once:true})
let pdf,logoPdf
function trazPdf(){return pdf=pdf||Promise.all([traz('assets/lib/jspdf-3.0.4.min.js'),traz('assets/lib/pdf-fontes.js'),fetch('assets/dakza-logo-azul.png').then(r=>r.blob()).then(b=>new Promise(ok=>{const l=new FileReader;l.onload=()=>{logoPdf=l.result;ok()};l.readAsDataURL(b)}))]).catch(e=>{pdf=null;throw e})}
const celular=matchMedia('(max-width:1100px)')
// No celular, traz a pergunta inteira para a tela se as respostas ficaram para baixo.
function enquadra(){const o=qa.querySelector('.opts,.nome');if(celular.matches&&o&&o.getBoundingClientRect().bottom>innerHeight-8)quiz.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})}

// Câmera: a borda de baixo fica presa à calçada da frente e, no computador, a loja fica à direita do texto.
function quadro(){
const w=palco.clientWidth,h=palco.clientHeight,cel=celular.matches
const u=cel?Math.min(w/6.5,h/6.2):Math.min(w/11.4,h/6.3),b=cel?-2.4:-2.25
return {w,h,u,b,l:cel?-.95-w/u/2:3.63-w/u}}
// Do chão da cena para a tela, em pixels. Vale também sem o 3D.
function tela(x,y,z){const {h,l,b,u}=quadro();z-=2.6
return [(.9607*x+.2775*z-l)*u,h-(.1216*x+.8984*y-.4218*z-b)*u]}
const saem=()=>answers.flatMap((a,i)=>a===0&&i<9&&!fix.has(i)?[i]:[])
function arruma(ja){
if(!cena)return
const n=answers.length,{w,l,u,b}=quadro(),fora=saem(),fim=result.on
const total=fim?Math.max(3,fora.length):9,margem=(celular.matches?44:Math.max(90,w*.08))/u
const vaga=j=>{const s=l+margem+(w/u-2*margem)*(total>1?j/(total-1):.5);let z=5.85-(fora.length>6&&j%2?.3:0),x=(s-.2775*(z-2.6))/.9607
z=Math.max(5.4,Math.min(z,2.6+(.1216*x-b-.16)/.4218));return {x:(s-.2775*(z-2.6))/.9607,z}}
const dentro=[[.95,2.4],[1.5,2.1],[-.95,2.05],[1.95,2.4],[1.2,1.85],[1.7,1.75],[2.2,1.95],[-1.4,2.35],[.45,2.55]]
cena.arruma(questions.map((q,i)=>{
if(i===9){if(n===9)return {x:-2.5,z:2.3,giro:-.1,fala:true,anel:0x0066ff}
return fim&&answers[9]===0&&!fix.has(9)?{x:-1.05,z:2.6,giro:-.25,anel:0xff8740}:{x:0,z:1.75,giro:-.2}}
if(i===n)return {x:-2.5,z:2.3,giro:-.1,fala:true,anel:0x0066ff}
if(i>n){const k=i-n;return {x:-2.55-k*.7,z:1.95+(i*7%3-1)*.1,giro:1.35+(i*5%4)*.12}}
const j=fora.indexOf(i)
if(j>=0)return {...vaga(fim?(fora.length<3?j+(3-fora.length)/2:j):i),giro:-.5+(i*3%5)*.2,anel:0xff8740}
return {x:dentro[i][0],z:dentro[i][1],giro:[-.6,-1,.6,-.9,-.3,.2,-1.2,.9,-.8][i],fala:i===ultimo,anel:i===ultimo?0x0066ff:0}}),ja)
const e=saem().length
canvas.setAttribute('aria-label','Rua em frente à loja: '+(n?e+(e===1?' cliente foi embora, ':' clientes foram embora, ')+(Math.min(n,9)-e)+' na loja':'clientes na fila, esperando atendimento'))
}
// O balão e as etiquetas acompanham as pessoas.
function rotulos(){
if(fala.dataset.de){
const i=+fala.dataset.de,q=cena?cena.onde(i):{x:-2.5,z:2.3},[x,y]=tela(q.x,1.0,q.z),{w,l,u}=quadro(),lar=fala.offsetWidth
let e=x-lar/2
if(!answers[i]&&answers.length!==10)e=Math.min(e,(-1.5-l)*u-lar) // não cobre a placa da loja
else e=Math.max(e,(1.05-Math.max(0,q.z-2.4)*3-l)*u)
e=Math.max(8,Math.min(e,w-lar-8))
fala.style.transform='translate('+Math.round(e)+'px,'+Math.round(Math.max(4,y-fala.offsetHeight-14))+'px)'
fala.style.setProperty('--ponta',Math.max(20,Math.min(lar-20,x-e))+'px')}
if(cena)chama.querySelectorAll('.solta .fix').forEach(b=>{const q=cena.onde(+b.dataset.i),[x,y]=tela(q.x,1.0,q.z),{w}=quadro(),m=b.offsetWidth/2
b.style.transform='translate('+Math.round(Math.max(4,Math.min(x-m,w-2*m-4)))+'px,'+Math.round(y-b.offsetHeight-4)+'px)'})}
function diz(i,texto){if(i==null){delete fala.dataset.de;fala.hidden=true;return}fala.hidden=false;fala.dataset.de=i;fala.textContent=texto;rotulos()}
function render(key=false){
busy=false;result.on=false;ultimo=null;chama.innerHTML=''
root.dispatchEvent(new CustomEvent('dakza:answers',{detail:{respostas:answers.slice(),empresa:perguntou?empresa:''}}))
const n=answers.length
quiz.classList.toggle('andando',n>0)
if(n===10&&!perguntou){diz(null);arruma();pergunta(key);return}
if(n===10){result();const r=qa.getBoundingClientRect();const baixa=!celular.matches&&quiz.offsetHeight>innerHeight-73;if(celular.matches||baixa||r.bottom>innerHeight&&r.top>innerHeight*.32)quiz.scrollIntoView({block:baixa?'end':'start',behavior:reduce?'instant':'smooth'});if(key)qa.querySelector('h3').focus({preventScroll:true});return}
qa.className='qa';site.setState({diag:null})
qa.innerHTML='<div class="qrow"><span>Diagnóstico: <b>'+String(n+1).padStart(2,'0')+'</b> de 10<span class="pilar"> · '+names[Math.floor(n/3)]+'</span></span>'+(n?'<button class="back">← Voltar</button>':'')+'</div>'+barra(n)+'<h3 tabindex="-1">'+questions[n][0]+'</h3><div class="toque">'+seta+'Toque na sua resposta</div><div class="opts">'+choices.map(t=>'<button class="opt">'+t+'</button>').join('')+'</div>'
diz(n,'“'+falas[n]+'”');arruma()
if(key)qa.querySelector('h3').focus({preventScroll:true})
qa.querySelectorAll('.opt').forEach((b,i)=>b.onclick=e=>{
if(busy)return
busy=true;if(!answers.length)mede('diagnostico_inicio');b.classList.add('chosen')
setTimeout(()=>{answers.push(i);render(e.detail===0)},reduce?0:260)
})
if(n){qa.querySelector('.back').onclick=back;enquadra()}
}
const barra=n=>'<div class="passos" aria-hidden="true">'+questions.map((q,i)=>'<i class="'+(i<n?'feito':i===n?'agora':'')+'"></i>').join('')+'</div>'
const seta='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>'
function pergunta(key){
trazPdf().catch(()=>{})
qa.className='qa'
qa.innerHTML='<div class="qrow"><span>Última etapa do diagnóstico</span><button class="back">← Voltar</button></div>'+barra(10)+'<h3 tabindex="-1" id="nomeTitulo">Qual é o nome da sua empresa?</h3><form class="nome"><input type="text" name="empresa" maxlength="60" autocomplete="organization" enterkeyhint="done" aria-labelledby="nomeTitulo" aria-describedby="nomeNota"><button class="action">Ver meu diagnóstico</button><button type="button" class="pula">Continuar sem o nome</button></form><div class="note" id="nomeNota">O nome aparece no seu PDF e na mensagem do WhatsApp.</div>'
const campo=qa.querySelector('input'),segue=nome=>{empresa=nome.trim().replace(/\s+/g,' ');perguntou=true;mede('diagnostico_fim',{alertas:answers.filter(a=>a===0).length});render(key)}
campo.value=empresa
qa.querySelector('form').onsubmit=e=>{e.preventDefault();campo.blur();segue(campo.value)}
qa.querySelector('.pula').onclick=()=>segue('')
qa.querySelector('.back').onclick=back
if(key)qa.querySelector('h3').focus({preventScroll:true})
enquadra()
}
function back(){
if(busy)return
fix.clear();perguntou=false;answers.pop();render()
}
const offer=document.querySelector('#offer'),statuspdf=offer.querySelector('.statuspdf')
offer.querySelectorAll('.close,.later').forEach(el=>el.onclick=()=>offer.close())
offer.onclick=e=>{if(e.target===offer){const r=offer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)offer.close()}}
function setupReport(tip){
const trigger=qa.querySelector('.action')
function invite(){
statuspdf.textContent=''
if(!offer.open)offer.showModal()
}
trigger.target='_blank';trigger.rel='noopener noreferrer'
trigger.addEventListener('click',invite)
qa.querySelector('.pdfAgain').onclick=invite
offer.querySelector('.save').onclick=async()=>{
try{
if(!logoPdf||!window.PDF_FONTES||!window.jspdf)statuspdf.textContent='Preparando o PDF…'
await trazPdf()
const doc=new window.jspdf.jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true})
const title='Diagnóstico de saúde comercial'+(empresa?' · '+empresa:'')
doc.setProperties({title,author:'Dakza',subject:'Resultados e recomendações'})
for(const [font,base] of Object.entries(window.PDF_FONTES)){
doc.addFileToVFS(font+'.ttf',base);doc.addFont(font+'.ttf',font,'normal')}
const blue='#0b52db',ink='#10274c',gray='#486184',teal='#056b67',w=doc.internal.pageSize.width
const txt=(s,x,y,size=11,color=ink,bold=false,align='left')=>{doc.setTextColor(color);doc.setFont(bold?'Outfit':'Mulish');doc.setFontSize(size);doc.text(s,x,y,{align})}
const fill=(x,y,width,height,r,c)=>{doc.setFillColor(c);doc.roundedRect(x,y,width,height,r,r,'F')}
fill(0,0,w,6,0,blue)
doc.addImage(logoPdf,'PNG',36,27,101,26.15)
txt('Emitido em '+new Date().toLocaleDateString('pt-BR'),w-36,45,10,gray,false,'right')
txt('Diagnóstico de saúde comercial',36,91,25,ink,true)
const dono=empresa||'da sua empresa';let corpo=25
doc.setFont('Outfit');do doc.setFontSize(corpo);while(doc.getTextWidth(dono)>w-72&&--corpo>8)
txt(dono,36,119,corpo,blue,true)
const total=answers.filter(x=>x===0).length
fill(36,138,w-72,56,12,'#eaf2ff')
txt(total===0?'Nenhum alerta nas 10 respostas':total===1?'1 ponto de atenção nas 10 respostas':total+' pontos de atenção nas 10 respostas',51,161,14,blue,true)
txt('Cada “Sim” indica uma situação que merece atenção. Abaixo estão suas respostas originais.',51,179,10,gray)
let y=221
names.forEach((label,j)=>{
const first=j*3,group=answers.slice(first,first+3),n=group.filter(a=>a===0).length
txt(label,36,y,15,blue,true)
txt(n===0?'Sem alertas':n===1?'1 alerta':n+' alertas',w-36,y,10,n?blue:teal,true,'right')
doc.setDrawColor('#dae5f4');doc.line(36,y+7,w-36,y+7)
y+=25
group.forEach((a,k)=>{
const id=first+k,yes=a===0
txt(String(id+1).padStart(2,'0'),36,y,10,gray,true)
txt(questions[id][0],58,y,10.6)
fill(w-79,y-13,43,18,8,yes?'#fff1db':'#def6f0')
txt(yes?'Sim':'Não',w-57.5,y,10,yes?'#85490a':teal,true,'center')
if(yes||id===9){
txt('Ação',58,y+15,10,blue,true)
txt(id===9?tip:questions[id][2],87,y+15,10,gray)
}
y+=44
})
y+=7
})
fill(0,780,w,62,0,'#0a3075')
txt('Converse com a Dakza',36,816,13,'#ffffff',true)
const contact='WhatsApp  (54) 99635-7707'
txt(contact,w-36,816,12,'#ffffff',true,'right')
const len=doc.getTextWidth(contact)
doc.setDrawColor('#bdd7ff');doc.line(w-36-len,819,w-36,819)
doc.link(w-46-len,793,len+20,38,{url:'https://wa.me/5554996357707'})
doc.save('Diagnostico-comercial-Dakza.pdf')
mede('diagnostico_pdf')
statuspdf.textContent='PDF gerado. Se necessário, toque novamente para baixar.'
}catch(err){console.error(err);statuspdf.textContent='Não foi possível gerar o PDF. Tente novamente no navegador.'}
}
}

function refaz(){fix.clear();perguntou=false;answers=[];render();root.scrollIntoView()}
root.addEventListener('dakza:restart',refaz)
function result(){
const antes=result.on;result.on=true
const ids=answers.flatMap((a,i)=>a===0?[i]:[]),fora=saem().length,left=ids.length-fix.size,dono=ids.includes(9)&&!fix.has(9)
const tip=answers[9]===0?questions[9][2]:'Compare os resultados por vendedor toda semana.'
const titulo=!ids.length?'Ninguém foi embora da sua loja.':!left?'Na simulação, todos voltaram para a loja.':!fora?'Falta reunir as vendas do dia.':fora===1?'1 cliente está indo embora.':fora+' clientes estão indo embora.'
const guia=!left?'':!fora?'Toque em “Vendas do dia” para ver o que fazer.':fora===1?'Toque no nome para chamar de volta.':celular.matches||!cena?'Toque em cada um para chamar de volta.':'Toque nos clientes na rua para chamar de volta.'
qa.className='qa result'
// Com pouca gente (ou tela larga), as etiquetas ficam sobre as pessoas. Senão, viram uma lista.
const solta=!!cena&&(celular.matches?ids.length<=4:true)
qa.innerHTML=`
<div class="qrow pronto"><span>✓ Diagnóstico concluído</span></div>${barra(10)}<h3 tabindex="-1">${titulo}</h3>
${guia?'<div class="toque'+(solta?' sobe':'')+'">'+seta+guia+'</div>':''}
${ultimo!=null?'<div class="acao" role="status"><b>'+questions[ultimo][1]+'</b> '+questions[ultimo][2]+'</div>':''}<div class="lista"></div>
<a class="action" href="${link(ids,tip)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4A8.2 8.2 0 1 1 8.3 19ZM9 9.5c.5 3 2.5 5 5.5 5.5"/></svg>Enviar meu diagnóstico no WhatsApp</a>
<div class="envio">A conversa abre com seus pontos de atenção e as ações. Depois, toque em <b>Enviar</b>.</div>
<button class="pdfAgain"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/></svg>Baixar diagnóstico em PDF</button>
<div class="mais">${ids.length>1?'<button class="all">'+(left?'Chamar todos de volta':'Ver diagnóstico original')+'</button>':''}<a class="see-os" data-pain="${ids.length?[1,0,0,0,3,3,1,1,2,2][ids[0]]:0}" href="#solucoes">Ver como o DAKZA OS pode ajudar ↓</a><button class="back">← Voltar</button><button class="reset">Refazer diagnóstico</button></div>`
const cabe=solta&&!celular.matches&&ids.length<=4&&innerWidth>=1200
const botoes='<div class="fixes'+(solta?' solta':'')+'" role="group" aria-label="Pontos de atenção">'+ids.filter(i=>!solta||!fix.has(i)).map(i=>'<button class="fix" data-i="'+i+'" aria-pressed="'+fix.has(i)+'" aria-label="'+(cabe?'':curtos[i]+': ')+questions[i][1]+'">'+(cabe?questions[i][1]:curtos[i])+'</button>').join('')+'</div>'
chama.innerHTML=solta?botoes:'';qa.querySelector('.lista').innerHTML=solta?'':botoes
if(ultimo!=null&&!celular.matches)diz(ultimo,questions[ultimo][2]);else if(!ids.length&&!celular.matches)diz(9,tip);else diz(null)
arruma();rotulos()
setupReport(tip)
root.querySelectorAll('.fix').forEach(b=>b.onclick=()=>{const id=+b.dataset.i;if(fix.has(id)){fix.delete(id);ultimo=null}else{fix.add(id);ultimo=id}
result();(root.querySelector(solta?'.fix':'.fix[data-i="'+id+'"]')||qa.querySelector('.action')).focus({preventScroll:true})})
if(ids.length>1)qa.querySelector('.all').onclick=()=>{fix=new Set(left?ids:[]);ultimo=null;result();qa.querySelector('.all').focus({preventScroll:true})}
qa.querySelector('.back').onclick=back
qa.querySelector('.reset').onclick=refaz
}
render()
let tam=0
new ResizeObserver(()=>{const t=palco.clientWidth+'x'+palco.clientHeight;if(t===tam)return;tam=t;if(cena){cena.mede3d();arruma();cena.medida()}rotulos()}).observe(palco)
celular.addEventListener('change',()=>{if(result.on)result()})
document.fonts?.ready.then(rotulos)
})()
