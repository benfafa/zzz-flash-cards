const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog')
const paths=[
'M13 2 4 14h7l-1 8 10-12h-8z',
'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',
'M4 20l4-1L21 6l-3-3L5 16zM14 7l3 3M3 5h5M5.5 2.5v5',
'M6 2h12v20H6zM11 18h2',
'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
'M7 3h12v17H7zM3 6v16h12',
'M6 4h12v16H6zM2 7v14h11M22 3v14',
'M3 12a9 9 0 1 0 3-6L3 9m0-5v5h5M12 7v6l4 2',
'M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M15 8h1',
'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z']
function icon(i){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'}
let audio,muted=localStorage.mute==='1',page=0,timer,uid=0
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)')
function chime(){
 if(muted||!window.AudioContext)return
 audio??=new AudioContext()
 audio.resume()
 ;[392,587,784,1175].forEach((f,i)=>{
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.085
 o.frequency.value=f;g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.0001,t+.44)
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.5)
 })
}
function notify(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',2600)}
function dialog(html,wide=false,label='闪卡与图鉴详情'){
 for(const [el] of cardStates){
  el.classList.remove('is-active')
  for(const p of CARD_PROPS)el.style.removeProperty('--'+p)
  el.style.transform=''
 }
 cardStates.clear()
 gyroScan=0
 modal.className=wide?'wide':''
 modal.setAttribute('aria-label',label)
 modal.innerHTML='<button class="close" aria-label="关闭" onclick="modal.close()">×</button>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclose=()=>{modal.innerHTML='';gyroScan=0}
if(!('closedBy' in HTMLDialogElement.prototype)){
 modal.addEventListener('click',e=>{
  if(e.target!==modal)return
  const r=modal.getBoundingClientRect()
  const inside=r.top<=e.clientY&&e.clientY<=r.top+r.height&&r.left<=e.clientX&&e.clientX<=r.left+r.width
  if(!inside)modal.close()
 })
}
$('#phone').innerHTML=icon(3)
$('#phone').onclick=()=>dialog('<h2>手机畅玩</h2><img src="/phone" width="210" alt="手机访问二维码"><p>手机和电脑连上同一个 Wi-Fi 后扫码打开。<br>所有绝区零角色、壁纸、动图和故事都能直接离线浏览。</p>')
$('#sound').innerHTML=icon(muted?5:4)
$('#sound').onclick=()=>{muted=!muted;localStorage.mute=+muted;$('#sound').innerHTML=icon(muted?5:4);notify(muted?'已静音':'音效已开启');chime()}
$('#help').onclick=()=>dialog('<h2>版权归属、开源与非盈利说明</h2><p style="text-align:left"><b>【重要声明】</b>本站仅为个人爱好开发的《绝区零》闪卡与图鉴欣赏小工具，<b>完全免费、无广告、坚决拒绝任何二创及商业盈利行为</b>。</p><p style="text-align:left">页面展示的所有角色立绘、意象影画、动图、动态壁纸及文本均直接引用自米哈游官方 Wiki CDN，全部著作权归 <b>上海米哈游网络科技股份有限公司（miHoYo / HoYoverse）</b> 所有。<br>官方来源：<a href="https://baike.mihoyo.com/zzz/wiki/" target="_blank" rel="noopener noreferrer" style="color:var(--lime)">绝区零官方 Wiki ↗</a><br>开源仓库（MIT）：<a href="https://github.com/benfafa/zzz-flash-cards" target="_blank" rel="noopener noreferrer" style="color:var(--lime)">github.com/benfafa/zzz-flash-cards ↗</a></p><p style="text-align:left"><b>怎么玩：</b>全站合并为一个大卡池，免费无限单抽/十连；点击任意闪卡可自动播放随机动作 GIF，并切换欣赏满好感动态壁纸、意象影画、角色故事与媒体资料，点击 ♥ 即可一键收藏。</p>')
const navIcons={0:0,1:1,3:10,2:2}
document.querySelectorAll('nav button').forEach(b=>{
 const p=+b.dataset.page
 b.innerHTML=icon(navIcons[p]??0)+b.innerHTML
 b.onclick=()=>show(p)
})

const colors=['#64eaff','#ef91ff','#e2ff38','#ff8254','#c2c4ff','#fff4a0']
const base=['冰蓝星轨','幻紫棱镜','极光闪电','熔岩星核','月光棱镜','鎏金闪电'].map((name,id)=>({id:'base_'+id,num:id+1,name,color:id,kind:'classic',skin:['ICE STAR','VIOLET','VOLT','SOLAR','MOON','GOLD'][id]}))
const zzzPools=Array.isArray(window.ZZZ_POOLS)?window.ZZZ_POOLS:[]
const zzzArchive=(Array.isArray(window.ZZZ_ARCHIVE)?window.ZZZ_ARCHIVE:[]).map(cat=>{
 if(cat.name==='06_好感壁纸'&&cat.groups.length===1){
  const byRole=new Map()
  for(const it of cat.groups[0].items){
   const role=it.n.replace(/(好感壁纸|动态壁纸)(_封面)?$/,'').replace(/_封面$/,'').trim()||it.n
   if(!byRole.has(role))byRole.set(role,[])
   byRole.get(role).push(it)
  }
  return {...cat,groups:[...byRole.entries()].map(([g,items])=>({g,items}))}
 }
 if(cat.name==='03_角色故事'&&cat.groups.length===1){
  return {...cat,groups:cat.groups[0].items.map(it=>({g:it.n,items:[it]}))}
 }
 return cat
})
const zzzTexts=window.ZZZ_TEXTS||{}
const zzzSourceUrls=window.ZZZ_SOURCE_URLS||{}
const sourceUrlOf=p=>zzzSourceUrls[p]||''
function guessExt(p,t){
 if(t==='txt')return '.txt'
 const m=/\.([a-z0-9]+)(?:[?#].*)?$/i.exec(p||'')
 return m?'.'+m[1].toLowerCase():(t==='video'?'.mp4':'.png')
}
function downloadMediaItem(it){
 if(!it||!it.p)return
 const fname=safeFileName(it.n||'zzz_media')+guessExt(it.p,it.t)
 if(it.t==='txt'){
  const txt=zzzTexts[it.p]||''
  downloadBlob(new Blob([txt],{type:'text/plain;charset=utf-8'}),fname)
  return notify('已下载文字档案到本地')
 }
 const src=sourceUrlOf(it.p)
 if(src){
  const a=document.createElement('a')
  a.href=src;a.target='_blank';a.rel='noopener noreferrer';a.download=fname
  document.body.append(a);a.click();a.remove()
  return notify('已直连 ZZZ Wiki 源站下载/打开（不占用本站带宽）')
 }
 const a=document.createElement('a')
 a.href=mediaUrl(it.p);a.download=fname
 document.body.append(a);a.click();a.remove()
 notify('已开始下载到本地')
}

// 给每张官方卡打上分类标记（方便卡册管理筛选）
for(const p of zzzPools){
 for(const c of p.cards){c.kind=p.id}
}

const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const prettyName=s=>String(s??'').replace(/^\d+_/,'').trim()||String(s??'')
function formatStoryHtml(raw){
 if(!raw)return '<p class="st-p">暂无文字内容</p>'
 const lines=String(raw).split(/\r?\n/)
 const out=[]
 for(const rawLine of lines){
  const line=rawLine.trim()
  if(!line)continue
  if(/^[=]{6,}$/.test(line))continue
  if(/^[-]{6,}$/.test(line)){out.push('<hr class="st-hr">');continue}
  if(line.startsWith('【')&&line.includes('】')&&out.length===0){
   out.push(`<h3 class="st-h1">${esc(line)}</h3>`)
  }else if(line.startsWith('■ ')){
   out.push(`<h4 class="st-h2">${esc(line.slice(2).trim())}</h4>`)
  }else if(line.startsWith('# ')){
   out.push(`<h3 class="st-h1">${esc(line.slice(2).trim())}</h3>`)
  }else{
   out.push(`<p class="st-p">${esc(line)}</p>`)
  }
 }
 return out.join('')
}
const mediaUrl=p=>{
 if(!p)return ''
 if(/^(blob:|data:|https?:)/.test(p))return p
 const u=p.split('/').map(encodeURIComponent).join('/')
 return p.startsWith('cards/')?u+'?v=2':u
}

let counts=JSON.parse(localStorage.counts||'{}')
let favs=JSON.parse(localStorage.favs||'{}')
let historyList=JSON.parse(localStorage.draws||'[]')
let albumFilter='all',albumRank='all',albumSearch=''
let wikiCatIdx=0,wikiGrpIdx=0,wikiSearch=''

/* === 2K 好感动态壁纸一键设为网站动态背景 === */
let liveBgUrl=localStorage.liveBg||''
let liveBgName=localStorage.liveBgName||''
function renderLiveBg(){
 const wrap=$('#liveBgWrap'),btn=$('#bgToggle')
 if(!wrap)return
 if(liveBgUrl){
  if(!wrap.querySelector('video')||wrap.dataset.src!==liveBgUrl){
   wrap.dataset.src=liveBgUrl
   wrap.innerHTML=`<video src="${mediaUrl(liveBgUrl)}" autoplay loop muted playsinline></video>`
  }
  wrap.classList.add('on')
  document.body.classList.add('has-live-bg')
  if(btn){btn.style.display='';btn.classList.add('on');btn.title=`当前动态背景：${liveBgName||'2K好感壁纸'}（点击关闭）`}
 }else{
  wrap.classList.remove('on')
  wrap.innerHTML=''
  delete wrap.dataset.src
  document.body.classList.remove('has-live-bg')
  if(btn){btn.style.display='none';btn.classList.remove('on')}
 }
 document.querySelectorAll('[data-bg-url]').forEach(el=>{
  const isThis=!!liveBgUrl&&liveBgUrl===el.dataset.bgUrl
  el.textContent=isThis?'✓ 已设为动态背景（点击取消）':'🌌 设为网站动态背景'
  el.classList.toggle('active',isThis)
 })
}
function toggleLiveBg(url,name=''){
 if(!url)return
 if(liveBgUrl===url)clearLiveBg()
 else setLiveBg(url,name)
}
function setLiveBg(url,name=''){
 if(!url)return
 liveBgUrl=url;liveBgName=name
 localStorage.liveBg=url;localStorage.liveBgName=name
 renderLiveBg()
 notify(`已将「${name||'2K好感壁纸'}」设为网站动态背景 🌌`)
}
function clearLiveBg(){
 liveBgUrl='';liveBgName=''
 localStorage.removeItem('liveBg');localStorage.removeItem('liveBgName')
 renderLiveBg()
 notify('已关闭动态壁纸背景')
}
if($('#bgToggle'))$('#bgToggle').onclick=clearLiveBg
renderLiveBg()

/* === 欧气统计计算与弹窗 === */
function calcLuckStats(){
 let total=0,s=0,a=0,b=0
 for(const c of all()){
  const cnt=counts[c.id]||0
  if(!cnt)continue
  total+=cnt
  const r=cardRank(c)
  if(r==='S')s+=cnt
  else if(r==='A')a+=cnt
  else b+=cnt
 }
 const sRate=total?(s*100/total):0
 let badge='新艾利都绳匠 · 蓄势待发'
 if(total>=10){
  if(sRate>=42)badge='✨ 传奇欧皇 · 黄金信号体质'
  else if(sRate>=35)badge='🔥 绝区零幸运星 · 金光常伴'
  else if(sRate>=28)badge='⚡ 稳定出货 · 绳网资深玩家'
  else badge='🛡️ 蓄力保底中 · 下一发必出金'
 }
 return {total,s,a,b,sRate,aRate:total?a*100/total:0,bRate:total?b*100/total:0,badge}
}
function openLuckStats(){
 const st=calcLuckStats()
 dialog(`
  <h2>📊 欧气统计面板</h2>
  <div class="luck-title-badge">${esc(st.badge)}</div>
  <div class="luck-cards">
   <div class="luck-box"><b>${st.total}</b><small>累计抽卡</small></div>
   <div class="luck-box s"><b>${st.s}</b><small>★ S 级 (${st.sRate.toFixed(1)}%)</small></div>
   <div class="luck-box a"><b>${st.a}</b><small>A 级 (${st.aRate.toFixed(1)}%)</small></div>
   <div class="luck-box b"><b>${st.b}</b><small>B 级 (${st.bRate.toFixed(1)}%)</small></div>
  </div>
  <div class="luck-bar">
   <i class="bs" style="width:${st.sRate}%"></i>
   <i class="ba" style="width:${st.aRate}%"></i>
   <i class="bb" style="width:${st.bRate}%"></i>
  </div>
  <p style="font-size:13px">本全能大池理论出金率约 34%（代理人 / 意象影画 / 2K 满好感动态壁纸均为 S 级）。</p>
  <div class="actions"><button class="secondary" onclick="modal.close()">关闭</button><button class="primary" onclick="modal.close();draw(10)">再来十连</button></div>
 `,false,'欧气统计面板')
}

/* === PWA Service Worker 注册 === */
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 navigator.serviceWorker.register('/sw.js').catch(()=>{})
}

const allCardMap=new Map()
let unifiedPool=[]
function rebuildPool(){
 allCardMap.clear()
 const zzzAll=zzzPools.flatMap(p=>p.cards)
 unifiedPool=zzzAll.length?zzzAll.slice():base.slice()
 unifiedPool.forEach(c=>allCardMap.set(String(c.id),c))
 base.forEach(c=>allCardMap.set(String(c.id),c))
}
rebuildPool()
const all=()=>unifiedPool
const find=id=>allCardMap.get(String(id))||allCardMap.get('base_'+id)

function isFav(id){return !!favs[String(id)]}
function toggleFav(id){
 const k=String(id)
 if(favs[k]){delete favs[k];notify('已取消收藏')}
 else{favs[k]=1;notify('已一键收藏 ♥')}
 localStorage.favs=JSON.stringify(favs)
 const favTotal=all().filter(c=>isFav(c.id)).length
 document.querySelectorAll('[data-fav-count]').forEach(el=>{el.textContent=favTotal})
 document.querySelectorAll(`[data-fav="${CSS.escape(k)}"]`).forEach(btn=>{
  const on=isFav(k)
  btn.classList.toggle('on',on)
  if(btn.classList.contains('fav-action')){
   btn.textContent=on?'♥ 已收藏':'♡ 一键收藏'
  }else{
   btn.textContent=on?'♥':'♡'
   btn.setAttribute('aria-label',on?'取消收藏':'一键收藏')
  }
 })
 if(page===1&&albumFilter==='fav')renderAlbumResults()
}

function art(n){
 const id='g'+uid++,d=['M50 2Q55 44 95 50Q56 55 50 98Q44 56 5 50Q45 43 50 2','M50 4 92 48 50 96 8 48Z M50 23 25 48 50 77 75 48Z','M52 6H83L56 40H78L18 96 39 57H17Z'][n%3]
 return `<span class="art"><span class="disc"></span><svg viewBox="0 0 100 100"><linearGradient id="${id}" x2=".45" y2="1"><stop stop-color="white"/><stop offset=".35" stop-color="var(--c)"/><stop offset=".49" stop-color="white"/><stop offset=".51" stop-color="#373843"/><stop offset=".62" stop-color="var(--c)"/><stop offset="1" stop-color="white"/></linearGradient><path d="${d}" fill="url(#${id})" fill-rule="evenodd" stroke="white" stroke-width=".8"/></svg></span>`
}
function cardRank(c){
 if(!c)return 'B'
 if(c.kind==='agents'||c.kind==='cinema'||c.video||c.kind==='custom')return 'S'
 if(c.kind==='wengines'||c.kind==='wallpapers'||(c.skin&&c.skin.includes('邦布')))return 'A'
 return 'B'
}
function playGachaSound(topRank,isTen){
 if(muted||!window.AudioContext)return []
 audio??=new AudioContext()
 audio.resume()
 const now=audio.currentTime,nodes=[]
 const tone=(freq,start,dur,type='triangle',vol=.06,endFreq=null)=>{
  const o=audio.createOscillator(),g=audio.createGain()
  o.type=type;o.frequency.setValueAtTime(freq,start)
  if(endFreq)o.frequency.exponentialRampToValueAtTime(endFreq,start+dur)
  g.gain.setValueAtTime(.0001,start)
  g.gain.linearRampToValueAtTime(vol,start+.015)
  g.gain.exponentialRampToValueAtTime(.0001,start+dur)
  o.connect(g).connect(audio.destination)
  o.start(start);o.stop(start+dur+.02)
  nodes.push(o)
 }
 // 1. 磁带卡扣 + 律动电音蓄力脉冲 (0s ~ 1.15s)
 const steps=isTen?10:4
 for(let i=0;i<steps;i++){
  const t=now+i*(isTen?.095:.16)
  tone(110+i*18,t,.09,'sawtooth',.032,160+i*25)
  tone(320+i*48,t+.02,.08,'triangle',.038)
 }
 // 2. 扫频上升充能
 tone(140,now,.95,'sawtooth',.025,topRank==='S'?880:(topRank==='A'?660:440))
 // 3. 爆发高潮和弦 (~1.25s)
 const bt=now+(isTen?1.22:.85)
 if(topRank==='S'){
  // S 级出金：重低音冲击 + 炫彩大调电音和弦 + 星光琶音
  tone(98,bt,.55,'sine',.14,48)
  ;[523.25,659.25,783.99,987.77,1046.5].forEach((f,i)=>tone(f,bt+i*.035,.75,'triangle',.055))
  ;[1318.5,1567.98,2093].forEach((f,i)=>tone(f,bt+.16+i*.06,.45,'sine',.045))
 }else if(topRank==='A'){
  // A 级出紫：赛博紫光和弦
  tone(110,bt,.4,'sine',.1,65)
  ;[440,554.37,659.25,880].forEach((f,i)=>tone(f,bt+i*.04,.55,'triangle',.05))
 }else{
  // B 级出蓝：清脆信号和弦
  ;[392,493.88,587.33,783.99].forEach((f,i)=>tone(f,bt+i*.045,.42,'sine',.045))
 }
 return nodes
}
function playGachaAnimation(result,onDone){
 const ranks=result.map(cardRank)
 const topRank=ranks.includes('S')?'S':(ranks.includes('A')?'A':'B')
 const mode=result.length>1?'10':'1'
 const vidUrl=`gacha/gacha_${mode}_${topRank}.mp4`

 const fx=document.createElement('div')
 fx.className='gacha-fx'
 fx.innerHTML=`
  <video class="gacha-video" src="${vidUrl}" playsinline autoplay ${muted?'muted':''}></video>
  <button type="button" class="gacha-skip">跳过</button>`
 document.body.append(fx)

 const vid=fx.querySelector('video')
 let finished=false
 function finish(){
  if(finished)return
  finished=true
  document.removeEventListener('keydown',onKey)
  try{vid.pause();vid.src=''}catch{}
  fx.remove()
  onDone()
 }
 function onKey(e){
  if(e.key==='Escape'||e.key===' '||e.key==='Enter'){e.preventDefault();finish()}
 }
 document.addEventListener('keydown',onKey)
 fx.querySelector('.gacha-skip').onclick=finish
 vid.onended=finish
 vid.onerror=()=>{chime();finish()}

 const p=vid.play()
 if(p&&typeof p.catch==='function'){
  p.catch(()=>{
   vid.muted=true
   vid.play().catch(finish)
  })
 }
}
const CARD_FX=[
 {id:'gold',name:'黑金烫金',badge:'GOLD'},
 {id:'holo',name:'星耀碎钻',badge:'HOLO'},
 {id:'cyber',name:'赛博扫描',badge:'CYBER'},
 {id:'prism',name:'极光棱镜',badge:'PRISM'},
 {id:'cosmos',name:'珠光泡泡',badge:'COSMOS'},
 {id:'foil',name:'暗蚀拉丝',badge:'FOIL'}
]
const KIND_FX_MAP={
 agents:'gold',
 cinema:'holo',
 wallpapers:'cyber',
 wengines:'prism',
 bangboo:'cosmos',
 enemies:'foil'
}
function cardFx(c,rank){
 if(c&&c.fx&&CARD_FX.some(x=>x.id===c.fx))return c.fx
 if(c&&c.kind&&KIND_FX_MAP[c.kind])return KIND_FX_MAP[c.kind]
 const r=rank||cardRank(c)
 return r==='S'?'gold':(r==='A'?'prism':'foil')
}
const KIND_LABELS={agents:'代理人',cinema:'意象影画',wallpapers:'壁纸',wengines:'音擎',enemies:'强敌',bangboo:'邦布',custom:'自制',classic:'典藏'}
const cardMetaCache=new Map()
function cardMeta(c,r,fx){
 const key=(c.id||c.name)+'|'+fx+'|'+(c.skin||'')
 if(cardMetaCache.has(key))return cardMetaCache.get(key)
 const fxObj=CARD_FX.find(x=>x.id===fx)||CARD_FX[0]
 let code='ZZZ'
 if(c.file||c.kind==='custom')code='CUSTOM'
 else if(c.num)code='NO.'+String(c.num).padStart(3,'0')
 else if(c.id&&/^[a-z]+_\d+$/i.test(c.id)){
  const [p,n]=c.id.split('_')
  code=p.toUpperCase()+'-'+String(n).padStart(3,'0')
 }
 const kindLabel=c.kind==='wallpapers'?(c.video?'好感动态':'官方壁纸'):(KIND_LABELS[c.kind]||'典藏')
 let sub=c.skin||'FLASH ZONE'
 if(c.kind==='agents'){
  const txt=zzzTexts['txt_story_'+c.name]||''
  const m=txt.match(/「([^」\n「]{5,34})」/)
  if(m)sub='「'+m[1]+'」'
 }else if(c.kind==='cinema'){
  const txt=zzzTexts['txt_cinema_'+(c.agent||c.name)]||''
  const numM=(c.skin||'').match(/(\d+)/)
  const lv=numM?Number(numM[1]):1
  const lvM=txt.match(new RegExp('LEVEL'+lv+'\\s*\\n([^|\\n]{2,18})'))
  if(lvM)sub=`影画 0${lv} · ${lvM[1].trim()}`
 }
 const chips=[`<em class="c-chip kind">${esc(kindLabel)}</em>`,`<em class="c-chip fx">${esc(fxObj.name)}</em>`]
 if(c.video)chips.push('<em class="c-chip live">2K LIVE</em>')
 else if(c.kind==='agents'&&zzzTexts['txt_story_'+c.name])chips.push('<em class="c-chip">档案</em>')
 const res={code,fxName:fxObj.name,sub,chips:chips.join('')}
 cardMetaCache.set(key,res)
 return res
}
function card(c,preview=false){
 const src=c.src?mediaUrl(c.src):''
 const r=cardRank(c)
 const fx=cardFx(c,r)
 const m=cardMeta(c,r,fx)
 return `<button type="button" class="card rank-${r} fx-${fx}" style="--c:${colors[(c.color||0)%colors.length]}" aria-label="${esc(c.name)}" ${preview?'':'data-card="'+esc(c.id)+'"'}><span class="face">${src?`<img class="face-bg" draggable="false" loading="lazy" alt="" aria-hidden="true" src="${src}"><img class="face-main" draggable="false" loading="lazy" alt="" src="${src}">`:art(c.color||0)}</span><span class="holo-shine" aria-hidden="true"></span><span class="holo-sparkle" aria-hidden="true"></span><span class="holo-glare" aria-hidden="true"></span><span class="top"><span class="code">${esc(m.code)}</span></span><span class="bottom"><span class="bottom-info"><span class="card-chips">${m.chips}</span><b>${esc(c.name)}</b><small>${esc(m.sub)}</small></span><i></i></span></button>`
}

/* === 物理阻尼 3D 全息闪卡交互引擎 v2（帧率无关阻尼 / 弹簧按压 / 陀螺仪 / 空闲 0 占用） === */
const cardStates=new Map()
let cardRaf=0,lastTick=0,rectEpoch=0
const CARD_PROPS=['mx','my','px','py','bgx','bgy','rx','ry','hyp','o','ang']
addEventListener('scroll',()=>{rectEpoch++},{passive:true,capture:true})
addEventListener('resize',()=>{rectEpoch++},{passive:true})
function ensureCardState(el){
 let st=cardStates.get(el)
 if(!st){
  st={px:50,py:50,tpx:50,tpy:50,rx:0,ry:0,trx:0,try:0,o:0,to:0,sc:1,tsc:1,vs:0,press:false,active:false,gyroAt:0,rect:null,epoch:-1}
  cardStates.set(el,st)
 }
 return st
}
function cardRect(el,st){
 if(!st.rect||st.epoch!==rectEpoch){st.rect=el.getBoundingClientRect();st.epoch=rectEpoch}
 return st.rect
}
function tickCards(now){
 cardRaf=0
 const dt=Math.min(50,lastTick?Math.max(1,now-lastTick):16.67)
 lastTick=now
 // 帧率无关：以 60fps 下每帧 18% 为基准换算
 const k=1-Math.pow(1-.18,dt/16.67)
 // 弹簧子步积分（单步 <= 8ms），任何掉帧/卡顿下绝对数值稳定
 const steps=Math.max(1,Math.ceil(dt/8))
 const sub=(dt/1000)/steps
 for(const [el,st] of cardStates){
  if(!el.isConnected){cardStates.delete(el);continue}
  const gyroLive=now-st.gyroAt<600
  st.px+=(st.tpx-st.px)*k
  st.py+=(st.tpy-st.py)*k
  st.rx+=(st.trx-st.rx)*k
  st.ry+=(st.try-st.ry)*k
  st.o+=(st.to-st.o)*k
  const target=st.press?.965:st.tsc
  for(let i=0;i<steps;i++){
   st.vs+=((target-st.sc)*360-st.vs*28)*sub
   st.sc+=st.vs*sub
  }
  if(!Number.isFinite(st.sc)||!Number.isFinite(st.vs)){st.sc=target;st.vs=0}
  else st.sc=Math.max(.9,Math.min(1.12,st.sc))

  const dx=(st.px-50)/50,dy=(st.py-50)/50
  const hyp=Math.min(1,Math.hypot(dx,dy))
  const sty=el.style
  sty.setProperty('--mx',st.px.toFixed(2)+'%')
  sty.setProperty('--my',st.py.toFixed(2)+'%')
  sty.setProperty('--px',st.px.toFixed(2))
  sty.setProperty('--py',st.py.toFixed(2))
  sty.setProperty('--bgx',(50+(st.px-50)*.72).toFixed(2)+'%')
  sty.setProperty('--bgy',(50+(st.py-50)*.72).toFixed(2)+'%')
  sty.setProperty('--rx',st.rx.toFixed(2)+'deg')
  sty.setProperty('--ry',st.ry.toFixed(2)+'deg')
  sty.setProperty('--hyp',hyp.toFixed(3))
  sty.setProperty('--o',st.o.toFixed(3))
  sty.setProperty('--ang',(130+dx*58-dy*28).toFixed(1)+'deg')
  sty.transform=`perspective(900px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) scale3d(${st.sc.toFixed(4)},${st.sc.toFixed(4)},1)`

  if(!st.active&&!gyroLive&&!st.press&&el.classList.contains('is-active'))el.classList.remove('is-active')
  const settled=!st.active&&!gyroLive&&!st.press
   &&Math.abs(st.tpx-st.px)<.12&&Math.abs(st.tpy-st.py)<.12
   &&Math.abs(st.rx)<.08&&Math.abs(st.ry)<.08
   &&Math.abs(st.o)<.01&&Math.abs(st.sc-1)<.002&&Math.abs(st.vs)<.01
  if(settled){
   for(const p of CARD_PROPS)sty.removeProperty('--'+p)
   sty.transform=''
   cardStates.delete(el)
  }
 }
 if(cardStates.size)cardRaf=requestAnimationFrame(tickCards)
 else lastTick=0
}
function startCardLoop(){if(!cardRaf)cardRaf=requestAnimationFrame(tickCards)}
function aimCard(st,nx,ny,o,sc,tilt=1){
 st.tpx=nx*100
 st.tpy=ny*100
 st.trx=(.5-ny)*28*tilt
 st.try=(nx-.5)*30*tilt
 st.to=o
 st.tsc=sc
}
function updateCardPointer(el,clientX,clientY){
 if(reducedMotion.matches)return
 const st=ensureCardState(el)
 const r=cardRect(el,st)
 if(!r.width||!r.height)return
 const nx=Math.max(0,Math.min(1,(clientX-r.left)/r.width))
 const ny=Math.max(0,Math.min(1,(clientY-r.top)/r.height))
 st.active=true
 aimCard(st,nx,ny,1,1.032)
 el.classList.add('is-active')
 startCardLoop()
}
function releaseCard(el){
 if(!el)return
 const st=cardStates.get(el)
 if(!st){el.classList.remove('is-active');return}
 st.active=false
 st.press=false
 aimCard(st,.5,.5,0,1)
 startCardLoop()
}
document.addEventListener('pointermove',e=>{
 const el=e.target.closest('.card')
 if(!el)return
 updateCardPointer(el,e.clientX,e.clientY)
},{passive:true})
document.addEventListener('pointerover',e=>{
 const el=e.target.closest('.card')
 if(el){const st=cardStates.get(el);if(st&&!st.active)st.rect=null}
},{passive:true})
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.card')
 if(!el||reducedMotion.matches||e.target.closest('.fav-btn'))return
 const st=ensureCardState(el)
 st.press=true
 updateCardPointer(el,e.clientX,e.clientY)
},{passive:true})
function unpress(e){
 const el=e.target.closest&&e.target.closest('.card')
 for(const [c,st] of cardStates){
  if(!st.press)continue
  st.press=false
  st.vs+=1.6 // 松手时给一点向上的弹性速度
  if(e.pointerType!=='mouse'&&c!==el)releaseCard(c)
 }
 if(el&&e.pointerType!=='mouse')setTimeout(()=>releaseCard(el),220)
 startCardLoop()
}
document.addEventListener('pointerup',unpress,{passive:true})
function reset(e){
 const el=e.target.closest('.card')
 if(el&&!el.contains(e.relatedTarget))releaseCard(el)
}
document.addEventListener('pointerout',reset)
document.addEventListener('pointercancel',reset)

/* === 手机陀螺仪：倾斜手机让首页 / 单抽大卡跟随反光（带万向锁保护，详情页不自动抖动） === */
const coarse=window.matchMedia('(pointer: coarse)')
let gyroOn=false,gyroBase=null,gyroAsked=false,gyroCards=[],gyroScan=0,gyroSmX=.5,gyroSmY=.5
function onTilt(e){
 if(reducedMotion.matches||document.hidden||e.beta==null||e.gamma==null)return
 const now=performance.now()
 if(now-gyroScan>400){
  // 弹窗打开时只驱动单抽大卡，绝不穿透驱动底层 .stage 或详情页卡片（避免高刷屏合成层闪烁）
  gyroCards=modal.open?[...modal.querySelectorAll('.single .card')]:[...document.querySelectorAll('.stage .card')]
  gyroScan=now
 }
 if(!gyroCards.length)return
 const portrait=(screen.orientation?.angle??window.orientation??0)%180===0
 let b=portrait?e.beta:e.gamma, g=portrait?e.gamma:-e.beta
 if(gyroBase==null)gyroBase=b
 gyroBase+=(b-gyroBase)*.02
 // 万向锁保护：竖直握持接近 80°~90° 时平滑衰减 gamma，防止 -90°/+90° 跳变抽搐
 const gWeight=Math.max(0,Math.min(1,(85-Math.abs(b))/25))
 const rawX=Math.max(0,Math.min(1,.5+(g*gWeight)/52))
 const rawY=Math.max(0,Math.min(1,.5+(b-gyroBase)/42))
 gyroSmX+=(rawX-gyroSmX)*.18
 gyroSmY+=(rawY-gyroSmY)*.18
 const strength=Math.min(1,Math.hypot(gyroSmX-.5,gyroSmY-.5)*2.8)
 if(strength<.04)return
 for(const el of gyroCards){
  const st=ensureCardState(el)
  if(st.active||st.press)continue
  st.gyroAt=now
  aimCard(st,gyroSmX,gyroSmY,.25+strength*.55,1,.55)
  el.classList.add('is-active')
 }
 startCardLoop()
}
function enableGyro(){
 if(gyroOn||!coarse.matches||!('DeviceOrientationEvent' in window))return
 const go=()=>{gyroOn=true;addEventListener('deviceorientation',onTilt,{passive:true})}
 if(typeof DeviceOrientationEvent.requestPermission==='function'){
  if(gyroAsked)return
  gyroAsked=true
  DeviceOrientationEvent.requestPermission().then(s=>{if(s==='granted')go()}).catch(()=>{})
 }else go()
}
// iOS 需要用户手势触发授权：首次点击页面时申请；安卓直接开启
if(coarse.matches){
 if(typeof window.DeviceOrientationEvent?.requestPermission==='function')document.addEventListener('click',enableGyro,{once:true,capture:true})
 else enableGyro()
}

/* === 全屏媒体灯箱（图片缩放 / MP4播放 / 大字故事 / 左右翻页，严格限定当前列表不越界） === */
function openLightbox(items,startIdx,parentEl=modal,onClose=null){
 if(!items.length)return
 parentEl.querySelectorAll(':scope > .viewer').forEach(v=>v.remove())
 let idx=Math.max(0,Math.min(startIdx,items.length-1))
 const view=document.createElement('div')
 view.className='viewer'
 parentEl.append(view)
 function go(step){
  const next=idx+step
  if(next<0||next>=items.length)return
  idx=next
  render()
 }
 function render(){
  const it=items[idx]
  const url=mediaUrl(it.p)
  let body=''
  if(it.t==='video'){
   body=`<video src="${url}" controls ${reducedMotion.matches?'':'autoplay'} loop playsinline></video>`
  }else if(it.t==='txt'){
   body=`<div class="story-paper" style="margin:auto;width:min(860px,94vw)">${formatStoryHtml(zzzTexts[it.p]||'')}</div>`
  }else{
   body=`<img alt="${esc(prettyName(it.n))}" src="${url}">`
  }
  const dlLabel=it.t==='txt'?'⬇ 下载文本':(sourceUrlOf(it.p)?'⬇ 源站下载':'⬇ 下载')
  view.innerHTML=`
   <div class="viewer-nav">
    <button class="sub" id="lbPrev" ${items.length<=1?'style="display:none"':''} ${idx<=0?'disabled':''}>◀ 上一个</button>
    <button class="sub lb-dl" id="lbDl">${dlLabel}</button>
    <button class="sub" id="lbClose">✕ 关闭</button>
    <button class="sub" id="lbNext" ${items.length<=1?'style="display:none"':''} ${idx>=items.length-1?'disabled':''}>下一个 ▶</button>
   </div>
   <div>${body}</div>
   <p>${esc(prettyName(it.n))} ${items.length>1?`(${idx+1} / ${items.length})`:''}</p>`
  const img=view.querySelector('img')
  if(img){
   const updateInfo=()=>{view.querySelector('p').textContent=`${prettyName(it.n)} · ${img.naturalWidth} × ${img.naturalHeight} · 点击${img.classList.contains('full')?'适应屏幕':'放大原图'}${items.length>1?` (${idx+1}/${items.length})`:''}`}
   img.onload=updateInfo
   img.onclick=()=>{img.classList.toggle('full');updateInfo()}
  }
  view.querySelector('#lbDl').onclick=()=>downloadMediaItem(it)
  view.querySelector('#lbClose').onclick=cleanup
  if(items.length>1){
   view.querySelector('#lbPrev').onclick=()=>go(-1)
   view.querySelector('#lbNext').onclick=()=>go(1)
  }
 }
 function onKey(e){
  if(!view.isConnected)return document.removeEventListener('keydown',onKey)
  if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}
  else if(e.key==='ArrowRight'){e.preventDefault();go(1)}
  else if(e.key==='Escape'){e.preventDefault();cleanup()}
 }
 function cleanup(){
  document.removeEventListener('keydown',onKey)
  view.remove()
  if(onClose)onClose()
 }
 document.addEventListener('keydown',onKey)
 render()
}

