import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync('public/'+name,'utf8')
const source=read('index.html')
 .replace(/<link rel="stylesheet" href="style\.css(?:\?[^"]*)?">/,()=>'<style>\n'+read('style.css')+'\n#phone{display:none}</style>')
 .replace(/<script src="zzz-data\.js(?:\?[^"]*)?"><\/script>/,()=>'<script>\n'+read('zzz-data.js')+'\n</script>')
 .replace(/<script src="app\.js(?:\?[^"]*)?"><\/script>/,()=>'<script>\n'+read('app.js')+'\n</script>')
writeFileSync('闪卡地带_在线CDN版.html',source)
console.log('已打包在线CDN单文件: 闪卡地带_在线CDN版.html ('+(Buffer.byteLength(source)/1024).toFixed(1)+' KB)')
