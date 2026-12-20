import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import fs from 'node:fs'
import path from 'node:path'

const read=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const f=n=>Number(n.toFixed(3))
const signs=n=>n>0?'+'+n:String(n)
function pixelDiff(ref,cur,a,b,out){
 const png=file=>PNG.sync.read(fs.readFileSync(fs.existsSync(file+'-masked.png')?file+'-masked.png':file+'.png'))
 const first=png(ref), second=png(cur)
 const {width,height}=first
 const scale=width/parseInt(path.basename(ref))
 const diff=new PNG({width,height})
 let ignored=0
 for(const {x,y,right,bottom} of [...a.masks,...b.masks]){
   for(let row=Math.max(0,Math.floor(y*scale));row<Math.min(height,bottom*scale);row++){
     for(let col=Math.max(0,Math.floor(x*scale));col<Math.min(width,right*scale);col++){
       const i=(row*width+col)*4
       if(first.data[i+3])ignored++
       first.data.fill(0,i,i+4);second.data.fill(0,i,i+4)
     }
   }
 }
 const d=pixelmatch(first.data,second.data,diff.data,width,height,{threshold:.1})
 fs.writeFileSync(out,PNG.sync.write(diff))
 return width*height===ignored?'masked':f(d*100/(width*height-ignored))+'%'
}
export function compare(dir,refDir){
 fs.mkdirSync(dir+'/diff',{recursive:true})
 fs.mkdirSync(dir+'/reference',{recursive:true})
 for(const name of fs.readdirSync(refDir)){
   const to=dir+'/reference/'+name
   if(!fs.existsSync(to))fs.linkSync(path.join(refDir,name),to)
 }
 const table=[], deltas=[], scores=[]
 for (const file of fs.readdirSync(dir+'/local').filter(f=>f.endsWith('metrics.json'))){
   const width=file.split('-')[0]
   const ref=read(path.join(refDir,file)), cur=read(dir+'/local/'+file)
   for(const [stage,b] of Object.entries(cur)){
     const a=ref[stage]
     const id=width+'-'+stage
     if(!a?.nodes||!b.nodes){scores.push('| '+id+' | incomplete |');continue}
     if(fs.existsSync(dir+'/local/'+id+'.png')&&fs.existsSync(refDir+'/'+id+'.png')){
      const score=pixelDiff(refDir+'/'+id,dir+'/local/'+id,a,b,dir+'/diff/'+id+'.png')
      scores.push('| '+id+' | '+score+' |')
     }
     for(const [name,node] of Object.entries(b.nodes)){
      if(!a.nodes[name])continue
      for(const [prop,v] of Object.entries(node)){
       const old=a.nodes[name][prop]
       const delta=typeof v==='number'? f(v-old):v===old?'=':'changed'
       table.push('| '+[id,name,prop,old,v,typeof delta==='number'?signs(delta):delta].join(' | ')+' |')
       if(typeof delta==='number'&&Math.abs(delta)>.009)deltas.push({id,name,prop,delta})
      }
     }
   }
 }
 const top=deltas.sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta)).slice(0,10)
 const body=['# Visual comparison','', 'Same Chromium dimensions. CSS hides canvases for numerical comparisons and masks the union of photo and preview rectangles. Pixelmatch threshold 0.1. Videos are continuous per viewport. The reference folder links to the original round zero captures. These numbers include differences due to copy, scroll position and role cycling. A low pixel score alone does not establish a pass. See metrics JSON for animation timings and masks.', '', '## Ten largest raw numeric differences','',...top.map(({id,name,prop,delta},i)=>(i+1)+'. '+[id,name,prop,signs(delta)].join(' ')),'','## Pixel differences','','| Stage | Difference |','|---|---:|',...scores,'','## Measurements','','| Stage | Element | Property | Reference | Local | Delta |','|---|---|---|---|---|---|',...table]
 fs.writeFileSync(dir+'/report.md',body.join('\n')+'\n')
}
