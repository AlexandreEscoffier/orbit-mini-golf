const html="<!doctype html><html lang=\"fr\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Orbit Mini Golf · Les îles</title>\n<style>\n*{box-sizing:border-box}body{margin:0;color:#113e48;background:#0fa6bc;font:600 16px system-ui,sans-serif;overflow:hidden;user-select:none}canvas{position:absolute;touch-action:none;cursor:crosshair}header,nav,#panel,.stats,.brand,.row{display:flex;align-items:center}header{position:absolute;top:20px;left:3%;right:3%;justify-content:space-between;pointer-events:none}nav,.stats,#panel{pointer-events:auto;gap:10px}.brand{font:bold italic 33px/.88 Arial Black,Arial;letter-spacing:-2px;color:white;text-shadow:0 3px #067283;transform:skew(-6deg)}.brand small{display:block;color:#ffef83;font:1000 italic 14px Arial;letter-spacing:1.6px}.brand svg{margin-right:9px}button,.stats,#panel,dialog{background:#fffef1;border:0;border-radius:22px;box-shadow:0 5px 0 #064d6344,0 12px 25px #00445022;color:inherit}button{cursor:pointer;font:800 15px system-ui;padding:13px 19px;transition:transform .15s}button:hover{transform:translateY(-2px);background:white}button:active{transform:translateY(2px)}button:disabled{opacity:.6;cursor:default}.stats{padding:10px 24px;position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;gap:22px}.stats div+div{border-left:1px solid #d6e0d9;padding-left:22px}.stats b{display:block;font-size:20px;line-height:1.2}.stats span,label,.eyebrow{font-size:12px;letter-spacing:1.5px;font-weight:850;text-transform:uppercase;color:#437276}.stats div:not(:first-child){text-align:center}.icon{width:48px;height:48px;padding:0;font-size:23px;border-radius:50%}#panel{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);padding:16px 21px;gap:26px;border-radius:28px}label{display:block;flex:1}output{float:right;color:#14434a;font-size:15px;letter-spacing:0}input{display:block;width:clamp(170px,17vw,270px);margin:10px 0 0;accent-color:#008b75;cursor:pointer}#power{accent-color:#f1693b}.action{background:#ffcf47;color:#49370d;box-shadow:0 4px #e59b30;padding:14px 30px;font-size:18px;border-radius:17px}.action:hover{background:#ffdb69}dialog{padding:26px;width:min(460px,94vw);max-height:90dvh}dialog::backdrop{background:#06394788;backdrop-filter:blur(4px)}h2{font-size:30px;line-height:1.1;margin:8px 0 15px;letter-spacing:-1px}p{line-height:1.5;font-weight:500}.row{gap:10px;justify-content:center;flex-wrap:wrap}#list{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px}#list button{padding:12px 3px;background:#dff3e4;border-radius:16px;box-shadow:none;font-size:13px}#list button.current{background:#ffde77}#list b{display:block;font-size:24px}#list small{display:block;margin-top:5px;font-size:12px}#tip{position:absolute;bottom:126px;left:50%;transform:translateX(-50%);color:white;background:#005467b8;padding:7px 15px;border-radius:30px;white-space:nowrap;font-size:14px;pointer-events:none}#tip:empty{display:none}\n@media(max-width:850px){header{top:12px}.brand{font-size:25px}.brand small{font-size:11px}.brand svg{width:32px}.stats{top:60px;padding:8px 18px;gap:14px}.stats div+div{padding-left:14px}.stats b{font-size:17px}.stats span{font-size:11px}nav{gap:6px}nav button{padding:10px 13px}.icon{height:40px;width:40px}#panel{width:96%;gap:12px;bottom:12px;padding:14px}.action{padding:12px 16px}input{width:100%}#tip{bottom:105px;font-size:12px}label{letter-spacing:0;font-size:11px}output{font-size:13px}}\n@media(max-width:510px){output{float:none;display:block}#panel{gap:9px}#tip{bottom:114px}.action{font-size:16px}}\n@media(max-height:550px){.brand,#tip{display:none}.stats{position:static;transform:none;padding:4px 13px}header{top:5px}#panel{width:min(600px,95%);bottom:6px;padding:6px 12px}input{margin-top:3px}.action{padding:8px 15px}}\n#trophy{background:#ffdf75}#post{margin:12px 0}#pseudo{width:100%;border:1px solid #6bada3;border-radius:12px;padding:10px;font:16px system-ui;margin:6px 0}#send{margin-top:10px;padding:10px 16px;font-size:16px}.card{display:grid;grid-template-columns:repeat(9,1fr);row-gap:8px;margin-bottom:12px;background:#d9f1e7;border-radius:12px;padding:8px 0}.card div{flex:1;text-align:center;font-size:12px}.card b{display:block;font-size:17px}.note,#post small{font-size:14px;color:#365e60}#leaders{max-height:30dvh;overflow:auto}details{padding:9px;border-bottom:1px solid #c5dfd9}summary{cursor:pointer}details:first-child{background:#ffedac;border-radius:10px}#list button{overflow-wrap:anywhere}\n@media(max-width:1250px){#trophy span{display:none}#trophy{padding:11px 13px}}@media(min-width:851px) and (max-width:1040px){nav{gap:4px}.stats{gap:10px;padding:9px 13px}.stats div+div{padding-left:10px}.brand{font-size:26px}}@media(max-width:415px){.brand svg{display:none}nav button,#trophy{padding:9px}.icon{padding:0;width:35px;height:35px}}@media(max-height:550px) and (max-width:740px){.stats{gap:5px}.stats div+div{padding-left:5px}.stats b{font-size:13px}}\n</style></head><body>\n<canvas aria-label=\"Parcours de mini-golf\"></canvas>\n<header><div class=\"brand\"><svg width=\"48\" height=\"55\" viewBox=\"0 0 48 55\"><ellipse cx=\"22\" cy=\"43\" rx=\"21\" ry=\"8\" fill=\"#b9ef63\"/><ellipse cx=\"22\" cy=\"43\" rx=\"9\" ry=\"3\" fill=\"#114550\"/><path d=\"M22 43V3\" stroke=\"white\" stroke-width=\"4\"/><path fill=\"#ff6440\" d=\"M24 3L47 12 24 22Z\"/></svg><div>ORBIT<small>MINI GOLF</small></div></div>\n<div class=\"stats\"><div><span id=\"number\"></span><b id=\"name\"></b></div><div><span>Par</span><b id=\"par\"></b></div><div><span>Coups</span><b id=\"count\"></b></div></div>\n<nav><button id=\"trophy\" title=\"Classement\" aria-label=\"Classement\">🏆<span> Classement</span></button><button id=\"maps\">Parcours</button><button class=\"icon\" id=\"restart\" title=\"Rejouer ce trou\" aria-label=\"Rejouer ce trou\">↻</button><button class=\"icon\" id=\"help\" aria-label=\"Règles\">?</button></nav></header>\n<div id=\"tip\"></div><div id=\"panel\"><label>Angle <output id=\"deg\"></output><input id=\"angle\" type=\"range\" min=\"-180\" max=\"180\" step=\"1\" value=\"0\"></label><label>Puissance <output id=\"pct\"></output><input id=\"power\" type=\"range\" min=\"1\" max=\"100\" value=\"60\"></label><button class=\"action\" id=\"fire\">Tirer</button></div>\n<dialog><div class=\"eyebrow\" id=\"eyebrow\"></div><h2></h2><div id=\"content\"></div><div class=\"row\"></div></dialog>\n<script>\nconst $=s=>document.querySelector(s),cv=$('canvas'),c=cv.getContext('2d'),bg=document.createElement('canvas'),g=bg.getContext('2d'),pi=Math.PI,TAU=2*pi;\nconst maps=[\n['Port Docker',2,[\n'.......####.',\n'......######',\n'..#######O##',\n'.###########',\n'##S######...',\n'######......',\n'.####.......']],\n['Cap Kubernetes',3,[\n'....#######.',\n'....#####O##',\n'....########',\n'....###.....',\n'#######.....',\n'#S#####.....',\n'######......']],\n['Les conteneurs',3,[\n'.##########.',\n'####~~~#####',\n'#S##~~~##.##',\n'####...##.##',\n'.###########',\n'..###~~###O#',\n'...########.']],\n['Lagon des pods',4,[\n'.##########.',\n'############',\n'###......###',\n'#S#......#O#',\n'###......###',\n'#####~~#####',\n'.##########.']],\n['Docker Compose',5,[\n'###..#######',\n'#S#..#######',\n'###..##..###',\n'###..##..#O#',\n'###..##..###',\n'#######..###',\n'.######.....']],\n['Le registre',3,[\n'..####...##.',\n'.#########O#',\n'###..##..###',\n'###..~~..###',\n'###..##..###',\n'#S#########.',\n'.###...###..']],\n['Les volumes',4,[\n'...#######..',\n'####~##.####',\n'###..##..#O#',\n'#S#..##..###',\n'#######..###',\n'.###..######',\n'..#######...']],\n['Le cluster',6,[\n'############',\n'#S##########',\n'..........##',\n'..###O##..##',\n'..######..##',\n'..##......##',\n'..##########']],\n['Déploiement',5,[\n'#########..#',\n'##~#######O#',\n'##....##..##',\n'####..##..##',\n'..##..######',\n'#S##...##~~#',\n'####....####']] ,\n['Quai mobile',3,[\n'...###......',\n'..#####.....',\n'###########.',\n'#S#####.##O#',\n'#######.###.',\n'..#####.....',\n'...###......'],[[4.5,1,6,810]]],\n['Le sas',4,[\n'......#####.',\n'.....#####O#',\n'.....#######',\n'....####....',\n'########....',\n'#S######....',\n'#######.....'],[[3.5,4.55,6.45,660],[8.5,.55,2.45,720]]],\n['Double fret',4,[\n'..###..###..',\n'.##########.',\n'####~~######',\n'#S###..###O#',\n'#####..~####',\n'.##########.',\n'..###..###..'],[[3.5,.7,6.3,800],[8.5,.7,6.3,900]]],\n['Terminal B',5,[\n'############',\n'#S##########',\n'######...###',\n'.........###',\n'.#####...###',\n'.#O#########',\n'.###########'],[[5.5,.55,2.45,600],[6.5,5.48,6.52,640]]],\n['Le chenal',5,[\n'....#######.',\n'...###~~##O#',\n'...#########',\n'...###...###',\n'######...###',\n'#S####.#####',\n'####~~..###.'],[[3.5,1.6,6.35,790],[7.5,.55,2.45,590],[8.5,5.48,6.52,650]]],\n['Hub central',5,[\n'.####..####.',\n'#####..#####',\n'###.####.###',\n'#S#.####.#O#',\n'###.####.###',\n'#####..#####',\n'.####..####.'],[[3.5,.48,1.52,560],[5.5,2.5,4.5,630],[8.5,5.48,6.52,600]]],\n['Convoi',6,[\n'###..#######',\n'###..##~~#O#',\n'###########.',\n'########.###',\n'###..###.###',\n'#S#..#######',\n'###..#######'],[[1.5,.55,4.3,780],[3.5,2.48,3.52,550],[6.5,.6,6.4,720],[10.5,2.6,6.4,700]]],\n['Transbordement',6,[\n'######..####',\n'#S####..##O#',\n'...###..####',\n'...###..###.',\n'######..###.',\n'###~~######.',\n'###########.'],[[3.5,.6,6.4,790],[5.5,.65,6.35,710],[7.5,5.48,6.52,670],[9.5,.6,6.35,850]]],\n['Port final',8,[\n'########..##',\n'###~~###..##',\n'###...##..##',\n'###.####..##',\n'###.##....##',\n'#S#.#######O',\n'###.########'],[[1.5,.55,4.15,700],[3.5,.48,1.52,600],[6.5,.55,3.45,610],[8.5,5.48,6.52,570],[10.5,.55,6.4,890]]]\n\n];\nlet tick=0,origin,delay=0;\nfunction cargoAt([x,a,b,period],time,j){return a+(b-a)*(.5+.5*Math.sin(2*pi*((time%period)/period+j*.31)))}\nfunction blocked(b,time){\nlet gates=maps[index][3];if(!gates)return false;\nfor(let j=0;j<gates.length;j++){\nlet gate=gates[j],dx=Math.max(0,Math.abs(b.x-gate[0])-.46);\nif(dx>=rad)continue;\nlet dy=Math.max(0,Math.abs(b.y-cargoAt(gate,time,j))-.28);\nif(dx*dx+dy*dy<rad*rad)return true}\nreturn false}\nfunction cargoDraw(){(maps[index][3]||[]).forEach((gate,j)=>{\nlet [x,a,b]=gate,[p,q]=project(x,a),[r,s]=project(x,b),[cx,cy]=project(x,cargoAt(gate,tick,j)),u=unit;\nline(c,p,q,r,s,'#15595488',u*.1);line(c,p,q,r,s,'#fff5b5',u*.035);\nfor(let f of [0,1])oval(c,f?r:p,f?s:q,.08*u,.08*u,'#184853');\nc.save();c.translate(cx,cy);c.scale(u,u*.86);if(rot)c.rotate(-pi/2);\nc.fillStyle='#06374a55';c.fillRect(-.4,-.17,.92,.58);\nc.fillStyle='#592f26';c.fillRect(-.46,-.28,.92,.56);\nc.fillStyle=j%2?'#164b89':'#af341e';c.fillRect(-.45,-.26,.9,.51);\nc.fillStyle=j%2?'#2780d6':'#ff6238';c.fillRect(-.46,-.38,.92,.53);\nfor(let k=-.38;k<=.4;k+=.095)line(c,k,-.34,k,.11,'#172a4144',.03);\nfor(let k of [-.42,.42])line(c,k,-.35,k,.12,'#ffec93',.045);\nc.fillStyle='#103a50';c.fillRect(-.27,-.23,.54,.24);c.fillStyle='white';c.font='bold .17px Arial';c.textAlign='center';c.fillText('C'+(j+1),0,-.045);c.restore()})}\nlet nearby;let W,H,D,unit,ox,oy,rot,index=0,grid,edges,ball,hole,shots,state,drag,clock=0,bests=[],last=0,acc=0;\ntry{let b=JSON.parse(localStorage.orbitGolf||'[]');if(Array.isArray(b))bests=b}catch{}\nconst rad=.145,inside=(x,y)=>!!grid[y]?.[x]&&grid[y][x]!=='.',sand=(x,y)=>grid[Math.floor(y)]?.[Math.floor(x)]==='~';\nfunction load(i){tick=0;acc=0;moves=[];index=i;grid=maps[i][2];edges=[];shots=0;state='ready';drag=null;\nfor(let y=0;y<7;y++)for(let x=0;x<12;x++)if(inside(x,y)){\nlet p={x:x+.5,y:y+.5};if(grid[y][x]==='S')ball={...p,vx:0,vy:0};if(grid[y][x]==='O')hole=p;\nif(!inside(x,y-1))edges.push([x,y,x+1,y]);if(!inside(x,y+1))edges.push([x,y+1,x+1,y+1]);if(!inside(x-1,y))edges.push([x,y,x,y+1]);if(!inside(x+1,y))edges.push([x+1,y,x+1,y+1])}\nnearby=Array.from({length:84},(_,k)=>edges.filter(([x,y,X,Y])=>x<=k%12+1&&X>=k%12&&y<=Math.floor(k/12)+1&&Y>=Math.floor(k/12)));$('#number').textContent='Trou '+(i+1)+' / '+maps.length;$('#name').textContent=maps[i][0];$('#par').textContent=maps[i][1];$('#count').textContent=0;$('#power').value=60;$('#angle').value=0;settings();resize()}\nfunction project(x,y){return rot?[ox+y*unit,oy+(12-x)*unit*.86]:[ox+x*unit,oy+y*unit*.86]}\nfunction world(x,y){return rot?[12-(y-oy)/unit/.86,(x-ox)/unit]:[(x-ox)/unit,(y-oy)/unit/.86]}\nfunction oval(q,x,y,a,b,color){q.fillStyle=color;q.beginPath();q.ellipse(x,y,a,b,0,0,TAU);q.fill()}\nfunction line(q,x,y,a,b,color,w){q.strokeStyle=color;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(x,y);q.lineTo(a,b);q.stroke()}\nfunction grad(q,x,y,X,Y,...colors){let a=q.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}\nfunction resize(){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio);cv.style.width=W+'px';cv.style.height=H+'px';cv.width=bg.width=W*D;cv.height=bg.height=H*D;g.scale(D,D);c.scale(D,D);\nlet top=$('.stats').getBoundingClientRect().bottom+12,bottom=$('#panel').getBoundingClientRect().top-(H>550?46:6),h=bottom-top;rot=h>W*.95;unit=Math.max(9,Math.min(W/(rot?8:13.6),h/(rot?11.7:7.25)));ox=(W-unit*(rot?7:12))/2;oy=top+(h-unit*.86*(rot?12:7))/2;paint()}\nfunction paint(){\nlet u=unit,seed=823+index,r=()=>((seed=seed*16807%2147483647)/2147483647);\ng.fillStyle=grad(g,0,0,W*.6,H,'#086999','#119db8','#22c6c7','#0095b4');g.fillRect(0,0,W,H);\nfor(let i=0;i<Math.floor(W*H/1700);i++){let x=r()*W,y=r()*H;line(g,x,y,x+4+r()*22,y,'#b4ffff38',1+r()*2);if(i%6===0)line(g,x+6,y+4,x+14,y+4,'#afffff66',2)}\nfunction cell(x,y,pad,dy,col){let [a,b]=project(x+.5,y+.5);g.fillStyle=col;g.fillRect(a-u*.5-pad,b-u*.43-pad+dy,u+2*pad,.86*u+2*pad)}\nfor(let [pad,dy,col] of [[.45,.18,'#8bf7df30'],[.29,.19,'#95ffed55'],[.18,.29,'#05768eb0'],[.1,.24,'#935437'],[.1,.17,'#d58a48'],[.1,.08,'#fac475'],[.08,0,'#ffecac']])for(let y=0;y<7;y++)for(let x=0;x<12;x++)if(inside(x,y))cell(x,y,pad*u,dy*u,col);\nfor(let y=0;y<7;y++)for(let x=0;x<12;x++)if(inside(x,y)){\nlet beach=sand(x,y);cell(x,y,.5,0,beach?'#f4cf77':(x+y)%2?'#79c94b':'#87d655');\nfor(let i=0;i<22;i++){let [a,b]=project(x+r(),y+r());line(g,a,b,a+1,b-1,beach?'#bc7f3955':'#328e392f',1.2)}\n}\nfor(let [width,dy,col] of [[.21,.04,'#39844188'],[.185,0,'#96603a'],[.16,-.035,'#e8a860'],[.15,-.087,'#fff0bd'],[.09,-.09,'#ffda88']])for(let [x,y,a,b] of edges){let [A,B]=project(x,y),[C,E]=project(a,b);line(g,A,B+dy*u,C,E+dy*u,col,width*u)}\nfor(let [x,y] of edges){let [a,b]=project(x,y);oval(g,a,b-.09*u,.028*u,.022*u,'#b98649')}\nfunction palm(x,y,s){\ng.save();g.translate(x,y);g.scale(s,s);\noval(g,0,8,47,19,'#016c8577');oval(g,0,3,44,19,'#9b6445');oval(g,0,0,44,18,'#ffdc89');oval(g,0,-4,36,14,'#85bd40');\nfor(let i=0;i<8;i++){let a=r()*6.28;oval(g,Math.cos(a)*25,Math.sin(a)*9-7,8,7,i%2?'#278447':'#56a841')}\nfor(let i=0;i<11;i++){let a=-12*Math.sin(i*.22);line(g,a,-6-i*5,-12*Math.sin((i+1)*.22),-10-i*5,i%2?'#914c31':'#b96b33',8-i*.3)}\ng.translate(-10,-60);\nfor(let i=0;i<8;i++){g.rotate(pi/4);g.fillStyle=i%2?'#148251':'#0a724d';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(23,-22,46,9);g.quadraticCurveTo(15,14,0,0);g.fill();g.fillStyle=i%2?'#76cb41':'#45b75b';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(23,-22,46,9);g.quadraticCurveTo(26,-2,0,0);g.fill()}\noval(g,0,1,6,6,'#d78730');oval(g,8,4,5,5,'#ffbb3c');g.restore()}\nfunction freighter(x,y,s){\ng.save();g.translate(x,y-20*s);g.scale(s,s);\noval(g,0,20,66,9,'#efffff99');\ng.fillStyle='#153858';g.beginPath();g.moveTo(-61,0);g.lineTo(62,0);g.lineTo(45,21);g.lineTo(-49,21);g.fill();\nline(g,-47,19,44,19,'#ff6947',4);g.fillStyle='#fff9dc';g.fillRect(-53,-29,19,29);g.fillRect(-56,-30,25,5);g.fillStyle='#155073';g.fillRect(-51,-23,15,7);\nfor(let j=0;j<5;j++){let a=j%3*28-31,b=-18-Math.floor(j/3)*18;g.fillStyle=['#1382ea','#ee603c','#fabc34','#125fa8','#28b59f'][j];g.fillRect(a,b,27,17);for(let k=3;k<27;k+=5)line(g,a+k,b+2,a+k,b+14,'#08275055',2);line(g,a,b,a+26,b,'#ffffffaa',2)}\ng.fillStyle='white';g.font='bold 13px Arial';g.textAlign='center';g.fillText(index%2?'Kubernetes':'Docker',0,14);g.restore()}\nfunction stencil(x,y,s){\ng.save();g.translate(x,y);g.scale(s,s*.86);g.globalAlpha=.74;\nlet color=index%2?'#275ec7':'#087fc9';oval(g,0,0,1,1,color);\nif(index%2){g.strokeStyle='white';g.lineWidth=.09;g.beginPath();g.arc(0,0,.59,0,TAU);g.stroke();for(let i=0;i<7;i++){g.rotate(TAU/7);line(g,0,0,0,-.8,'white',.085)}oval(g,0,0,.155,.155,'white')}\nelse{g.fillStyle='white';for(let i=0;i<6;i++)g.fillRect(-.67+(i%3)*.455,-.46+Math.floor(i/3)*.35,.405,.3);line(g,-.62,.36,.62,.36,'white',.12);line(g,-.39,.55,.39,.55,'white',.1)}\ng.restore()}\nlet candidates=[];for(let j=0;j<7;j++)for(let k=0;k<12;k++)if(grid[j][k]==='#'){let p=project(k+.5,j+.5);candidates.push(p)}\nlet mark=candidates[Math.floor(candidates.length*.48)];stencil(...mark,u*.36);\nlet placed=[];for(let i=0;i<180&&placed.length<6;i++){let x=r()*W,y=110+r()*(H-210),s=u*(.009+r()*.006);if(placed.some(([a,b])=>Math.hypot(a-x,b-y)<u*2))continue;let [a,b]=world(x,y-38*s),ok=true;for(let m=0;m<7;m++)for(let n=0;n<12;n++)if(inside(n,m)&&Math.abs(n+.5-a)<1.65&&Math.abs(m+.5-b)<1.85)ok=false;if(ok){if(placed.length%2===0)freighter(x,y,s*.9);else palm(x,y,s);placed.push([x,y])}}\nlet [x,y]=project(hole.x,hole.y);oval(g,x,y+u*.025,u*.24,u*.205,'#b9ed69');oval(g,x,y,u*.23,u*.19,'#286940');oval(g,x,y+1,u*.185,u*.147,'#0c3034');\n}\nfunction manual(){let a=Number($('#angle').value)*pi/180;return {x:Math.cos(a),y:Math.sin(a),speed:Math.sqrt(+$('#power').value*.01*2*3.1*16)}}\nfunction settings(){let a=+$('#angle').value;$('#deg').textContent=(a>0?'+':'')+a+'°';$('#pct').textContent=$('#power').value+' %';let busy=state!=='ready';$('#fire').disabled=$('#angle').disabled=$('#power').disabled=busy;$('#tip').textContent=busy?'':index>=9?'Évite les conteneurs · Attends le bon moment':shots===0?'Vise le drapeau · Glisse pour tirer ou utilise les réglages':sand(ball.x,ball.y)?'Le sable ralentit la balle':''}\nfunction launch(){if(state!=='ready')return;origin={...ball};moves.push([+$('#angle').value,+$('#power').value,...(index>=9?[tick]:[])]);let a=manual();ball.vx=a.x*a.speed;ball.vy=a.y*a.speed;state='rolling';$('#count').textContent=++shots;settings()}\nfunction advance(b,dt){\nlet v=Math.hypot(b.vx,b.vy);if(v<.025)return 'stop';\nlet f=Math.max(0,1-(sand(b.x,b.y)?11:3.1)*dt/v);b.vx*=f;b.vy*=f;b.x+=b.vx*dt;b.y+=b.vy*dt;\nfor(let [x,y,X,Y] of nearby[Math.floor(b.y)*12+Math.floor(b.x)]||edges){let dx=b.x-Math.min(X,Math.max(x,b.x)),dy=b.y-Math.min(Y,Math.max(y,b.y)),d=dx*dx+dy*dy;if(d>=rad*rad||!d)continue;d=Math.sqrt(d);dx/=d;dy/=d;b.x+=dx*(rad-d);b.y+=dy*(rad-d);let n=dx*b.vx+dy*b.vy;if(n<0){b.vx-=1.77*n*dx;b.vy-=1.77*n*dy}}\nlet d=Math.hypot(b.x-hole.x,b.y-hole.y);if(d<.207&&v<5.4-d*8)return 'in';return 'move'}\nfunction draw(t){let dt=Math.min(.05,(t-last)/1000);last=t;clock+=dt;\nif(!dlg.open){acc+=dt;while(acc>=1/180){acc-=1/180;tick++;if(state!=='rolling')continue;let s=advance(ball,1/180);if(blocked(ball,tick)){ball={...origin};state='ready';settings();$('#tip').textContent='Conteneur touché ! Coup compté, balle replacée.';break}if(s==='stop'){state='ready';settings();break}if(s==='in'){state='won';ball={...hole};win();break}}}\nc.drawImage(bg,0,0,W,H);cargoDraw();let u=unit,[x,y]=project(ball.x,ball.y),[hx,hy]=project(hole.x,hole.y);\nline(c,hx,hy,hx+u*.48,hy+u*.21,'#18392e44',u*.06);line(c,hx,hy,hx,hy-u*1.14,'#124143',u*.066);line(c,hx-1,hy,hx-1,hy-u*1.14,'white',u*.035);\nc.fillStyle='#ff4936';c.beginPath();c.moveTo(hx,hy-u*1.14);c.lineTo(hx+u*(.58+.04*Math.sin(t*.004)),hy-u*.96);c.lineTo(hx,hy-u*.75);c.fill();oval(c,hx,hy-u*1.15,u*.05,u*.05,'#ffe068');\nif(state==='ready'){let a=manual(),b={...ball,vx:a.x*a.speed,vy:a.y*a.speed},dist=0;\nfor(let i=0;i<180;i++){let s=advance(b,1/180);if(blocked(b,tick+i+1))break;dist+=Math.hypot(b.vx,b.vy)/180;if(s!=='move'||dist>3.6)break;if(dist>.19){let [p,q]=project(b.x,b.y);if(Math.floor(dist/.21)!==Math.floor((dist-Math.hypot(b.vx,b.vy)/180)/.21))oval(c,p,q,u*.043,u*.043,'#ffffffed')}}\nc.strokeStyle='#ffffffbb';c.lineWidth=2;c.beginPath();c.ellipse(x,y,u*.28,u*.24,0,0,TAU);c.stroke()}\nif(state!=='won'){let r=rad*u;oval(c,x+r*.23,y+r*.25,r*1.15,r*.65,'#14543270');let a=c.createRadialGradient(x-.35*r,y-.95*r,0,x,y-.55*r,r);a.addColorStop(0,'white');a.addColorStop(.58,'#fff');a.addColorStop(1,'#afc8cf');oval(c,x,y-.55*r,r,r,a)}\nrequestAnimationFrame(draw)}\nconst dlg=$('dialog');\nfunction panel(title,sub,body,actions){$('#eyebrow').textContent=sub;$('h2').textContent=title;$('#content').innerHTML=body;$('.row').replaceChildren();actions.forEach(([text,fn],i)=>{let b=document.createElement('button');b.textContent=text;if(!i)b.className='action';b.onclick=()=>{dlg.close();fn()};$('.row').append(b)});if(!dlg.open)dlg.showModal()}\nlet round=Array(18).fill(null),moves=[],submitted='',pending=false;\ntry{let data=JSON.parse(localStorage.golfIslandRound);if([9,18].includes(data?.round?.length)&&data.round.every(h=>h===null||Array.isArray(h)&&h.length)){round=data.round.concat(Array(18-data.round.length).fill(null));submitted=data.round.length===18?data.submitted||'':''}}catch{}\nfunction save(){try{localStorage.golfIslandRound=JSON.stringify({round,submitted})}catch{}}\nfunction total(){return round.reduce((n,h)=>n+(h?.length||0),0)}\nfunction next(){return round.findIndex(h=>!h)}\nfunction newRound(){round=Array(18).fill(null);submitted='';save();load(0)}\nfunction back(){if(state==='won')load(next()<0?0:next())}\nfunction win(){if(state!=='won')return;bests[index]=Math.min(bests[index]||Infinity,shots);try{localStorage.orbitGolf=JSON.stringify(bests)}catch{}\nif(!round[index]){round[index]=moves.slice();save()}\nif(next()<0){league();return}\npanel(shots===1?'Trou en un !':shots<maps[index][1]?'Sous le par !':shots===maps[index][1]?'Dans le par !':'Bien joué !',maps[index][0],'<p>'+shots+' coup'+(shots>1?'s':'')+' · Par '+maps[index][1]+' · Record '+bests[index]+'</p><p>Partie en cours · '+round.filter(Boolean).length+'/18 trous · '+total()+' coups</p>',[['Trou suivant',()=>load(next())],['Classement',league],['Rejouer en entraînement',()=>load(index)]])}\nfunction choose(){panel('Les îles',round.filter(Boolean).length+' / 18 terminés · '+total()+' coups','<div id=\"list\">'+maps.map(([name,par],i)=>(i===9?'<strong style=\"grid-column:1/-1\">10 – 18 · Conteneurs mobiles</strong>':'')+'<button data-map=\"'+i+'\" class=\"'+(i===index?'current':'')+'\"><b>'+(i+1)+(round[i]?' ✓':'')+'</b>'+name+'<small>Par '+par+(bests[i]?' · ★ '+bests[i]:'')+'</small></button>').join('')+'</div><p class=\"note\">Le premier résultat de chaque trou compte pour la partie. Les essais suivants servent à l’entraînement. ★ Record sur cet appareil.</p>',[['Retour',back],['Classement',league]]);document.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>{dlg.close();load(+b.dataset.map)})}\nfunction restartRound(){panel('Nouvelle partie ?','18 trous','<p>La carte de score actuelle sera effacée. Les records publiés et personnels seront conservés.</p>',[['Recommencer',newRound],['Annuler',league]])}\nfunction league(){\nlet done=next()<0;\npanel('Classement', 'Top 50 · 18 trous · Le moins de coups gagne',\n'<div class=\"card\">'+round.map((h,i)=>'<div>'+(i+1)+'<b>'+(h?h.length:'–')+'</b></div>').join('')+'</div><strong>'+total()+' coups · '+round.filter(Boolean).length+'/18 trous</strong>'+\n(done&&!submitted?'<form id=\"post\"><label for=\"pseudo\">Ton pseudo</label><input id=\"pseudo\" maxlength=\"20\" required placeholder=\"Ex. Camille\" autocomplete=\"off\"><small>Ton pseudo et tes scores seront publics. Utilise un surnom.</small><button class=\"action\" id=\"send\">Publier mon score</button></form>':'')+\n'<p id=\"feedback\" role=\"status\" class=\"note\"></p><div id=\"leaders\"></div><p class=\"note\">Un seul record par pseudo, sans compte. Choisis un pseudo distinct pour éviter les doublons.</p>',\n[[done?'Nouvelle partie':'Retour au jeu',done?restartRound:back],['Actualiser',league],['Parcours',choose],...(done?[]:[['Nouvelle partie',restartRound]])]);\nlet msg=$('#feedback'),list=$('#leaders'),form=$('#post');\nmsg.textContent=submitted?'Score publié sous le pseudo '+submitted:done?'':'Termine les dix-huit trous pour publier ton total.';\nasync function refresh(){list.textContent='Chargement…';try{let res=await fetch('/scores',{cache:'no-store'});if(!res.ok)throw Error();let data=await res.json();list.replaceChildren();if(!data.length)list.textContent='Aucun score publié pour le moment.';\ndata.forEach(({name,total,holes},i)=>{let item=document.createElement('details'),head=document.createElement('summary'),detail=document.createElement('small');head.textContent=(i+1)+'.  '+name+' · '+total+' coups';detail.textContent='Trous 1 à 18   ·   '+holes.join(' / ');item.append(head,detail);list.append(item)})}catch{list.textContent='Classement indisponible. Réessaie dans un instant.'}}\nrefresh();\nif(form)form.onsubmit=async e=>{e.preventDefault();if(pending)return;let name=$('#pseudo').value.trim().normalize('NFC'),thisRound=round;\nif(!validName(name)){msg.textContent='Utilise 1 à 20 caractères en commençant par une lettre ou un chiffre.';return}\npending=true;let send=$('#send');send.disabled=true;msg.textContent='Vérification des tirs…';\ntry{let res=await fetch('/scores',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,round})});if(!res.ok)throw Error();let result=await res.json();if(round!==thisRound)return;submitted=name;save();form.remove();msg.textContent='Score enregistré · Record de '+name+' : '+result.best+' coups';refresh()}catch{msg.textContent='Envoi impossible. Ta partie est conservée sur cet appareil. Réessaie.'}finally{pending=false;send.disabled=false}}}\nfunction validName(name){return typeof name==='string'&&/^[\\p{L}\\p{N}][\\p{L}\\p{M}\\p{N} ._’-]{0,19}$/u.test(name)}\n$('#trophy').onclick=league;\ndlg.oncancel=e=>{if(state==='won'){e.preventDefault();dlg.close();back()}};\n$('#maps').onclick=choose;$('#restart').onclick=()=>load(index);\n$('#help').onclick=()=>panel('Comment jouer','Mini golf','<p>Fais glisser la souris ou le doigt vers ta cible et relâche. Plus le geste est long, plus la balle va loin.</p><p>Tu peux aussi cliquer sur la piste pour viser, régler la puissance puis appuyer sur Tirer. À 0°, tu vises vers la droite en paysage ou vers le haut en portrait.</p><p>À partir du trou 10, attends que les conteneurs dégagent la voie. Un contact annule le déplacement et compte un coup.</p><p>Utilise les rebonds sur le bois. Le sable freine la balle et un tir trop rapide peut passer au-dessus du trou. Termine chaque carte en un minimum de coups.</p>',[['Jouer',()=>{}]]);\n$('#angle').oninput=$('#power').oninput=settings;$('#fire').onclick=launch;\ncv.onpointerdown=e=>{if(state!=='ready'||e.button!==0||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};\nfunction aim(e){let [x,y]=world(e.clientX,e.clientY),[a,b]=world(drag.x,drag.y),len=Math.hypot(x-a,y-b),moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8;\nif(!moved){a=ball.x;b=ball.y}else $('#power').value=Math.min(100,Math.max(1,Math.round(len*25)));\n$('#angle').value=Math.round(Math.atan2(y-b,x-a)*180/pi);settings();return moved}\ncv.onpointermove=e=>{if(drag?.id===e.pointerId)aim(e)};\ncv.onpointerup=e=>{if(drag?.id!==e.pointerId)return;let fire=aim(e);drag=null;if(fire)launch()};\ncv.onpointercancel=()=>drag=null;onresize=resize;load(next()<0?0:next());if(next()<0)league();requestAnimationFrame(draw)\n</script></body></html>\n\n\n\n\r\n";
const pi=Math.PI;const maps=[
['Port Docker',2,[
'.......####.',
'......######',
'..#######O##',
'.###########',
'##S######...',
'######......',
'.####.......']],
['Cap Kubernetes',3,[
'....#######.',
'....#####O##',
'....########',
'....###.....',
'#######.....',
'#S#####.....',
'######......']],
['Les conteneurs',3,[
'.##########.',
'####~~~#####',
'#S##~~~##.##',
'####...##.##',
'.###########',
'..###~~###O#',
'...########.']],
['Lagon des pods',4,[
'.##########.',
'############',
'###......###',
'#S#......#O#',
'###......###',
'#####~~#####',
'.##########.']],
['Docker Compose',5,[
'###..#######',
'#S#..#######',
'###..##..###',
'###..##..#O#',
'###..##..###',
'#######..###',
'.######.....']],
['Le registre',3,[
'..####...##.',
'.#########O#',
'###..##..###',
'###..~~..###',
'###..##..###',
'#S#########.',
'.###...###..']],
['Les volumes',4,[
'...#######..',
'####~##.####',
'###..##..#O#',
'#S#..##..###',
'#######..###',
'.###..######',
'..#######...']],
['Le cluster',6,[
'############',
'#S##########',
'..........##',
'..###O##..##',
'..######..##',
'..##......##',
'..##########']],
['Déploiement',5,[
'#########..#',
'##~#######O#',
'##....##..##',
'####..##..##',
'..##..######',
'#S##...##~~#',
'####....####']] ,
['Quai mobile',3,[
'...###......',
'..#####.....',
'###########.',
'#S#####.##O#',
'#######.###.',
'..#####.....',
'...###......'],[[4.5,1,6,810]]],
['Le sas',4,[
'......#####.',
'.....#####O#',
'.....#######',
'....####....',
'########....',
'#S######....',
'#######.....'],[[3.5,4.55,6.45,660],[8.5,.55,2.45,720]]],
['Double fret',4,[
'..###..###..',
'.##########.',
'####~~######',
'#S###..###O#',
'#####..~####',
'.##########.',
'..###..###..'],[[3.5,.7,6.3,800],[8.5,.7,6.3,900]]],
['Terminal B',5,[
'############',
'#S##########',
'######...###',
'.........###',
'.#####...###',
'.#O#########',
'.###########'],[[5.5,.55,2.45,600],[6.5,5.48,6.52,640]]],
['Le chenal',5,[
'....#######.',
'...###~~##O#',
'...#########',
'...###...###',
'######...###',
'#S####.#####',
'####~~..###.'],[[3.5,1.6,6.35,790],[7.5,.55,2.45,590],[8.5,5.48,6.52,650]]],
['Hub central',5,[
'.####..####.',
'#####..#####',
'###.####.###',
'#S#.####.#O#',
'###.####.###',
'#####..#####',
'.####..####.'],[[3.5,.48,1.52,560],[5.5,2.5,4.5,630],[8.5,5.48,6.52,600]]],
['Convoi',6,[
'###..#######',
'###..##~~#O#',
'###########.',
'########.###',
'###..###.###',
'#S#..#######',
'###..#######'],[[1.5,.55,4.3,780],[3.5,2.48,3.52,550],[6.5,.6,6.4,720],[10.5,2.6,6.4,700]]],
['Transbordement',6,[
'######..####',
'#S####..##O#',
'...###..####',
'...###..###.',
'######..###.',
'###~~######.',
'###########.'],[[3.5,.6,6.4,790],[5.5,.65,6.35,710],[7.5,5.48,6.52,670],[9.5,.6,6.35,850]]],
['Port final',8,[
'########..##',
'###~~###..##',
'###...##..##',
'###.####..##',
'###.##....##',
'#S#.#######O',
'###.########'],[[1.5,.55,4.15,700],[3.5,.48,1.52,600],[6.5,.55,3.45,610],[8.5,5.48,6.52,570],[10.5,.55,6.4,890]]]

];
let tick=0,origin,delay=0;
function cargoAt([x,a,b,period],time,j){return a+(b-a)*(.5+.5*Math.sin(2*pi*((time%period)/period+j*.31)))}
function blocked(b,time){
let gates=maps[index][3];if(!gates)return false;
for(let j=0;j<gates.length;j++){
let gate=gates[j],dx=Math.max(0,Math.abs(b.x-gate[0])-.46);
if(dx>=rad)continue;
let dy=Math.max(0,Math.abs(b.y-cargoAt(gate,time,j))-.28);
if(dx*dx+dy*dy<rad*rad)return true}
return false}
function cargoDraw(){(maps[index][3]||[]).forEach((gate,j)=>{
let [x,a,b]=gate,[p,q]=project(x,a),[r,s]=project(x,b),[cx,cy]=project(x,cargoAt(gate,tick,j)),u=unit;
line(c,p,q,r,s,'#15595488',u*.1);line(c,p,q,r,s,'#fff5b5',u*.035);
for(let f of [0,1])oval(c,f?r:p,f?s:q,.08*u,.08*u,'#184853');
c.save();c.translate(cx,cy);c.scale(u,u*.86);if(rot)c.rotate(-pi/2);
c.fillStyle='#06374a55';c.fillRect(-.4,-.17,.92,.58);
c.fillStyle='#592f26';c.fillRect(-.46,-.28,.92,.56);
c.fillStyle=j%2?'#164b89':'#af341e';c.fillRect(-.45,-.26,.9,.51);
c.fillStyle=j%2?'#2780d6':'#ff6238';c.fillRect(-.46,-.38,.92,.53);
for(let k=-.38;k<=.4;k+=.095)line(c,k,-.34,k,.11,'#172a4144',.03);
for(let k of [-.42,.42])line(c,k,-.35,k,.12,'#ffec93',.045);
c.fillStyle='#103a50';c.fillRect(-.27,-.23,.54,.24);c.fillStyle='white';c.font='bold .17px Arial';c.textAlign='center';c.fillText('C'+(j+1),0,-.045);c.restore()})}
let nearby;let W,H,D,unit,ox,oy,rot,index=0,grid,edges,ball,hole,shots,state,drag,clock=0,bests=[],last=0,acc=0;
try{let b=JSON.parse(localStorage.orbitGolf||'[]');if(Array.isArray(b))bests=b}catch{}
const rad=.145,inside=(x,y)=>!!grid[y]?.[x]&&grid[y][x]!=='.',sand=(x,y)=>grid[Math.floor(y)]?.[Math.floor(x)]==='~';
function load(i){tick=0;acc=0;index=i;grid=maps[i][2];edges=[];shots=0;state='ready';drag=null;
for(let y=0;y<7;y++)for(let x=0;x<12;x++)if(inside(x,y)){
let p={x:x+.5,y:y+.5};if(grid[y][x]==='S')ball={...p,vx:0,vy:0};if(grid[y][x]==='O')hole=p;
if(!inside(x,y-1))edges.push([x,y,x+1,y]);if(!inside(x,y+1))edges.push([x,y+1,x+1,y+1]);if(!inside(x-1,y))edges.push([x,y,x,y+1]);if(!inside(x+1,y))edges.push([x+1,y,x+1,y+1])}
nearby=Array.from({length:84},(_,k)=>edges.filter(([x,y,X,Y])=>x<=k%12+1&&X>=k%12&&y<=Math.floor(k/12)+1&&Y>=Math.floor(k/12)));}
function advance(b,dt){
let v=Math.hypot(b.vx,b.vy);if(v<.025)return 'stop';
let f=Math.max(0,1-(sand(b.x,b.y)?11:3.1)*dt/v);b.vx*=f;b.vy*=f;b.x+=b.vx*dt;b.y+=b.vy*dt;
for(let [x,y,X,Y] of nearby[Math.floor(b.y)*12+Math.floor(b.x)]||edges){let dx=b.x-Math.min(X,Math.max(x,b.x)),dy=b.y-Math.min(Y,Math.max(y,b.y)),d=dx*dx+dy*dy;if(d>=rad*rad||!d)continue;d=Math.sqrt(d);dx/=d;dy/=d;b.x+=dx*(rad-d);b.y+=dy*(rad-d);let n=dx*b.vx+dy*b.vy;if(n<0){b.vx-=1.77*n*dx;b.vy-=1.77*n*dy}}
let d=Math.hypot(b.x-hole.x,b.y-hole.y);if(d<.207&&v<5.4-d*8)return 'in';return 'move'}
function validName(name){return typeof name==='string'&&/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._’-]{0,19}$/u.test(name)}
function validate(round){
if(!Array.isArray(round)||round.length!==18)return null;
let holes=[];
for(let i=0;i<18;i++){
let moves=round[i];if(!Array.isArray(moves)||!moves.length||moves.length>500)return null;
load(i);
for(let j=0;j<moves.length;j++){
let m=moves[j];if(!Array.isArray(m)||m.length!==(i<9?2:3)||i>=9&&(m[2]<0||m[2]>2147483647)||!m.every(Number.isInteger)||Math.abs(m[0])>180||m[1]<1||m[1]>100)return null;
let start={...ball},time=m[2]||0;let a=m[0]*pi/180,s=Math.sqrt(m[1]*.01*2*3.1*16);ball.vx=Math.cos(a)*s;ball.vy=Math.sin(a)*s;
let result;
do{result=advance(ball,1/180);if(blocked(ball,++time)){ball=start;result="hit"}}while(result==='move');
if((result==='in')!==(j===moves.length-1))return null
}holes.push(moves.length)}
return holes}
export default {async fetch(req,env){
const path=new URL(req.url).pathname,json=data=>Response.json(data,{headers:{'cache-control':'no-store'}}),bad=()=>new Response(null,{status:400});
if(path==='/')return new Response(html,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-cache'}});
if(path!=='/scores')return new Response(null,{status:404});
if(req.method==='GET'){
let {results}=await env.DB.prepare('SELECT name,total,holes FROM golf18 ORDER BY total ASC,id LIMIT 50').all();return json(results.map(r=>({...r,holes:JSON.parse(r.holes)})))}
if(req.method!=='POST'||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>60000)return bad();
let body=await req.json().catch(()=>null),name=typeof body?.name==='string'?body.name.trim().normalize('NFC'):'';
if(!validName(name))return bad();let holes=validate(body.round);if(!holes)return bad();
let total=holes.reduce((a,b)=>a+b,0),key=name.toLowerCase();
await env.DB.prepare('INSERT INTO golf18(handle,name,total,holes) VALUES(?,?,?,?) ON CONFLICT(handle) DO UPDATE SET name=excluded.name,total=excluded.total,holes=excluded.holes WHERE excluded.total<golf18.total').bind(key,name,total,JSON.stringify(holes)).run();
return json(await env.DB.prepare('SELECT total AS best FROM golf18 WHERE handle=?').bind(key).first())
}}