/* === 归档检索助手：把某张闪卡关联的全部动图/影画/满好感/故事/媒体资料聚合出来 === */
function findArchiveItems(catName,prefixName){
 const cat=zzzArchive.find(c=>c.name===catName)
 if(!cat||!prefixName)return []
 const out=[]
 for(const g of cat.groups){
  if(g.g===prefixName||g.g.startsWith(prefixName+'/'))out.push(...g.items)
 }
 return out
}
function findTrustVideo(name){
 if(!name)return ''
 const cat=zzzArchive.find(c=>c.name==='06_好感壁纸')
 if(!cat)return ''
 const vids=cat.groups.flatMap(g=>g.items).filter(it=>it.t==='video')
 const exact=vids.find(it=>it.n.replace(/好感壁纸|动态壁纸/g,'').trim()===name)
 if(exact)return exact.p
 const fuzzy=vids.find(it=>{
  const base=it.n.replace(/好感壁纸|动态壁纸/g,'').trim()
  return base&&(base.includes(name)||name.includes(base))
 })
 return fuzzy?fuzzy.p:''
}
function collectCardDetail(c){
 let agentName=c.agent||''
 if(!agentName){
  const showCat=zzzArchive.find(x=>x.name==='02_角色展示')
  if(showCat&&showCat.groups.some(g=>g.g===c.name||g.g.startsWith(c.name+'/')))agentName=c.name
 }

 const cinemaAll=agentName?findArchiveItems('01_意象影画',agentName):[]
 const cinemaImgs=cinemaAll.filter(it=>it.t==='img')
 const cinemaTxt=cinemaAll.find(it=>it.t==='txt')

 const showcaseAll=agentName?findArchiveItems('02_角色展示',agentName):[]
 const mediaAll=agentName?findArchiveItems('04_媒体资料',agentName):[]
 const storyCat=zzzArchive.find(x=>x.name==='03_角色故事')
 const storyItem=agentName?storyCat?.groups.flatMap(g=>g.items).find(it=>it.n===agentName):null
 const trustVideo=c.video||(agentName?findTrustVideo(agentName):'')

 // 非代理人卡片（音擎、敌人、邦布等专属目录）的关联资源；排除壁纸合集/驱动盘/录像带等多人共享目录
 const isSharedDir=c.cat==='05_壁纸收录'||c.grp==='驱动盘'||c.grp==='录像带'
 const groupItems=(!agentName&&c.cat&&c.grp&&!isSharedDir)?findArchiveItems(c.cat,c.grp):[]

 // 汇总所有相关 GIF（优先角色展示/技能动作，其次媒体资料/道具动图）
 const gifs=[...showcaseAll,...mediaAll,...groupItems].filter(it=>it.t==='img'&&it.p.toLowerCase().endsWith('.gif'))
 const displayMedia=agentName?showcaseAll:groupItems

 return {agentName,cinemaImgs,cinemaTxt,showcaseAll,mediaAll,storyItem,trustVideo,groupItems,gifs,displayMedia}
}

