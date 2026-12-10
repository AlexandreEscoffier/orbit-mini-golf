const fs=require('fs'),html=fs.readFileSync('dist/index.html','utf8'),js=html.split('<script>')[1].split('</script>')[0];
new Function(js);
const between=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)));
const core='const pi=Math.PI;'+between('const maps=',"$('#number')").replace('moves=[];','')+'}\n'+between('function advance','function draw')+between('function validName', "$('#trophy')");
fs.writeFileSync('dist/server/index.js','const html='+JSON.stringify(html)+';\n'+core+fs.readFileSync('worker.mjs','utf8'));
