// Diagnóstico: 10 perguntas, mesa 3D que reage às respostas, resultado, mensagem do WhatsApp e PDF.
// Veio do arquivo do cliente (Dakza-Her-Clientes-Diagnostico.html). `site` é a página, criada em site.js.
;(()=>{
const LOJAS=['CLÍNICA','PNEUS','FARMÁCIA','FUNERÁRIA','ODONTOLOGIA','PET SHOP'],PLACAS=['#0756c9','#143c85','#007c72','#203560','#0b54ca','#13366d']
const SEGMENTO=[2,1,3,0,4,5] // loja de cada segmento do banner (NICHOS, em site.js)
function model(canvas){
const T=THREE
const probe=document.createElement("canvas").getContext("webgl2");const info=probe?.getExtension("WEBGL_debug_renderer_info");const cpu=info&&/swiftshader|llvmpipe/i.test(probe.getParameter(info.UNMASKED_RENDERER_WEBGL));probe?.getExtension("WEBGL_lose_context")?.loseContext();const R=new T.WebGLRenderer({canvas,antialias:!cpu,alpha:true,powerPreference:"low-power"})
R.shadowMap.enabled=true;R.shadowMap.type=cpu?T.BasicShadowMap:T.PCFSoftShadowMap
const gl=R.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info'),soft=ext&&/swiftshader|llvmpipe/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
const scene=new T.Scene,cam=new T.OrthographicCamera(-3.9,3.9,5.3,-1.12,.1,60)
cam.position.set(0,6.4,20);cam.lookAt(0,0,0)
const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group;parent.add(g);g.position.set(x,y,z);return g}
const top=group(scene),office=group(top,0,.28,0)
office.rotation.y=-.46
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
glow(scene,.08,-.15,0,7.7,7.5,.46)
disc(scene,2.63,.14,edge,0,-.065,0,.06)
disc(scene,2.65,.09,white,0,.03,0,.04)
disc(scene,2.4,.012,ice,0,.08,0)
disc(scene,2.36,.012,white,0,.09,0)
disc(top,2.44,.15,dark,0,.081,0,.05)
disc(top,2.54,.19,white,0,.18,0,.065)
disc(top,2.49,.026,blue,0,.113,0)
disc(top,2.28,.011,edge,0,.277,0)
disc(top,2.24,.011,white,0,.284,0)
const legs=[[-1.62,-.85],[0,1.66],[1.62,-.85]].map(([x,z],i)=>{
glow(scene,x,.099,z,1.6,1.6,.5)
disc(scene,.414,.09,steel,x,.145,z)
disc(scene,.367,.12,dark,x,.22,z)
const stem=disc(scene,.24,1,steel,x,.6,z),bands=[]
for(let j=0;j<3;j++) bands.push(disc(scene,.302,.404,blue,x,.49+j*.43,z,.045))
const cap=disc(scene,.35,.14,white,x,1.6,z)
const rim=disc(scene,.344,.064,blue,x,1.55,z)
const signal=disc(scene,.49,.036,new T.MeshBasicMaterial({color:0x1767ff}),x,.114,z)
return {stem,bands,cap,rim,signal}})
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
// Four retail fronts, all in the same local space as the top of the diagnostic table.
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
cross(hands[1],.034,-.231,.067,.064,green)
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
const visitor=person(wall,[mat(0xff8561),gold,mat(0x7560dc),mat(0x607fad),gold,mat(0xff8561)][i],[0xffc497,0x975636,0xe5a27c,0xcc8352,0x975636,0xffc497][i],ink,['file','','bag','flowers','',''][i])
const arrival=person(wall,[mat(0x117b92),mat(0xe96e40),gold,mat(0x45466d),mat(0x7560dc),mat(0x117b92)][i],0xedb186,leather,'')
const wheel=i===1?tire(wall,0,.19,0,.18):null
let dog=null
if(i===5){const pelo=mat(0xd9975a);dog=group(wall)
bead(dog,0,.13,0,.062,.066,.115,pelo);bead(dog,0,.215,.115,.062,.06,.062,pelo);bead(dog,0,.2,.175,.03,.026,.034,cream);bead(dog,0,.21,.206,.012,.01,.01,ink)
for(const s of [-1,1]){bead(dog,s*.056,.2,.105,.02,.05,.03,leather);bead(dog,s*.024,.232,.17,.008,.01,.007,ink);for(const z of [-.065,.065])bead(dog,s*.036,.045,z,.019,.048,.021,pelo)}
bead(dog,0,.19,-.125,.017,.06,.02,pelo)}
return {axis,dog,wall,staff,visitor,arrival,doors,wheel}})
for(let s of [-1,1])for(let d of [-1,1]){
let x=1.3*s,z=1.29*d
glow(office,x,.029,z,.65,.65,.42)
disc(office,.035,.39,dark,x,.205,z)
bead(office,x,.567,z,.174,.274,.174,green)}
const clamp=t=>Math.min(1,Math.max(0,t))
function ease(t){let k=clamp(t);return k*k*(3-2*k)}
function life(time){
let u=time/7.6,seq=Math.floor(u),t=(u-seq)*7.6
office.rotation.y=-.235-(seq+ease((t-6.05)/1.55))*pi/2
// São 6 lojas em 4 paredes: a troca acontece na parede de trás, fora da vista.
shops.forEach(({axis})=>axis.visible=false)
for(let d=-1;d<3;d++){const a=shops[(seq+d+6)%6].axis;a.visible=true;a.rotation.y=(seq+d+4)%4*pi/2}
shops.forEach(({wall,staff,visitor,arrival,doors,wheel,dog},i)=>{
let on=seq%6===i,beat=on?t:0
let open=ease((beat-.05)/.4)-ease((beat-1.23)/.46)+ease((beat-3.35)/.38)-ease((beat-5.36)/.42)
doors.forEach((d,n)=>d.position.x=(n?1:-1)*(.157+.302*open))
let wave=ease((beat-1.05)/.54)-ease((beat-2.38)/.64)
staff.root.rotation.x=i===3?.14*wave:0;staff.pose(beat*6,0,(i===3?0:wave)*(.89+.1*Math.sin(beat*12)))
staff.root.rotation.y=-.93-.43*wave
function walk(p,v,enter){
p.root.visible=on&&v>0&&v<1
if(!p.root.visible)return
let a=enter?1-v:v
let z=-.16+.81*ease(a/.43)-.56*ease((a-.62)/.38)
let x=-1.91*ease((a-.25)/.75)
p.root.position.set(x,.021,z)
p.root.rotation.y=-ease((a-.195)/.33)*pi*.5-ease((a-.67)/.45)*.54+(enter?pi:0)
p.root.scale.setScalar(.96*(1-ease((a-.8)/.2)))
p.pose(tau*3.34*v,1)}
walk(visitor,(beat-.33)/2.49,false)
walk(arrival,(beat-2.69)/2.73,true)
if(wheel){wheel.visible=visitor.root.visible;wheel.position.set(visitor.root.position.x-.184,.199,visitor.root.position.z+.112);wheel.rotation.z=beat*4.6;wheel.scale.copy(visitor.root.scale)}
if(dog){const v=visitor.root;dog.visible=v.visible;dog.position.set(v.position.x-.05,.012+.012*Math.abs(Math.sin(beat*9)),v.position.z+.21);dog.rotation.y=v.rotation.y;dog.scale.copy(v.scale)}
})}
scene.add(new T.HemisphereLight(0xffffff,0xd2e3ff,1.68))
const light=new T.DirectionalLight(0xfff6ee,2.12);light.position.set(-4,8,5);light.castShadow=true;light.shadow.mapSize.set(soft?512:768,soft?512:768);light.shadow.normalBias=.016;light.shadow.bias=-.0003;Object.assign(light.shadow.camera,{left:-4,right:4,top:5,bottom:-4});scene.add(light)
const fill=new T.DirectionalLight(0xc3e6ff,1.25);fill.position.set(4,3,-3);scene.add(fill)
function draw(v,index,pulse,good){
let h=v.map(n=>1.74-.34*n)
const dx=(h[2]-h[0])/3.24,dz=(h[1]-(h[0]+h[2])/2)/2.51
top.position.y=h[1]-1.66*dz
top.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-dx,1,-dz).normalize())
legs.forEach(({stem,bands,cap,rim,signal},i)=>{
let height=h[i],on=i===index||index===3
stem.scale.y=height-.25;stem.position.y=(height+.25)/2
bands.forEach((b,j)=>{b.scale.y=Math.min(1,Math.max(.001,3-v[i]-j));b.position.y=.29+.43*j+.207*b.scale.y;b.visible=b.scale.y>.01;b.material=on&&pulse>.15?(good?green:amber):blue})
cap.position.y=height-.047;rim.position.y=height-.137;rim.material=v[i]>.5?amber:blue
signal.visible=on;signal.scale.set(1+pulse*.55,1,1+pulse*.55);signal.material.color.set(pulse>.12?(good?0x11bfa5:0xff883f):0x1967ff)
})
if(soft){let w=pulse>.001?480:750;if(canvas.width!==w)R.setSize(w,Math.round(w*.823),false)}
R.shadowMap.needsUpdate=true;R.render(scene,cam)}
R.setSize(840,691,false)
R.shadowMap.autoUpdate=false
let enabled=false,clock=5*7.6+1.62,last=0,id=0 // abre no pet shop, como o banner
life(clock)
function step(now){
if(!enabled||document.hidden||reduce){last=0;return}
if(!last)last=now
if(!busy&&now-last>=(soft?83:33)){
clock=(clock+Math.min(.22,(now-last)/1000))%91.2;last=now
life(clock)
R.shadowMap.needsUpdate=true
R.render(scene,cam)}
id=requestAnimationFrame(step)}
function play(){cancelAnimationFrame(id);last=0;if(enabled&&!document.hidden&&!reduce)id=requestAnimationFrame(step)}
new IntersectionObserver(entries=>{enabled=entries[0].isIntersecting;play()}).observe(canvas)
document.addEventListener('visibilitychange',play)
draw.loja=k=>{clock=k*7.6+(reduce?1.62:.02);life(clock);R.shadowMap.needsUpdate=true;R.render(scene,cam)}
return draw
}
function fallback(canvas){
const fresh=canvas.cloneNode();canvas.replaceWith(fresh)
const c=fresh.getContext('2d')
function rect(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,Math.min(12,h/2));c.fill()}
const speed=7.6,labels=LOJAS
let at=5*speed+1.5,params,tick=0,watch=false,prev=0
function run(now){
if(!watch||reduce||document.hidden)return
if(!prev)prev=now
if(now-prev>40&&params){at+=Math.min(now-prev,180)/1000;prev=now;redraw(...params)}
tick=requestAnimationFrame(run)}
function refresh(){cancelAnimationFrame(tick);prev=0;if(watch&&!reduce&&!document.hidden)tick=requestAnimationFrame(run)}
new IntersectionObserver(([entry])=>{watch=entry.isIntersecting;refresh()}).observe(fresh)
document.addEventListener('visibilitychange',refresh)
redraw.loja=k=>{at=k*speed+(reduce?1.5:0);if(params)redraw(...params)}
return redraw
function redraw(v,i,p,g){
params=[v,i,p,g]
c.clearRect(0,0,960,790)
let y=v.map(x=>420+35*x)
rect(109,696,742,34,'#93b4e3')
y.forEach((t,j)=>{
let x=[236,480,724][j]
rect(x-38,t,76,694-t,'#8ca9d1')
for(let k=0;k<3;k++)if(v[j]<3-k)rect(x-43,t+12+k*78,86,74*Math.min(1,3-k-v[j]),'#1757df')
rect(x-60,667,120,29,i===j||i===3?(p>.1?(g?'#00ab8f':'#fa9045'):'#4c96ff'):'#183776')
})
c.save();c.translate(480,(y[0]+y[2])/2);c.rotate(Math.atan2(y[2]-y[0],488))
rect(-368,-24,736,48,'#1245a7')
rect(-362,-35,724,38,'#fff')
for(let j=0;j<3;j++){
let h=[208,342,256][j],x=j*151-224
rect(x,-h-35,146,h,'#3d6fcb')
for(let f=1;f<h/48;f++)for(let m=0;m<3;m++)rect(x+11+43*m,-h-70+48*f,35,32,'#beecff')}
const k=Math.floor(at/speed)%6,t=at%speed
rect(-162,-185,324,150,'white')
rect(-153,-177,306,51,PLACAS[k])
c.font='bold 33px Arial';c.fillStyle='white';c.textAlign='center';c.fillText(labels[k],0,-140)
rect(-45,-119,90,84,'#ffe1a4')
const gap=43*Math.max(0,Math.min(1,t*3,(2.3-t)*3),Math.min(1,(t-3.1)*3,(5.6-t)*3))
for(let sign of [-1,1])rect(sign*(22+gap)-21,-119,42,84,'#184da3')
function figure(x,color,walk,scale){
c.save();c.translate(x,-35);c.scale(scale,scale)
for(let j of [-1,1]){c.beginPath();c.strokeStyle='#18304c';c.lineWidth=8;c.moveTo(j*5,-24);c.lineTo(j*(6+walk*7),-4);c.stroke()}
rect(-14,-53,28,33,color);rect(-12,-74,24,25,'#da9065');rect(-13,-78,26,11,'#34263c')
if(k===1&&walk){c.beginPath();c.strokeStyle='#172038';c.lineWidth=10;c.arc(-21,-17,13,0,Math.PI*2);c.stroke()}
if(k===2&&walk)rect(-19,-33,17,21,'#0eb49b')
c.restore()}
figure(137,'#278ce7',0,1)
const a=t<2.85?(t-.43)/2.3:(5.23-t)/2.35
if(a>0&&a<1)figure(-275*a,t<2.85?'#f38142':'#268e9f',Math.sin(t*8),Math.min(1,a*10,(1-a)*8))
c.restore()

}
}