function thumbUrl(p){
 const u=mediaUrl(p)
 if(/^https:\/\/act-upload\.mihoyo\.com\/.+\.(png|jpg|jpeg|webp)$/i.test(u)){
  return u+'?x-oss-process=image/resize,w_480/quality,q_80'
 }
 return u
}
function renderMediaCard(it,idx){
 const dlTip=it.t==='txt'?'下载文字档案':(sourceUrlOf(it.p)?'从 ZZZ Wiki 源站下载':'下载到本地')
 const dlBtn=`<button type="button" class="mcard-dl" data-dl-path="${esc(it.p)}" data-dl-name="${esc(it.n)}" data-dl-type="${esc(it.t||'img')}" title="${dlTip}" aria-label="${dlTip}">⬇</button>`
 const dispName=esc(prettyName(it.n))
 if(it.t==='video'){
  return `<div class="mcard" role="button" tabindex="0" data-mi="${idx}"><span class="mthumb mtxt"><span style="font-size:30px">🎬</span><span style="font-size:12px">2K 动态视频 · 点击播放</span><span class="mtag">MP4</span></span><span class="mfoot"><span class="mcap">${dispName}</span>${dlBtn}</span></div>`
 }
 if(it.t==='txt'){
  return `<div class="mcard" role="button" tabindex="0" data-mi="${idx}"><span class="mthumb mtxt"><span style="font-size:30px">📖</span><span style="font-size:12px">点击阅读完整文字</span></span><span class="mfoot"><span class="mcap">${dispName}</span>${dlBtn}</span></div>`
 }
 const isGif=it.p.toLowerCase().endsWith('.gif')
 if(isGif){
  return `<div class="mcard" role="button" tabindex="0" data-mi="${idx}"><span class="mthumb mtxt"><span style="font-size:28px">🎞️</span><span style="font-size:12px">动作 GIF · 点击播放</span><span class="mtag">GIF</span></span><span class="mfoot"><span class="mcap">${dispName}</span>${dlBtn}</span></div>`
 }
 return `<div class="mcard" role="button" tabindex="0" data-mi="${idx}"><span class="mthumb"><img src="${thumbUrl(it.p)}" loading="lazy" decoding="async" alt=""></span><span class="mfoot"><span class="mcap">${dispName}</span>${dlBtn}</span></div>`
}

