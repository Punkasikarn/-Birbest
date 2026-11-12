const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const publicFile=name=>/^(?:index\.html|robots\.txt|sitemap\.xml|[\w-]+\.(?:js|css)|assets\/[\w ./&()+-]+\.(?:png|jpe?g|jfif|webp|gif|svg|woff2?|ttf|otf|mp4|webm|ico))$/i.test(name);
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function build(){
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'release-manifest.json'),'utf8'));
  if(!manifest.files?.length)throw Error('Empty release manifest');
  const names=new Set();
  for(const file of manifest.files){
    if(!publicFile(file.path)||file.path.split('/').includes('..')||names.has(file.path))throw Error('Invalid public entry: '+file.path);
    names.add(file.path);
    const input=path.join(root,file.path);
    if(fs.lstatSync(input).isSymbolicLink()||!fs.realpathSync(input).startsWith(root+path.sep))throw Error('Unsafe asset: '+file.path);
    if(digest(fs.readFileSync(input))!==file.sha256)throw Error('Release file changed: '+file.path);
  }
  const out=path.resolve(root,'dist');
  if(path.dirname(out)!==root || path.basename(out)!=='dist')throw Error('Invalid output directory');
  if(fs.existsSync(out)){
    if(fs.lstatSync(out).isSymbolicLink() || fs.realpathSync(out)!==out)throw Error('Unsafe output directory');
    fs.rmSync(out,{recursive:true,force:true});
  }
  fs.mkdirSync(out);
  for(const name of names){const dest=path.join(out,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,name),dest);}
  for(const name of names){
    if(!/\.(html|css|js)$/.test(name))continue;
    const text=fs.readFileSync(path.join(out,name),'utf8');
    for(const match of text.matchAll(/assets\/[A-Za-z0-9_./ -]+\.(?:webp|png|jpe?g|svg|woff2?)/g))if(!names.has(match[0]))throw Error('Missing release asset: '+match[0]);
    if(name==='index.html')for(const match of text.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))[^\"]*"/g))if(!names.has(match[1]))throw Error('Missing entry dependency: '+match[1]);
  }
  console.log(`Verified public build: ${names.size} manifest-checked files; internal documents excluded.`);
}
if(require.main===module)build();
module.exports={publicFile,build};