const root=document.querySelector('#tripe'),quiz=root.querySelector('.quiz'),qa=root.querySelector('.qa'),canvas=root.querySelector('canvas'),legend=root.querySelector('.legend')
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
const icons=['M3 18l7-7 4 4 7-9M14 6h7v7','M12 2a10 10 0 1 0 10 10M12 7a5 5 0 1 0 5 5M12 12L22 2','M12 21 3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z','M4 20V9m8 11V4m8 16v-7']
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
let draw=()=>{},empresa='',perguntou=false,answers=[],fix=new Set,busy=false,values=[0,0,0],frame,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches

// Bibliotecas pesadas: a mesa 3D só vem quando o diagnóstico está perto da tela; o PDF, quando a pessoa termina.
const traz=src=>new Promise((ok,erro)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=erro;document.head.append(e)})
const cedo=new IntersectionObserver(v=>{if(!v.some(e=>e.isIntersecting))return;cedo.disconnect()
canvas.style.background='url(assets/mesa.webp) 0 0/100% 100%'
traz('assets/lib/three-160.min.js').then(()=>model(canvas)).catch(error=>{console.warn(error);canvas.style.background='';return fallback(canvas)}).then(d=>{
draw=d;if(site.seg!=null)d.loja(SEGMENTO[site.seg]);if(!busy)draw(values,Math.min(3,Math.floor(answers.length/3)),0,true);canvas.style.background=''})
},{rootMargin:'600px'})
site.mostraLoja=k=>{if(draw.loja)draw.loja(SEGMENTO[k])}
const observa=()=>cedo.observe(quiz)
if(document.readyState==='complete')observa();else window.addEventListener('load',observa,{once:true})
let pdf,logoPdf
function trazPdf(){return pdf=pdf||Promise.all([traz('assets/lib/jspdf-3.0.4.min.js'),traz('assets/lib/pdf-fontes.js'),fetch('assets/dakza-logo-azul.png').then(r=>r.blob()).then(b=>new Promise(ok=>{const l=new FileReader;l.onload=()=>{logoPdf=l.result;ok()};l.readAsDataURL(b)}))]).catch(e=>{pdf=null;throw e})}
const celular=matchMedia('(max-width:800px)')
// No celular, traz a pergunta inteira para a tela se as respostas ficaram para baixo.
function enquadra(){const o=qa.querySelector('.opts,.nome');if(celular.matches&&o&&o.getBoundingClientRect().bottom>innerHeight-8)quiz.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})}