/* === 沉浸式闪卡详情页 === */
function openCardDetail(c,prevHtml=null,prevWide=''){
 const d=collectCardDetail(c)
 const favOn=isFav(c.id)

 // 构造下方细节标签页
 const tabs=[]
 if(d.trustVideo)tabs.push({k:'trust',label:'⭐ 满好感展示'})
 if(d.cinemaImgs.length||d.cinemaTxt)tabs.push({k:'cinema',label:`🎞️ 意象影画 (${d.cinemaImgs.length})`})
 if(d.displayMedia.length)tabs.push({k:'showcase',label:`🎬 ${d.agentName?'角色展示与动作':'动图与图集'} (${d.displayMedia.length})`})
 if(d.storyItem)tabs.push({k:'story',label:'📖 角色故事与档案'})
 if(d.mediaAll.length)tabs.push({k:'media',label:`🖼️ 媒体资料 (${d.mediaAll.length})`})

 // 首屏自动播放的随机相关 GIF（若无 GIF 则展示 2K 动态壁纸或高清原图）
 let heroGifIdx=d.gifs.length?Math.floor(Math.random()*d.gifs.length):-1
 let activeTab=0

 const bgIsThis=!!d.trustVideo&&liveBgUrl===d.trustVideo
 const headBtns=`
  <button class="sub fav-action ${favOn?'on':''}" data-fav="${esc(c.id)}" onclick="toggleFav('${esc(c.id)}')">${favOn?'♥ 已收藏':'♡ 一键收藏'}</button>
  ${d.trustVideo?`<button class="sub ${bgIsThis?'active':''}" id="dtSetBg" data-bg-url="${esc(d.trustVideo)}">${bgIsThis?'✓ 已设为动态背景（点击取消）':'🌌 设为网站动态背景'}</button>`:''}
  ${c.src?'<button class="sub" id="dtOrig">查看原图</button><button class="sub lb-dl" id="dtDlCard">⬇ 下载原图</button>':''}
  <button class="sub" id="dtBack">返回</button>`

 dialog(`
  <div class="detail-head">
   <div>
    <h2>${esc(c.name)}</h2>
    <div class="detail-meta"><span class="meta-tag">${esc(c.skin||'绝区零典藏闪卡')}</span>${counts[c.id]?`<span>已拥有 ×${counts[c.id]}</span>`:''}</div>
   </div>
   <div class="detail-head-btns">${headBtns}</div>
  </div>
  <div class="detail-hero">
   <div class="detail-card-col">
    ${card(c,true)}
    <small>移动鼠标 / 手指查看 3D 全息闪光</small>
    <div class="fx-picker" id="dtFxPicker">${CARD_FX.map(x=>`<button type="button" class="fx-chip ${x.id===cardFx(c)?'active':''}" data-fx="${x.id}">${x.name}</button>`).join('')}</div>
   </div>
   <div class="hero-stage" id="heroStage"></div>
  </div>
  ${tabs.length?'<div class="dossier-tabs" id="dtTabs"></div><div id="dtBody"></div>':''}
 `,true)

 $('#dtBack').onclick=()=>{if(prevHtml){modal.innerHTML=prevHtml;modal.className=prevWide}else modal.close()}
 if(d.trustVideo&&$('#dtSetBg'))$('#dtSetBg').onclick=()=>toggleLiveBg(d.trustVideo,c.name)
 if(c.src){
  $('#dtOrig').onclick=()=>openLightbox([{n:c.name,p:c.origSrc||c.src,t:'img'}],0,modal)
  $('#dtDlCard').onclick=()=>downloadMediaItem({n:c.name,p:c.origSrc||c.src,t:'img'})
 }
 const dtCard=$('.detail-card-col .card')
 $('#dtFxPicker').querySelectorAll('button').forEach(btn=>{
  btn.onclick=()=>{
   const fx=btn.dataset.fx
   CARD_FX.forEach(x=>dtCard.classList.remove('fx-'+x.id))
   dtCard.classList.add('fx-'+fx)
   $('#dtFxPicker').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn))
  }
 })

 function renderHero(){
  const hs=$('#heroStage')
  if(d.gifs.length){
   const g=d.gifs[heroGifIdx]
   hs.innerHTML=`
    <div class="hero-stage-bar">
     <span class="hero-stage-title"><i class="live-dot"></i>随机动作播放 · ${esc(prettyName(g.n))}</span>
     <div style="display:flex;gap:6px;flex-wrap:wrap">
      ${d.gifs.length>1?'<button class="pill" id="randGifBtn">🎲 换一个动作</button>':''}
      <button class="pill" id="dlHeroBtn">⬇ 源站下载</button>
      <button class="pill" id="fullHeroBtn">⛶ 全屏欣赏</button>
     </div>
    </div>
    <div class="hero-stage-media" id="heroMedia">
     <span class="hero-badge">GIF 动图 · ${heroGifIdx+1}/${d.gifs.length}</span>
     <img src="${mediaUrl(g.p)}" alt="${esc(g.n)}">
    </div>`
   if(d.gifs.length>1){
    $('#randGifBtn').onclick=()=>{
     let next=Math.floor(Math.random()*d.gifs.length)
     if(next===heroGifIdx)next=(heroGifIdx+1)%d.gifs.length
     heroGifIdx=next
     renderHero()
    }
   }
   $('#dlHeroBtn').onclick=()=>downloadMediaItem(g)
   const openFull=()=>openLightbox(d.gifs,heroGifIdx,modal)
   $('#fullHeroBtn').onclick=openFull
   $('#heroMedia').onclick=openFull
  }else if(d.trustVideo){
   hs.innerHTML=`
    <div class="hero-stage-bar">
     <span>⭐ 满好感 2K 动态壁纸</span>
     <div style="display:flex;gap:6px;flex-wrap:wrap">
      <button class="pill" id="dlHeroBtn">⬇ 源站下载</button>
      <button class="pill" id="fullHeroBtn">全屏播放</button>
     </div>
    </div>
    <div class="hero-stage-media" id="heroMedia">
     <video src="${mediaUrl(d.trustVideo)}" controls muted ${reducedMotion.matches?'':'autoplay'} loop playsinline></video>
    </div>`
   const vidItem={n:c.name+' · 满好感动态壁纸',p:d.trustVideo,t:'video'}
   $('#dlHeroBtn').onclick=()=>downloadMediaItem(vidItem)
   $('#fullHeroBtn').onclick=()=>openLightbox([vidItem],0,modal)
  }else if(c.src){
   hs.innerHTML=`
    <div class="hero-stage-bar">
     <span>🖼️ 高清原图预览</span>
     <div style="display:flex;gap:6px;flex-wrap:wrap">
      <button class="pill" id="dlHeroBtn">⬇ 源站下载</button>
      <button class="pill" id="fullHeroBtn">全屏放大</button>
     </div>
    </div>
    <div class="hero-stage-media" id="heroMedia">
     <img src="${mediaUrl(c.origSrc||c.src)}" alt="${esc(c.name)}">
    </div>`
   const imgItem={n:c.name,p:c.origSrc||c.src,t:'img'}
   $('#dlHeroBtn').onclick=()=>downloadMediaItem(imgItem)
   const openFull=()=>openLightbox([imgItem],0,modal)
   $('#fullHeroBtn').onclick=openFull
   $('#heroMedia').onclick=openFull
  }else{
   hs.innerHTML='<div class="hero-stage-media"><p style="padding:20px">经典全息闪卡 · 晃动左侧卡片欣赏流光</p></div>'
  }
 }
 renderHero()

 function renderTabs(){
  if(!tabs.length)return
  const dt=$('#dtTabs'),db=$('#dtBody')
  dt.innerHTML=tabs.map((t,i)=>`<button class="pill ${i===activeTab?'active':''}" data-ti="${i}">${esc(t.label)}</button>`).join('')
  dt.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeTab=+b.dataset.ti;renderTabs()})
  const cur=tabs[activeTab]
  if(cur.k==='trust'){
   const isOn=liveBgUrl===d.trustVideo
   db.innerHTML=`<div class="video-box"><video src="${mediaUrl(d.trustVideo)}" controls muted ${reducedMotion.matches?'':'autoplay'} loop playsinline></video><div class="media-action-bar"><p style="margin:0">满好感 2K 动态壁纸 · 支持全屏循环欣赏</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="sub" id="setBgTrustBtn" data-bg-url="${esc(d.trustVideo)}" style="background:var(--lime);color:#101114">${isOn?'✓ 已设为动态背景（点击取消）':'🌌 设为网站动态背景'}</button><button class="sub lb-dl" id="dlTrustVid">⬇ 源站下载 MP4</button></div></div></div>`
   $('#dlTrustVid').onclick=()=>downloadMediaItem({n:c.name+'_满好感壁纸',p:d.trustVideo,t:'video'})
   $('#setBgTrustBtn').onclick=()=>toggleLiveBg(d.trustVideo,c.name)
  }else if(cur.k==='cinema'){
   const gridHtml=d.cinemaImgs.length?'<div class="cinema-grid">'+d.cinemaImgs.map((it,idx)=>renderMediaCard(it,idx)).join('')+'</div>':''
   const txtHtml=d.cinemaTxt?`<div class="cinema-text">${esc(zzzTexts[d.cinemaTxt.p]||'')}</div><div class="media-action-bar"><span></span><button class="sub lb-dl" id="dlCinemaTxt">⬇ 下载影画效果 (.txt)</button></div>`:''
   db.innerHTML=gridHtml+txtHtml
   if(d.cinemaTxt)$('#dlCinemaTxt').onclick=()=>downloadMediaItem(d.cinemaTxt)
   db.querySelectorAll('.mcard').forEach(el=>el.onclick=e=>{if(!e.target.closest('.mcard-dl'))openLightbox(d.cinemaImgs,+el.dataset.mi,modal)})
  }else if(cur.k==='showcase'){
   db.innerHTML='<div class="media-grid">'+d.displayMedia.map((it,idx)=>renderMediaCard(it,idx)).join('')+'</div>'
   db.querySelectorAll('.mcard').forEach(el=>el.onclick=e=>{if(!e.target.closest('.mcard-dl'))openLightbox(d.displayMedia,+el.dataset.mi,modal)})
  }else if(cur.k==='story'){
   db.innerHTML=`<div class="story-paper">${formatStoryHtml(zzzTexts[d.storyItem.p]||'')}</div><div class="media-action-bar"><span></span><button class="sub lb-dl" id="dlStoryTxt">⬇ 下载角色故事 (.txt)</button></div>`
   $('#dlStoryTxt').onclick=()=>downloadMediaItem(d.storyItem)
  }else if(cur.k==='media'){
   db.innerHTML='<div class="media-grid">'+d.mediaAll.map((it,idx)=>renderMediaCard(it,idx)).join('')+'</div>'
   db.querySelectorAll('.mcard').forEach(el=>el.onclick=e=>{if(!e.target.closest('.mcard-dl'))openLightbox(d.mediaAll,+el.dataset.mi,modal)})
  }
 }
 renderTabs()
}

