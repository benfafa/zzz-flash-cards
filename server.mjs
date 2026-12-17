import http from 'node:http'
import {createReadStream} from 'node:fs'
import {readFile,stat} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const port=4197
const rootDir=path.dirname(fileURLToPath(import.meta.url))
const pubDir=path.join(rootDir,'public')
const cardsDir=path.join(pubDir,'cards')
const gachaDir=path.join(pubDir,'gacha')
const ip=Object.values(os.networkInterfaces()).flat().find(x=>x.family==='IPv4'&&/^(192\.168\.|10\.)/.test(x.address))?.address
const url='http://'+(ip||'127.0.0.1')+':'+port
console.log('在线CDN版已启动:',url)

const mime={
 '.html':'text/html; charset=utf-8',
 '.js':'text/javascript; charset=utf-8',
 '.css':'text/css; charset=utf-8',
 '.json':'application/json; charset=utf-8',
 '.svg':'image/svg+xml',
 '.jpg':'image/jpeg',
 '.jpeg':'image/jpeg',
 '.png':'image/png',
 '.webp':'image/webp',
 '.mp4':'video/mp4'
}

const gzCache=new Map()
http.createServer(async(req,res)=>{
 try{
  const rawPath=req.url.split('?')[0]
  const pubMap={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/style.css':'style.css','/zzz-data.js':'zzz-data.js','/sw.js':'sw.js','/manifest.json':'manifest.json','/icon.svg':'icon.svg'}
  if(pubMap[rawPath]){
   const name=pubMap[rawPath]
   const fp=path.join(pubDir,name)
   const buf=await readFile(fp)
   const ctype=mime[path.extname(name)]||'application/octet-stream'
   if((req.headers['accept-encoding']||'').includes('gzip')&&buf.length>1024){
    const key=name+':'+buf.length
    let gz=gzCache.get(key)
    if(!gz){gz=gzipSync(buf,{level:6});gzCache.set(key,gz)}
    res.writeHead(200,{'Content-Type':ctype,'Content-Encoding':'gzip','Content-Length':gz.length})
    return res.end(gz)
   }
   res.writeHead(200,{'Content-Type':ctype,'Content-Length':buf.length})
   return res.end(buf)
  }
  const decoded=decodeURIComponent(rawPath).replace(/^\/+/,'')
  if(decoded.startsWith('cards/')||decoded.startsWith('gacha/')){
   const full=path.resolve(pubDir,decoded)
   if(!full.startsWith(cardsDir+path.sep)&&!full.startsWith(gachaDir+path.sep))return res.writeHead(404).end()
   const info=await stat(full)
   if(!info.isFile())return res.writeHead(404).end()
   const ctype=mime[path.extname(full).toLowerCase()]||'application/octet-stream'
   const range=req.headers.range
   if(range&&ctype==='video/mp4'){
    const m=/bytes=(\d+)-(\d*)/.exec(range)
    const start=m?Number(m[1]):0
    const end=m&&m[2]?Math.min(Number(m[2]),info.size-1):info.size-1
    res.writeHead(206,{
     'Content-Range':`bytes ${start}-${end}/${info.size}`,
     'Accept-Ranges':'bytes',
     'Content-Length':end-start+1,
     'Content-Type':ctype
    })
    return createReadStream(full,{start,end}).pipe(res)
   }
   res.writeHead(200,{'Content-Type':ctype,'Content-Length':info.size,'Accept-Ranges':'bytes','Cache-Control':'public, max-age=31536000, immutable'})
   return createReadStream(full).pipe(res)
  }
  res.writeHead(404).end()
 }catch{
  res.writeHead(404).end()
 }
}).listen(port,'0.0.0.0')
