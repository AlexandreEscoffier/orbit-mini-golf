const vm=require('vm'),code=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
let ctx=new Proxy({},{get:()=>()=>({addColorStop(){}})}),el=()=>({style:{},getContext:()=>ctx,getBoundingClientRect:()=>({bottom:85,top:720})});
let env=vm.createContext({document:{querySelector:el,createElement:el},requestAnimationFrame(){},innerWidth:1350,innerHeight:840,devicePixelRatio:1,console});
new Function(...Object.keys(env),code+`let solutions=[];
for(let i=0;i<18;i++){
load(i);draw(100);let queue=[[ball,[]]],seen=new Set(),won=false;
while(queue.length&&!won){
let [start,path]=queue.shift(),key=Math.floor(start.x)+','+Math.floor(start.y);
if(seen.has(key))continue;seen.add(key);
for(let ang=0;ang<360&&!won;ang+=45){
for(let power=6;power<=44;power+=6){
let launchTime=(ang*11+power*7+path.length*103)%900,time=launchTime;let v=Math.sqrt(power*.992),b={...start,vx:v*Math.cos(ang*pi/180),vy:v*Math.sin(ang*pi/180)},s;
do{s=advance(b,1/180);if(blocked(b,++time)){s='hit';break}if(!inside(Math.floor(b.x),Math.floor(b.y)))throw Error('out')}while(s==='move');
if(s==='hit')continue;if(s==='in'){solutions.push(path.concat([[ang,power,launchTime]]).map(([a,p,t])=>[a>180?a-360:a,p,...(i>=9?[t]:[])]));won=true;break}
queue.push([b,path.concat([[ang,power,launchTime]])])
}}}
if(!won)throw Error('blocked '+i)
}
innerWidth=390;innerHeight=844;resize();draw(200);
console.log(JSON.stringify(solutions));`)(...Object.values(env))