/* === 全局点击监听：媒体下载 / 收藏按钮优先，其次打开闪卡沉浸式详情页 === */
document.addEventListener('click',e=>{
 const dlEl=e.target.closest('.mcard-dl')
 if(dlEl){
  e.stopPropagation()
  downloadMediaItem({p:dlEl.dataset.dlPath,n:dlEl.dataset.dlName,t:dlEl.dataset.dlType})
  return
 }
 const favEl=e.target.closest('.fav-btn')
 if(favEl){
  e.stopPropagation()
  toggleFav(favEl.dataset.fav)
  return
 }
 const b=e.target.closest('[data-card]');if(!b)return
 const c=find(b.dataset.card);if(!c)return
 const old=modal.open?modal.innerHTML:null,wide=modal.className
 openCardDetail(c,old,wide)
})

function grid(list,count=false,withFav=true,withRank=false){
 return '<div class="grid">'+list.map((c,i)=>{
  const on=isFav(c.id),r=cardRank(c)
  return `<div style="animation-delay:${Math.min(i,15)*.055}s">${card(c)}${withRank?`<span class="rank-badge ${r}">${r}</span>`:''}${withFav?`<button type="button" class="fav-btn ${on?'on':''}" data-fav="${esc(c.id)}" aria-label="${on?'取消收藏':'一键收藏'}">${on?'♥':'♡'}</button>`:''}${count?'<span class="count">× '+(counts[c.id]||0)+'</span>':''}</div>`
 }).join('')+'</div>'
}

function show(i,c){
 page=i;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',+b.dataset.page===i))
 if(i===0)home()
 if(i===1)album()
 if(i===2)editor(c)
 if(i===3)wikiPage()
 window.scrollTo(0,0)
}

/* === 页面 0：单一全能大混池抽卡大厅 === */
function home(){
 const list=all()
 const n=list.filter(c=>counts[c.id]).length
 const favCount=Object.keys(favs).filter(k=>allCardMap.has(k)).length
 // 舞台优先展示代理人/影画/壁纸精美卡，每次进入随机呈现不同组合
 const visualList=list.filter(c=>c.kind==='agents'||c.kind==='cinema'||c.kind==='wallpapers')
 const pickSrc=visualList.length>=3?visualList:list
 const offset=Math.floor(Math.random()*pickSrc.length)
 const stageCards=[0,1,2].map(j=>pickSrc[(offset+j*17)%pickSrc.length]||list[0])
 const st=calcLuckStats()
 main.innerHTML=`<div class="home"><div class="info"><div class="kicker">ALL-IN-ONE &nbsp; / &nbsp; 绝区零全典藏大池</div>
 <h1>绝区零<em>全卡池</em></h1>
 <p>代理人 · 意象影画 · 2K 满好感壁纸 · 音擎 · 强敌 · 邦布全收录，官方 CDN 直链 · 免费无限抽</p>
 <div class="stat-strip">
  <div class="stat-chip"><span>已收集</span><b>${n}</b><span>/ ${list.length}</span></div>
  <div class="stat-chip fav"><span>♥ 收藏</span><b data-fav-count>${favCount}</b></div>
  <div class="stat-chip" style="cursor:pointer" onclick="openLuckStats()"><span>★ 出金率</span><b>${st.total?st.sRate.toFixed(1)+'%':'--'}</b></div>
 </div>
 <div class="progress" style="margin-top:18px"><div class="row">全典藏收集进度 <span><em>${list.length?Math.round(100*n/list.length):0}%</em></span></div><div class="track"><div style="width:${list.length?100*n/list.length:0}%"></div></div></div>
 <div class="actions"><button class="secondary" onclick="draw(1)">${icon(6)}单抽</button><button class="primary" onclick="draw(10)">${icon(7)}十连抽</button></div>
 <div class="tools"><button onclick="openLuckStats()">📊 欧气统计 (${st.total})</button><button onclick="records()">${icon(8)}抽卡记录</button><button onclick="openFavAlbum()">♥ 我的收藏 (<span data-fav-count>${favCount}</span>)</button><button onclick="show(3)">${icon(10)}官方全图鉴</button></div></div>
 <div class="stage">${stageCards.map(c=>'<div class="slot">'+card(c)+'</div>').join('')}<span class="spark">✦</span><span class="spark">✦</span></div></div>`
}
function openFavAlbum(){albumFilter='fav';show(1)}