function counts(){return [0,1,2].map(j=>answers.slice(j*3,j*3+3).reduce((n,a,i)=>n+(a===0&&!fix.has(j*3+i)?1:0),0))}
function paint(hot){
legend.innerHTML=counts().map((n,i)=>'<div class="leg '+(hot===i||hot===3?'hot':'')+'">'+names[i]+'<div class="bands">'+[0,1,2].map(j=>'<i class="'+(j>=3-n?'lost':'')+'"></i>').join('')+'</div><small>'+(!answers.slice(i*3,i*3+3).length?'A avaliar':n?n+(n===1?' alerta':' alertas'):answers.length>=i*3+3?'Firme':'Sem alertas')+'</small></div>').join('')
}
function animate(index,good,finish){
cancelAnimationFrame(frame)
const before=values.slice(),after=counts(),start=performance.now()
paint(index)
function step(now){
const t=reduce?1:Math.min(1,(now-start)/790),pulse=Math.sin(t*Math.PI),mix=t===1?1:1-Math.exp(-6*t)*Math.cos(t*7)
values=after.map((n,k)=>before[k]+(n-before[k])*mix-(good&&(index===k||index===3)?.29*pulse:0))
if(t<1||!finish)draw(values,index,pulse,good)
if(t<1)frame=requestAnimationFrame(step);else finish?.()
}
frame=requestAnimationFrame(step)
}
function render(key=false){
busy=false
root.dispatchEvent(new CustomEvent('dakza:answers',{detail:{respostas:answers.slice(),empresa:perguntou?empresa:''}}))
const n=answers.length,k=Math.floor(n/3)
paint(k)
draw(counts(),k,0,true)
if(n===10&&!perguntou){pergunta(key);return}
if(n===10){result();const r=qa.getBoundingClientRect();if(celular.matches||r.bottom>innerHeight&&r.top>innerHeight*.32)(celular.matches?quiz:qa).scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});if(key)qa.querySelector('h3').focus({preventScroll:true});return}
qa.className='qa';site.setState({diag:null})
const opts=choices
qa.innerHTML='<div class="qrow"><span>Pergunta <b>'+String(n+1).padStart(2,'0')+'</b> de 10</span>'+(n?'<button class="back">← Voltar</button>':'')+'</div><div class="tracks">'+questions.map((q,i)=>'<i class="'+(i<n?'done':i===n?'now':'')+'"></i>').join('')+'</div><div class="category">'+icon(k)+names[k]+'</div><h3 tabindex="-1">'+questions[n][0]+'</h3><div class="opts '+(n===9?'three':'')+'">'+opts.map((t,i)=>'<button class="opt">'+t+'</button>').join('')+'</div><div class="note">'+icon(0)+'<span>'+(n===9?'Esta resposta personaliza a recomendação final.':n&&answers[n-1]===0?questions[n-1][2]:'Pense nos últimos 30 dias e escolha o que mais se aproxima da sua rotina.')+'</span></div>'
if(key)qa.querySelector('h3').focus({preventScroll:true})
qa.querySelectorAll('.opt').forEach((b,i)=>b.onclick=e=>{
if(busy)return
busy=true;if(!answers.length)mede('diagnostico_inicio');answers.push(i);b.classList.add('chosen')
qa.querySelector('.note span').textContent=n===9?'Preparando seu diagnóstico…':(i?'O pilar de '+names[k]+' manteve a altura.':'O pilar de '+names[k]+' perdeu um nível de apoio.')
animate(k,i!==0,()=>render(e.detail===0))
})
if(n){qa.querySelector('.back').onclick=back;enquadra()}
}
function pergunta(key){
trazPdf().catch(()=>{})
qa.className='qa'
qa.innerHTML='<div class="qrow"><span>Última etapa</span><button class="back">← Voltar</button></div><div class="tracks">'+'<i class="done"></i>'.repeat(10)+'</div><h3 tabindex="-1" id="nomeTitulo">Qual é o nome da sua empresa?</h3><form class="nome"><input type="text" name="empresa" maxlength="60" autocomplete="organization" enterkeyhint="done" aria-labelledby="nomeTitulo" aria-describedby="nomeNota"><button class="action">Ver meu diagnóstico</button><button type="button" class="pula">Continuar sem o nome</button></form><div class="note" id="nomeNota">'+icon(0)+'<span>O nome aparece no seu PDF e na mensagem do WhatsApp.</span></div>'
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
fix.clear();perguntou=false;answers.pop();busy=true;animate(Math.floor(answers.length/3),false,()=>render())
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

function refaz(){fix.clear();perguntou=false;answers=[];values=[0,0,0];cancelAnimationFrame(frame);render();(celular.matches?quiz:root).scrollIntoView()}
root.addEventListener('dakza:restart',refaz)
function result(){
const ids=answers.flatMap((a,i)=>a===0?[i]:[]),left=ids.length-fix.size
const tip=answers[9]===0?questions[9][2]:'Compare os resultados por vendedor toda semana.'
const summary=!ids.length?'Os três pilares estão firmes.':left===0?'Mesa reequilibrada na simulação.':left===1?'1 ponto de atenção':left+' pontos de atenção'
qa.className='qa result'
qa.innerHTML=`
<div class="category">${icon(0)} Diagnóstico concluído</div>
<h3 tabindex="-1">Parabéns por concluir o diagnóstico!</h3>
<div class="summaryq">Para receber seu diagnóstico gratuito no WhatsApp, clique no botão abaixo. Seus pontos de atenção e as ações sugeridas já estarão na conversa. Toque em <b>Enviar</b> para compartilhar com a Dakza.</div>
<a class="action" href="${link(ids,tip)}">Quero resolver com a Dakza <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
<button class="pdfAgain">Baixar diagnóstico em PDF</button><div class="score">${fix.size&&left?'Simulação · ':''}${summary}</div>
${ids.length?'<div class="guide">Escolha uma ação para simular a melhora na mesa.</div>':''}
${ids.map(i=>'<button class="fix" aria-pressed="'+fix.has(i)+'">'+(fix.has(i)?questions[i][2]:questions[i][1])+'</button>').join('')}
${ids.length?'<button class="all">'+(left?'Simular todas as melhorias':'Ver diagnóstico original')+'</button>':''}
${ids.includes(9)?'':'<div class="foot"><b>Gestão</b> · '+tip+'</div>'}
<a class="see-os" data-pain="${ids.length?[1,0,0,0,3,3,1,1,2,2][ids[0]]:0}" href="#solucoes">Ver como o DAKZA OS pode ajudar ↓</a><div class="qrow"><button class="back">← Voltar</button><button class="reset">Refazer diagnóstico</button></div>`
setupReport(tip)
qa.querySelectorAll('.fix').forEach((b,j)=>b.onclick=()=>{let id=ids[j];fix.has(id)?fix.delete(id):fix.add(id);result();animate(Math.floor(id/3),fix.has(id));qa.querySelectorAll('.fix')[j].focus({preventScroll:true})})
if(ids.length)qa.querySelector('.all').onclick=()=>{fix=new Set(left?ids:[]);result();animate(3,!!left)}
qa.querySelector('.back').onclick=back
qa.querySelector('.reset').onclick=refaz
}
render()
})()
