const fs=require('node:fs'),z=require('node:zlib'),dir='./out/wwwroot/_framework/', data={};
for(const name of fs.readdirSync(dir).filter(n=>/\.(wasm|js)$/.test(n))){
  data[name]=z.gzipSync(fs.readFileSync(dir+name),{level:6}).toString('base64');
}
function engine(data){
  async function unpack(name){
    const arr = typeof Uint8Array.fromBase64==='function'? Uint8Array.fromBase64(data[name]):Uint8Array.from(atob(data[name]),c=>c.charCodeAt(0));
    const stream = new Blob([arr]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(await new Response(stream).arrayBuffer(),{headers:{'Content-Type':name.endsWith('.js')?'text/javascript':'application/wasm'}});
  }
  async function start(){
    const modules={};
    for (const name in data) if (name.endsWith('.js')){
      let source=await (await unpack(name)).text();
      source=source.replaceAll('import.meta.url','"https://static.invalid/dotnet.js"');
      modules[name]=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    }
    const {dotnet}=await import(modules['dotnet.js']);
    const runtime=await dotnet.withResourceLoader((type,name)=>modules[name]||unpack(name)).create();
    return (await runtime.getAssemblyExports('Lab')).Lab;
  }
  self.dotnetSidecar=true;const task=start();
  self.onmessage=async({data:{src,input}})=>{
    try{const lab=await task;postMessage(await lab.Run(src,input||''))}
    catch(error){postMessage('fatal\n'+String(error)+' '+error.stack)}
  }
}
fs.writeFileSync('../assets/engine.js', 'window.makeWorker=()=>{ const url=URL.createObjectURL(new Blob(["("+'+engine.toString()+'.toString()+")(", '+JSON.stringify(JSON.stringify(data))+',")"],{type:"text/javascript"}));const worker=new Worker(url);setTimeout(()=>URL.revokeObjectURL(url),2000);return worker;};');