function draw(n){
 const list=all()
 const result=Array.from({length:n},()=>list[Math.floor(Math.random()*list.length)])
 result.forEach(c=>counts[c.id]=(counts[c.id]||0)+1)
 historyList=result.map(c=>String(c.id)).concat(historyList).slice(0,80)
 localStorage.counts=JSON.stringify(counts);localStorage.draws=JSON.stringify(historyList)
 if(modal.open)modal.close()
 playGachaAnimation(result,()=>{
  home()
  const r0=cardRank(result[0])
  dialog('<h2>调频结果 · 获得闪卡</h2>'+(n===1?`<div class="single" style="position:relative">${card(result[0])}<span class="rank-badge ${r0}">${r0}</span><button type="button" class="fav-btn ${isFav(result[0].id)?'on':''}" data-fav="${esc(result[0].id)}" aria-label="一键收藏">${isFav(result[0].id)?'♥':'♡'}</button></div>`:grid(result,false,true,true))+`<p>点击任意卡片进入详情（自动播随机动作 GIF / 满好感 / 影画 / 故事），右上角 ♥ 一键收藏</p><div class="actions"><button class="secondary" onclick="modal.close()">收下</button><button class="primary" onclick="draw(${n})">再抽${n===1?'一次':'十次'}</button></div>`,n===10)
 })
}
function records(){
 dialog('<h2>抽卡记录</h2>'+(historyList.length?'<p>最近 '+historyList.length+' 张（点击看详情，右上角 ♥ 一键收藏）</p>'+grid(historyList.map(find).filter(Boolean),false,true):'<p>还没抽过卡，试试十连抽吧。</p>'),true)
}

/* === 页面 1：我的卡册（卡片管理 + 一键收藏筛选） === */
const kindLabels=[
 ['all','全部已抽'],
 ['fav','♥ 我的收藏'],
 ['agents','代理人'],
 ['cinema','意象影画'],
 ['wallpapers','壁纸/好感'],
 ['wengines','音擎'],
 ['enemies','强敌'],
 ['bangboo','邦布周边']
]
function album(){
 const allList=all()
 const totalOwned=allList.filter(c=>counts[c.id]).length
 const favCount=allList.filter(c=>isFav(c.id)).length
 const pills=kindLabels.map(([k,label])=>{
  const extra=k==='fav'?` <small data-fav-count>${favCount}</small>`:''
  const cls=`pill ${k==='fav'?'fav-pill':''} ${albumFilter===k?'active':''}`
  return `<button class="${cls}" data-afilter="${k}" onclick="setAlbumFilter('${k}')">${label}${extra}</button>`
 }).join('')
 const rankPills=[['all','全部品质'],['S','★ S 级'],['A','A 级'],['B','B 级']].map(([rk,lb])=>`<button class="pill r${rk} ${albumRank===rk?'active':''}" data-arank="${rk}" onclick="setAlbumRank('${rk}')">${lb}</button>`).join('')

 main.innerHTML=`<section>
  <div class="row"><h2>我的卡册 · 卡片管理</h2><div style="display:flex;gap:8px"><button class="sub" onclick="openLuckStats()">📊 欧气统计</button><button class="sub" onclick="show(3)">官方图鉴</button><button class="sub" onclick="show(2)">＋ DIY 制卡下载</button></div></div>
  <p>已抽到 <b>${totalOwned}</b> / ${allList.length} 款 · 已收藏 <b data-fav-count>${favCount}</b> 款（点右上角 <b>♥</b> 一键收藏，点卡片看动图/满好感/影画/故事）</p>
  <div class="album-bar">${pills}<input id="albumQ" placeholder="搜索卡名或分类..." value="${esc(albumSearch)}"></div>
  <div class="rank-bar"><span>按品质筛选：</span>${rankPills}</div>
  <div id="albumGridWrap"></div>
 </section>`
 $('#albumQ').oninput=e=>{albumSearch=e.target.value;renderAlbumResults()}
 renderAlbumResults()
}
function renderAlbumResults(){
 const wrap=$('#albumGridWrap');if(!wrap)return
 const kw=albumSearch.trim().toLowerCase()
 const allList=all()
 let filtered
 if(albumFilter==='fav')filtered=allList.filter(c=>isFav(c.id))
 else if(albumFilter==='all')filtered=allList.filter(c=>counts[c.id])
 else filtered=allList.filter(c=>counts[c.id]&&c.kind===albumFilter)
 if(albumRank!=='all')filtered=filtered.filter(c=>cardRank(c)===albumRank)
 if(kw)filtered=filtered.filter(c=>c.name.toLowerCase().includes(kw)||(c.skin||'').toLowerCase().includes(kw))
 document.querySelectorAll('[data-afilter]').forEach(b=>b.classList.toggle('active',b.dataset.afilter===albumFilter))
 document.querySelectorAll('[data-arank]').forEach(b=>b.classList.toggle('active',b.dataset.arank===albumRank))
 wrap.innerHTML=filtered.length?grid(filtered,true,true,true):`<div class="empty-box"><p>${albumFilter==='fav'?'还没有收藏的卡片，点击任意卡片右上角 ♡ 即可一键收藏！':'当前筛选条件下还没有抽到的卡片，去抽卡大厅试试手气吧～'}</p><button class="sub" onclick="show(0)">去抽卡大厅</button></div>`
}
function setAlbumFilter(f){albumFilter=f;renderAlbumResults()}
function setAlbumRank(r){albumRank=r;renderAlbumResults()}

/* === 页面 3：全分类官方图鉴（无刷新搜索 + 移动端快速下拉选角色） === */
function wikiPage(){
 if(!zzzArchive.length){
  main.innerHTML='<section><h2>官方图鉴</h2><p>未检测到本地媒体索引数据。</p></section>'
  return
 }
 const catBtns=zzzArchive.map((c,i)=>`<button class="pill ${i===wikiCatIdx?'active':''}" data-wcat="${i}">${esc(c.name.replace(/^\d+_/,'') )}<small>${c.count}</small></button>`).join('')
 main.innerHTML=`<div class="wiki-wrap">
  <div class="wiki-cats">${catBtns}</div>
  <div class="wiki-layout">
   <div class="wiki-side">
    <input id="wikiQ" placeholder="搜索角色 / 音擎 / 敌人 / 壁纸..." value="${esc(wikiSearch)}">
    <select id="wikiMobileSel" class="wiki-mobile-sel" aria-label="快速选择条目"></select>
    <div class="wiki-groups" id="wikiGroups"></div>
   </div>
   <div class="wiki-main" id="wikiMain"></div>
  </div>
 </div>`
 main.querySelectorAll('[data-wcat]').forEach(b=>b.onclick=()=>{
  wikiCatIdx=+b.dataset.wcat;wikiGrpIdx=0;wikiSearch=''
  $('#wikiQ').value=''
  main.querySelectorAll('[data-wcat]').forEach(x=>x.classList.toggle('active',+x.dataset.wcat===wikiCatIdx))
  renderWikiBody()
 })
 $('#wikiQ').oninput=e=>{wikiSearch=e.target.value;renderWikiBody()}
 $('#wikiMobileSel').onchange=e=>{wikiGrpIdx=+e.target.value;renderWikiBody()}
 renderWikiBody()
}
function renderWikiBody(){
 const cat=zzzArchive[wikiCatIdx]||zzzArchive[0]
 const kw=wikiSearch.trim().toLowerCase()
 const groups=cat.groups.map((g,i)=>({...g,oi:i})).filter(g=>!kw||g.g.toLowerCase().includes(kw)||g.items.some(it=>it.n.toLowerCase().includes(kw)))
 if(groups.length&&!groups.some(g=>g.oi===wikiGrpIdx))wikiGrpIdx=groups[0].oi
 const activeGrp=cat.groups[wikiGrpIdx]
 const items=activeGrp?(kw&&!activeGrp.g.toLowerCase().includes(kw)?activeGrp.items.filter(it=>it.n.toLowerCase().includes(kw)):activeGrp.items):[]

 const grpEl=$('#wikiGroups'),selEl=$('#wikiMobileSel'),mainEl=$('#wikiMain')
 if(!grpEl||!mainEl)return
 grpEl.innerHTML=groups.length?groups.map(g=>`<button type="button" class="wiki-grp ${g.oi===wikiGrpIdx?'active':''}" data-wgrp="${g.oi}"><span>${esc(g.g)}</span><small>${g.items.length}</small></button>`).join(''):'<p style="padding:10px;font-size:13px">没有匹配项</p>'
 if(selEl){
  selEl.innerHTML=groups.length?groups.map(g=>`<option value="${g.oi}" ${g.oi===wikiGrpIdx?'selected':''}>${esc(g.g)} (${g.items.length})</option>`).join(''):'<option value="0">无匹配项</option>'
 }
 mainEl.innerHTML=`
  <div class="wiki-head">
   <h2>${esc(cat.name.replace(/^\d+_/,'') )} · ${esc(activeGrp?activeGrp.g:'')}</h2>
   <span style="color:#aaa;font-size:13px">共 ${items.length} 个文件 · 点击放大欣赏 / 播放视频 / 阅读故事</span>
  </div>
  <div class="media-grid" id="wikiGrid">${items.map((it,idx)=>renderMediaCard(it,idx)).join('')}</div>`

 grpEl.querySelectorAll('[data-wgrp]').forEach(b=>b.onclick=()=>{wikiGrpIdx=+b.dataset.wgrp;renderWikiBody()})
 mainEl.querySelectorAll('#wikiGrid .mcard').forEach(el=>el.onclick=e=>{
  if(e.target.closest('.mcard-dl'))return
  dialog('',true,'官方图鉴全屏预览')
  openLightbox(items,+el.dataset.mi,modal,()=>modal.close())
 })
}

