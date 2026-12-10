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
