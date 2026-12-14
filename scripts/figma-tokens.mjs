// Exchange schema: names and modes map to Figma Variables. Aliases use stable names.
export function figmaExport(t){
 const color=v=>{
   if(v.startsWith('#')){
     const [r,g,b]=v.slice(1).match(/../g).map(c=>parseInt(c,16)/255);
     return {r,g,b,a:1};
   }
   const [r,g,b,a]=v.match(/[\d.]+/g).map(Number);
   return {r:r/255,g:g/255,b:b/255,a};
 };
 function typed(v){
   if(/^#|^rgba\(/.test(v))return {type:'COLOR',value:color(v)};
   if(/^[-\d.]+(px|rem|ms)?$/.test(v))return {type:'FLOAT',value:parseFloat(v)*(v.endsWith('rem')?16:1)};
   return {type:'STRING',value:v};
 }
 const primitives=Object.entries(t.primitive).map(([name,v])=>({name:'primitive/'+name,...typed(v)}));
 const variables=Object.keys(t.semantic.light).map(name=>({name:'semantic/'+name,type:typed(t.primitive[t.semantic.light[name]]).type,
   modes:Object.fromEntries(['light','dark'].map(mode=>[mode,{alias:'primitive/'+t.semantic[mode][name]}]))}));
 const extra=[];
 for(const category of ['typography','typeScale','spacing','breakpoints','motion','component']){
   for(const [name,v] of Object.entries(t[category]))extra.push({name:category+'/'+name,...typed(v)});
 }
 for(const [key,p] of Object.entries(t.accent)){
   for(const [name,ref] of Object.entries(p))if(!['label','key'].includes(name))extra.push({name:'accent/'+key+'/'+name,type:'COLOR',alias:'primitive/'+ref});
   extra.push({name:'accent/'+key+'/darkInk',type:'COLOR',alias:'primitive/'+t.darkInk[key]});
 }
 for(const [key,preset] of Object.entries(t.radius))extra.push({name:'radius/'+key,type:'FLOAT',value:preset.px});
 for(const [key,preset] of Object.entries(t.density))extra.push({name:'density/'+key,type:'FLOAT',value:preset.scale});
 return {schemaVersion:1,remBasePx:16,collections:{primitives,semantic:variables,foundation:extra}};
}