/* === 页面 2：DIY 制卡（纯本地制作与下载 GIF/相片，不上传服务器） === */
const presets=['星见雅·银庭花信','艾莲·从周一到周五','妮可·狡黠甜心','耀嘉音·水晶灯下','浮波柚叶·晴空化狸','菲欧妮·空想症候','菲欧妮·病名为生','挽昼·晴夜闲游','知更鸟·银河律动']
const isGifFile=f=>!!f&&(f.type==='image/gif'||/\.gif$/i.test(f.name||''))
const safeFileName=s=>String(s||'闪卡').replace(/[\\/:*?"<>|]/g,'_').trim()||'闪卡'

function downloadBlob(blob,filename){
 const a=document.createElement('a')
 const url=URL.createObjectURL(blob)
 a.href=url;a.download=filename
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),1500)
}
function drawRoundRect(ctx,x,y,w,h,r){
 ctx.beginPath()
 ctx.moveTo(x+r,y)
 ctx.arcTo(x+w,y,x+w,y+h,r)
 ctx.arcTo(x+w,y+h,x,y+h,r)
 ctx.arcTo(x,y+h,x,y,r)
 ctx.arcTo(x,y,x+w,y,r)
 ctx.closePath()
}
function renderCardToCanvas(c,imgSource,w=720,h=1050,canvas=document.createElement('canvas')){
 canvas.width=w;canvas.height=h
 const ctx=canvas.getContext('2d')
 const fx=cardFx(c)
 const theme=fx==='gold'?'#ffd166':colors[(c.color||0)%colors.length]

 // 1. 闪卡流光金属外框
 ctx.clearRect(0,0,w,h)
 ctx.save()
 drawRoundRect(ctx,0,0,w,h,w*.055)
 ctx.clip()
 const bg=ctx.createLinearGradient(0,0,w*.85,h)
 if(fx==='gold'){
  bg.addColorStop(0,'#fff8c4');bg.addColorStop(.18,'#ffb703');bg.addColorStop(.36,'#2a2008')
  bg.addColorStop(.52,'#ffd166');bg.addColorStop(.57,'#fffdf0');bg.addColorStop(.72,'#e09f00')
  bg.addColorStop(.86,'#1f1808');bg.addColorStop(1,'#fff6b0')
 }else{
  bg.addColorStop(0,'#ffffff');bg.addColorStop(.14,theme);bg.addColorStop(.32,'#25252a')
  bg.addColorStop(.48,theme);bg.addColorStop(.54,'#ffffff');bg.addColorStop(.58,theme)
  bg.addColorStop(.78,'#34343a');bg.addColorStop(1,'#ffffff')
 }
 ctx.fillStyle=bg
 ctx.fillRect(0,0,w,h)

 // 2. 内卡面区域
 const fxX=w*.016,fxY=h*.011,fw=w-fxX*2,fh=h-fxY*2
 ctx.save()
 drawRoundRect(ctx,fxX,fxY,fw,fh,w*.04)
 ctx.clip()
 ctx.fillStyle='#09090d'
 ctx.fillRect(fxX,fxY,fw,fh)

 if(imgSource){
  const sw=imgSource.displayWidth||imgSource.naturalWidth||imgSource.width||w
  const sh=imgSource.displayHeight||imgSource.naturalHeight||imgSource.height||h
  const scale=Math.max(fw/sw,fh/sh)
  const rw=sw*scale,rh=sh*scale
  const dx=fxX+(fw-rw)*((c.x??50)/100)
  const dy=fxY+(fh-rh)*((c.y??50)/100)
  ctx.drawImage(imgSource,dx,dy,rw,rh)
 }else{
  const artBg=ctx.createLinearGradient(fxX,fxY,fxX+fw,fxY+fh)
  artBg.addColorStop(0,'#050508')
  artBg.addColorStop(.42,theme)
  artBg.addColorStop(.72,'#14141a')
  artBg.addColorStop(1,theme)
  ctx.fillStyle=artBg
  ctx.fillRect(fxX,fxY,fw,fh)
  ctx.beginPath()
  ctx.arc(w*.5,h*.44,w*.36,0,Math.PI*2)
  ctx.fillStyle='#14151c'
  ctx.fill()
  ctx.lineWidth=w*.012
  ctx.strokeStyle=theme
  ctx.stroke()
 }

 // 3. 上下暗角遮罩
 const shade=ctx.createLinearGradient(0,fxY,0,fxY+fh)
 shade.addColorStop(0,'rgba(0,0,0,0.62)')
 shade.addColorStop(.2,'rgba(0,0,0,0)')
 shade.addColorStop(.62,'rgba(0,0,0,0)')
 shade.addColorStop(.96,'rgba(6,6,9,0.92)')
 ctx.fillStyle=shade
 ctx.fillRect(fxX,fxY,fw,fh)

 // 4. 按工艺渲染全息光栅 + 碎钻星芒 + 镜面高光
 ctx.save()
 ctx.globalCompositeOperation='screen'
 const gloss=ctx.createLinearGradient(0,0,w,h*.88)
 if(fx==='gold'){
  gloss.addColorStop(.18,'rgba(255,220,100,0)')
  gloss.addColorStop(.42,'rgba(255,215,90,0.22)')
  gloss.addColorStop(.52,'rgba(255,250,210,0.3)')
  gloss.addColorStop(.64,'rgba(255,155,40,0.16)')
  gloss.addColorStop(.82,'rgba(255,220,100,0)')
 }else if(fx==='cyber'){
  gloss.addColorStop(.2,'rgba(219,255,54,0)')
  gloss.addColorStop(.42,'rgba(219,255,54,0.2)')
  gloss.addColorStop(.52,'rgba(0,245,212,0.24)')
  gloss.addColorStop(.64,'rgba(255,79,216,0.16)')
  gloss.addColorStop(.82,'rgba(0,245,212,0)')
 }else if(fx==='prism'){
  gloss.addColorStop(.2,'rgba(0,245,212,0)')
  gloss.addColorStop(.4,'rgba(56,182,255,0.22)')
  gloss.addColorStop(.52,'rgba(255,255,255,0.26)')
  gloss.addColorStop(.64,'rgba(168,85,247,0.2)')
  gloss.addColorStop(.82,'rgba(244,114,182,0)')
 }else{
  gloss.addColorStop(.22,'rgba(255,77,109,0)')
  gloss.addColorStop(.38,'rgba(255,207,51,0.18)')
  gloss.addColorStop(.48,'rgba(120,245,212,0.22)')
  gloss.addColorStop(.56,'rgba(255,255,255,0.26)')
  gloss.addColorStop(.66,'rgba(181,101,255,0.18)')
  gloss.addColorStop(.8,'rgba(255,255,255,0)')
 }
 ctx.fillStyle=gloss
 ctx.fillRect(fxX,fxY,fw,fh)

 if(fx==='holo'||fx==='gold'||fx==='cyber'){
  // 碎钻十字星芒点缀
  const stars=[[.22,.24,.018],[.76,.18,.014],[.68,.38,.022],[.31,.56,.015],[.82,.62,.017],[.24,.76,.013],[.55,.28,.012]]
  ctx.fillStyle=fx==='gold'?'rgba(255,245,190,0.82)':'rgba(255,255,255,0.78)'
  for(const [sx,sy,sr] of stars){
   const cx=fxX+fw*sx,cy=fxY+fh*sy,rr=w*sr
   ctx.beginPath()
   ctx.moveTo(cx,cy-rr);ctx.quadraticCurveTo(cx,cy,cx+rr,cy)
   ctx.quadraticCurveTo(cx,cy,cx,cy+rr);ctx.quadraticCurveTo(cx,cy,cx-rr,cy)
   ctx.quadraticCurveTo(cx,cy,cx,cy-rr);ctx.fill()
  }
 }
 ctx.restore()
 ctx.restore()

 // 5. 顶部 FZ + CUSTOM 标记
 const padX=w*.07
 ctx.save()
 ctx.shadowColor='rgba(0,0,0,0.9)'
 ctx.shadowBlur=w*.012
 ctx.shadowOffsetY=w*.006
 ctx.textBaseline='top'
 ctx.font=`italic 900 ${Math.round(w*.09)}px Arial,sans-serif`
 ctx.fillStyle=theme
 ctx.fillText('FZ',padX,h*.048)
 ctx.font=`italic 900 ${Math.round(w*.042)}px Arial,sans-serif`
 ctx.fillStyle='#ffffff'
 ctx.textAlign='right'
 ctx.fillText('CUSTOM',w-padX,h*.066)

 // 6. 底部卡名、副标题与条形码
 ctx.textAlign='left'
 ctx.textBaseline='bottom'
 const nameText=(c.name||'我的闪卡').slice(0,12)
 const skinText=(c.skin||'FLASH ZONE').slice(0,18)
 ctx.font=`italic 900 ${Math.round(w*.095)}px Arial,"PingFang SC","Microsoft YaHei",sans-serif`
 ctx.fillStyle='#ffffff'
 ctx.fillText(nameText,padX,h*.905,w*.66)
 ctx.font=`italic 800 ${Math.round(w*.038)}px Arial,"PingFang SC","Microsoft YaHei",sans-serif`
 ctx.fillStyle=theme
 ctx.fillText(skinText,padX,h*.948,w*.66)

 // 条形码装饰
 const barX=w*.77,barY=h*.875,barH=w*.09
 const pattern=[2,2,4,2,1,2,3,2,5,2,2,2,4,1,2]
 let cx=barX
 ctx.fillStyle='#ffffff'
 pattern.forEach((step,idx)=>{
  const bw=Math.max(1,step*(w/720)*2.2)
  if(idx%2===0&&cx+bw<=w-padX)ctx.fillRect(cx,barY,bw,barH)
  cx+=bw
 })
 ctx.restore()
 ctx.restore()
 return canvas
}

/* 轻量纯前端 GIF89a 编码器（支持将本地 GIF 合成带闪卡框的动态 GIF） */
const gifPalette=(()=>{
 const pal=new Uint8Array(256*3)
 let o=0
 for(let r=0;r<6;r++)for(let g=0;g<6;g++)for(let b=0;b<6;b++){
  pal[o++]=r*51;pal[o++]=g*51;pal[o++]=b*51
 }
 for(let i=0;i<40;i++){
  const v=Math.round(i*255/39)
  pal[o++]=v;pal[o++]=v;pal[o++]=v
 }
 return pal
})()
function rgbaToGifIndices(rgba){
 const len=rgba.length>>2,out=new Uint8Array(len)
 for(let i=0,p=0;i<len;i++,p+=4){
  const r=rgba[p],g=rgba[p+1],b=rgba[p+2]
  const max=r>g?(r>b?r:b):(g>b?g:b)
  const min=r<g?(r<b?r:b):(g<b?g:b)
  if(max-min<12){
   out[i]=216+Math.round(((r+g+b)/3)*39/255)
  }else{
   out[i]=Math.round(r/51)*36+Math.round(g/51)*6+Math.round(b/51)
  }
 }
 return out
}
function lzwEncode(indices){
 const out=[8]
 let block=[],bitBuf=0,bitCnt=0
 const flushByte=b=>{
  block.push(b)
  if(block.length===255){out.push(255,...block);block=[]}
 }
 const emit=(code,size)=>{
  bitBuf|=code<<bitCnt
  bitCnt+=size
  while(bitCnt>=8){flushByte(bitBuf&255);bitBuf>>=8;bitCnt-=8}
 }
 const clearCode=256,eoiCode=257
 let dict=new Map(),nextCode=258,codeSize=9
 emit(clearCode,codeSize)
 if(indices.length){
  let prefix=indices[0]
  for(let i=1;i<indices.length;i++){
   const k=indices[i],key=(prefix<<8)|k
   const hit=dict.get(key)
   if(hit!==undefined){
    prefix=hit
   }else{
    emit(prefix,codeSize)
    if(nextCode<4096){
     dict.set(key,nextCode++)
     if(nextCode>(1<<codeSize)&&codeSize<12)codeSize++
    }else{
     emit(clearCode,codeSize)
     dict.clear();nextCode=258;codeSize=9
    }
    prefix=k
   }
  }
  emit(prefix,codeSize)
 }
 emit(eoiCode,codeSize)
 if(bitCnt>0)flushByte(bitBuf&255)
 if(block.length)out.push(block.length,...block)
 out.push(0)
 return out
}
function encodeGifFrames(frames,w,h){
 const chunks=[]
 chunks.push(new Uint8Array([
  0x47,0x49,0x46,0x38,0x39,0x61,
  w&255,w>>8,h&255,h>>8,0xF7,0x00,0x00
 ]))
 chunks.push(gifPalette)
 // NETSCAPE2.0 无限循环扩展块
 chunks.push(new Uint8Array([
  0x21,0xFF,0x0B,0x4E,0x45,0x54,0x53,0x43,0x41,0x50,0x45,0x32,0x2E,0x30,
  0x03,0x01,0x00,0x00,0x00
 ]))
 for(const fr of frames){
  const delay=Math.max(2,Math.round((fr.delayMs||80)/10))
  chunks.push(new Uint8Array([
   0x21,0xF9,0x04,0x04,delay&255,delay>>8,0x00,0x00,
   0x2C,0x00,0x00,0x00,0x00,w&255,w>>8,h&255,h>>8,0x00
  ]))
  chunks.push(new Uint8Array(lzwEncode(fr.indices)))
 }
 chunks.push(new Uint8Array([0x3B]))
 return new Blob(chunks,{type:'image/gif'})
}
async function exportAnimatedCardGif(c,file,onProgress){
 if(typeof ImageDecoder==='undefined')return null
 const data=await file.arrayBuffer()
 const decoder=new ImageDecoder({data,type:'image/gif'})
 try{
  await decoder.tracks.ready
  const track=decoder.tracks.selectedTrack
  const total=Math.min(track?.frameCount||1,120)
  if(total<=1)return null
  const w=360,h=525,canvas=document.createElement('canvas')
  const frames=[]
  for(let i=0;i<total;i++){
   if(onProgress)onProgress(i+1,total)
   const {image}=await decoder.decode({frameIndex:i})
   try{
    renderCardToCanvas(c,image,w,h,canvas)
    const rgba=canvas.getContext('2d').getImageData(0,0,w,h).data
    const delayMs=image.duration?Math.max(20,Math.round(image.duration/1000)):80
    frames.push({indices:rgbaToGifIndices(rgba),delayMs})
   }finally{image.close()}
  }
  return encodeGifFrames(frames,w,h)
 }finally{decoder.close()}
}
async function loadImageFile(file){
 const pic=new Image(),url=URL.createObjectURL(file)
 try{
  pic.src=url
  await pic.decode()
  return pic
 }finally{URL.revokeObjectURL(url)}
}

function editor(){
 let c={name:'我的闪卡',skin:'',color:2,fx:'holo',x:50,y:50,kind:'custom'},images=[]
 main.innerHTML=`<section class="editor"><div class="single"></div>
 <form><h2>DIY 制卡 · 本地下载</h2>
 <p class="diy-notice">🔒 纯本地浏览器制作：仅支持将成品闪卡或相关 GIF / 相片下载到本地，不会上传到任何服务器，也不会写入服务器卡池。</p>
 <label>选择本地相片或 GIF 动图（可多选，仅本地读取）<input type="file" accept="image/gif,image/png,image/jpeg,image/webp,image/*" id="file" multiple></label>
 <label>《绝区零》时装名称<select id="preset"><option value="">自定义</option>${presets.map(p=>'<option>'+p+'</option>').join('')}</select></label>
 <div class="row"><label>卡名<input id="title" maxlength="12" required value="${esc(c.name)}"></label><label>时装 / 副标题<input id="skin" maxlength="18" value="${esc(c.skin)}"></label></div>
 <div class="row"><label>闪光颜色<select id="color">${['冰蓝','幻紫','极光','赤焰','月光','鎏金'].map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')}</select></label><label>闪卡工艺<select id="fx">${CARD_FX.map(x=>`<option value="${x.id}">${x.name}</option>`).join('')}</select></label></div>
 <div class="row"><label><span class="range-head"><span>左右位置</span><b id="xVal">${c.x}%</b></span><input type="range" id="x" value="${c.x}"></label><label><span class="range-head"><span>上下位置</span><b id="yVal">${c.y}%</b></span><input type="range" id="y" value="${c.y}"></label><button type="button" class="pill" id="resetPos" style="align-self:end;margin-bottom:4px">复位居中</button></div>
 <div class="diy-actions">
  <button type="submit" class="primary" id="dlPrimary">下载闪卡相片 (PNG)</button>
  <div class="diy-sub-actions">
   <button type="button" class="sub" id="dlPng" style="display:none">下载高清静态卡 (PNG)</button>
   <button type="button" class="sub" id="dlRaw" style="display:none">下载原图 / 原 GIF</button>
  </div>
 </div></form></section>`
 $('#color').value=c.color
 $('#fx').value=c.fx
 const form=$('form'),dlPrimary=$('#dlPrimary'),dlPng=$('#dlPng'),dlRaw=$('#dlRaw'),file=$('#file')
 function updateButtons(){
  const hasFiles=images.length>0
  const gifMode=images.length===1&&isGifFile(images[0])
  if(gifMode){
   dlPrimary.textContent='下载动态闪卡 (GIF)'
   dlPng.style.display=''
   dlRaw.style.display=''
   dlRaw.textContent='下载原 GIF 文件'
  }else if(images.length>1){
   dlPrimary.textContent='批量下载 '+images.length+' 张闪卡到本地'
   dlPng.style.display='none'
   dlRaw.style.display=''
   dlRaw.textContent='批量下载原始相片 / GIF'
  }else{
   dlPrimary.textContent='下载闪卡相片 (PNG)'
   dlPng.style.display='none'
   dlRaw.style.display=hasFiles?'':'none'
   dlRaw.textContent='下载原图文件'
  }
 }
 function preview(){
  Object.assign(c,{name:$('#title').value.trim(),skin:$('#skin').value.trim(),color:+$('#color').value,fx:$('#fx').value,x:+$('#x').value,y:+$('#y').value})
  if($('#xVal'))$('#xVal').textContent=c.x+'%'
  if($('#yVal'))$('#yVal').textContent=c.y+'%'
  $('.single').innerHTML=card(c,true)
 }
 if($('#resetPos'))$('#resetPos').onclick=()=>{$('#x').value=50;$('#y').value=50;preview()}
 preview()
 updateButtons()
 form.oninput=preview
 $('#preset').onchange=e=>{if(e.target.value){const [name,skin]=e.target.value.split('·');$('#title').value=name;$('#skin').value=skin;preview()}}

 async function exportSinglePng(cardObj,imgFile,suffix=''){
  const img=imgFile?await loadImageFile(imgFile):null
  const canvas=renderCardToCanvas(cardObj,img,720,1050)
  const blob=await new Promise(res=>canvas.toBlob(res,'image/png'))
  downloadBlob(blob,safeFileName(cardObj.name)+suffix+'.png')
 }

 file.onchange=async()=>{
  if(!file.files.length)return
  dlPrimary.disabled=true;file.disabled=true;images=[]
  try{
   for(const f of file.files){
    dlPrimary.textContent='正在本地读取 '+(images.length+1)+' / '+file.files.length
    await loadImageFile(f)
    images.push(f)
   }
   if(c.src)URL.revokeObjectURL(c.src)
   c.file=images[0];c.src=URL.createObjectURL(c.file);preview()
   notify('已加载 '+images.length+' 个本地文件，可直接下载到本地')
  }catch{
   notify('图片读取失败，请改用 GIF / PNG / JPG / WebP')
   images=[];file.value=''
   if(c.src){URL.revokeObjectURL(c.src);delete c.src;delete c.file;preview()}
  }finally{
   dlPrimary.disabled=false;file.disabled=false;updateButtons()
  }
 }

 dlPng.onclick=async()=>{
  preview()
  if(!c.name)return notify('请填写卡名')
  dlPng.disabled=true;dlPrimary.disabled=true
  try{
   await exportSinglePng(c,images[0])
   notify('已下载高清闪卡相片 (PNG) 到本地')
  }catch{notify('导出 PNG 失败，请重试')}
  finally{dlPng.disabled=false;dlPrimary.disabled=false}
 }

 dlRaw.onclick=()=>{
  if(!images.length)return notify('请先选择本地相片或 GIF')
  images.forEach((f,i)=>{
   const ext=(f.name&&f.name.includes('.'))?f.name.slice(f.name.lastIndexOf('.')):(isGifFile(f)?'.gif':'.png')
   const baseName=safeFileName(c.name)+(images.length>1?'_'+(i+1):'')+'_原图'+ext
   downloadBlob(f,baseName)
  })
  notify('已下载 '+images.length+' 个原始文件到本地')
 }

 form.onsubmit=async e=>{
  e.preventDefault();preview()
  if(!c.name)return notify('请填写卡名')
  dlPrimary.disabled=true;dlPng.disabled=true;dlRaw.disabled=true;file.disabled=true
  try{
   if(!images.length){
    await exportSinglePng(c,null)
    notify('已下载经典 DIY 闪卡相片 (PNG) 到本地')
   }else if(images.length===1&&isGifFile(images[0])){
    dlPrimary.textContent='正在本地合成动态 GIF...'
    const gifBlob=await exportAnimatedCardGif(c,images[0],(cur,tot)=>{
     dlPrimary.textContent=`正在合成 GIF 帧 ${cur} / ${tot}`
    })
    if(gifBlob){
     downloadBlob(gifBlob,safeFileName(c.name)+'_闪卡.gif')
     notify('已下载动态闪卡 GIF 到本地')
    }else{
     downloadBlob(images[0],safeFileName(c.name)+'.gif')
     await exportSinglePng(c,images[0],'_闪卡封面')
     notify('当前浏览器不支持 GIF 逐帧重编码，已为你下载原 GIF 与闪卡封面 PNG')
    }
   }else{
    for(let i=0;i<images.length;i++){
     const f=images[i]
     const itemName=images.length>1?c.name.slice(0,8)+' '+(i+1):c.name
     const itemCard={...c,name:itemName}
     if(isGifFile(f)){
      dlPrimary.textContent=`正在合成第 ${i+1}/${images.length} 张 GIF...`
      const gifBlob=await exportAnimatedCardGif(itemCard,f)
      if(gifBlob)downloadBlob(gifBlob,safeFileName(itemName)+'_闪卡.gif')
      else downloadBlob(f,safeFileName(itemName)+'.gif')
     }else{
      dlPrimary.textContent=`正在导出第 ${i+1}/${images.length} 张 PNG...`
      await exportSinglePng(itemCard,f)
     }
    }
    notify('已将 '+images.length+' 份 DIY 闪卡文件下载到本地')
   }
  }catch{notify('本地导出失败，请重试')}
  finally{dlPrimary.disabled=false;dlPng.disabled=false;dlRaw.disabled=false;file.disabled=false;updateButtons()}
 }
}
show(0)
