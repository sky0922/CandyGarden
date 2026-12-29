// Facial landmarks in a 200 × 200 local coordinate system.
// Eye spacing, height, lid radii, lid color, mouth height and half-width.
const features=[
 [31,138,18,23,'#b96843',161,10],[32,127,21,24,'#ffdac4',151,10],
 [34,116,14,25,'#d2eddf',135,11],[34,111,15,25,'#ffebd3',136,11],
 [35,118,17,23,'#402f2b',143,12],[39,124,20,25,'#eaccfa',151,12],
 [46,138,22,18,'#fff3ed',155,14],[41,121,20,24,'#efa456',147,12],
 [32,133,18,23,'#ffd4b5',156,10],[38,117,14,20,'#eea94f',141,11],
 [31,126,17,24,'#ffdabd',151,10],[37,133,21,20,'#fff5ee',153,12],
 [37,124,18,22,'#f78b39',152,12],[34,119,16,25,'#b5adb3',154,10],
 [32,132,18,23,'#edab7f',156,10],[32,127,16,24,'#fff1df',153,8],
 [43,121,19,22,'#fff8f4',144,13],[35,108,19,21,'#ffcaac',130,11],
 [38,127,18,24,'#ffead2',153,10],[36,110,16,18,'#ffb845',136,12],
 [34,108,18,23,'#cbe9e7',150,13],[30,130,20,21,'#ffc59e',161,11],
 [36,118,21,23,'#ffb66f',159,14],[32,136,21,22,'#b56544',169,12],
 [31,140,20,22,'#ffd5ae',169,12],[36,121,22,24,'#eee2de',158,14],
 [28,127,18,22,'#ca8055',160,11],[34,136,22,21,'#e8a675',168,13],
 [28,125,19,22,'#ffd3ba',158,10],[36,125,20,21,'#ffde7c',149,12],
 [37,138,21,21,'#ffceb0',168,15],[40,136,22,21,'#fdc399',171,17]
]
// 疊加眨眼、腮紅和笑容。已有完整笑容的頭像保留原圖嘴型。
function expression(d,i,blink,smile){
 const [space,y,rx,ry,color,mouth,mw]=features[i]
 d.save()
 for(const side of [-1,1]){
  const x=101+side*space
  d.save()
  d.translate(x,y)
  if(blink){
   d.save()
   d.translate(side*2,0);d.scale(rx*1.16,ry*1.03)
   const lid=d.createRadialGradient(0,0,0,0,0,1.23)
   lid.addColorStop(0,color);lid.addColorStop(.81,color);lid.addColorStop(1,color+'00')
   d.fillStyle=lid;d.globalAlpha=blink;d.fillRect(-1.3,-1.3,2.6,2.6)
   d.restore()
   d.globalAlpha=blink;d.strokeStyle=i===4?'#150f10':'#402127';d.lineWidth=3.4;d.lineCap='round'
   d.beginPath();d.moveTo(-rx*.73,2);d.quadraticCurveTo(0,smile>0?-11:11,rx*.73,2);d.stroke()
  }
  if(smile){
   d.globalAlpha=smile*.65
   d.translate(side*4,ry+6);d.scale(17,10)
   const blush=d.createRadialGradient(0,0,0,0,0,1)
   blush.addColorStop(0,'#ff588c75');blush.addColorStop(1,'#ff588c00')
   d.fillStyle=blush;d.fillRect(-1,-1,2,2)
  }
  d.restore()
 }
 if(smile && !catalog[0][i].keepSmile){
  d.globalAlpha=smile;d.translate(101,mouth)
  d.strokeStyle=i===16?'#ac520e':'#852526';d.lineCap='round';d.lineWidth=2
  for(let sign of [-1,1]){
   d.beginPath();d.moveTo(sign*(mw-2),2);d.quadraticCurveTo(sign*mw,3,sign*(mw+4*smile),-3*smile);d.stroke()
  }
 }
 d.restore()
}

const effects=document.createElement('canvas')
effects.width=800;effects.height=1000;effects.setAttribute('aria-hidden','true')
stage.after(effects)
const fx=effects.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let headBox,frame,blinkTimer
const {blink:eyes,smile:grin,magic:spellConfig}=settings
// 開房間時不在對話框後方播放待機或換裝特效。
function wardrobeActive() {
  return !activity.paused && !activity.interval && !danceFrame && !document.querySelector('dialog[open]')
}

// 只在玩家使用衣櫃時安排下一次眨眼。
function idle(){
 clearTimeout(blinkTimer)
 if(!eyes.enabled||reduce.matches||!wardrobeActive())return
 blinkTimer=setTimeout(()=>animateDoll(false),eyes.minMs+Math.random()*(eyes.maxMs-eyes.minMs))
}
// 在前景播放表情和換裝特效。
function animateDoll(magic){
 if(!wardrobeActive())return
 cancelAnimationFrame(frame);clearTimeout(blinkTimer)
 fx.clearRect(0,0,800,1000)
 if(reduce.matches||!headBox||document.hidden)return
 const smileMs=grin.enabled?grin.durationMs:0
 const spellMs=spellConfig.enabled?spellConfig.durationMs:0
 const duration=magic?Math.max(smileMs,spellMs):eyes.durationMs
 if(duration<=0){idle();return}
 const start=performance.now()
 function tick(now){
  const t=now-start
  fx.clearRect(0,0,800,1000)
  if(t>=duration){idle();return}
  // 將動作進度換算到原始動畫的時間軸，縮放時保留表情節奏。
  const phase=magic?(smileMs>0?t/smileMs*1150:1150):t/duration*210
  const smile=magic?Math.max(0,Math.min(1,(phase-90)/140,(1150-phase)/300)):0
  const blink=Math.max(0,Math.min(1,magic?(205-Math.abs(phase-460))/55:(105-Math.abs(phase-105))/55))
  const {w,h,y}=headBox
  fx.save();fx.translate(400-w/2,y);fx.scale(w/200,h/200)
  expression(fx,id,blink,smile);fx.restore()
  if(magic&&t<spellMs)spell(t/spellMs*1150)
  frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}
function spell(t){
 const cfg=spellConfig
 if(cfg.ribbon){
 const p=Math.min(1,t/970)
 fx.save()
 fx.globalAlpha=Math.sin(Math.PI*p)*.85
 fx.lineCap='round';fx.shadowColor=cfg.ribbonGlow;fx.shadowBlur=14
 // A rising ribbon trails the spark around the dress.
 for(let j=0;j<28;j++){
  const u=p-j*.006
  if(u<.006)break
  const x=v=>400+267*Math.cos(v*10),y=v=>855-430*v+49*Math.sin(v*10)
  fx.strokeStyle=j%2?'#fff5df':'#fff';fx.lineWidth=cfg.ribbonWidth*(1-j*.22/7)
  fx.beginPath();fx.moveTo(x(u),y(u));fx.lineTo(x(u-.006),y(u-.006));fx.stroke()
 }
 fx.restore()
 }
 for(let j=0;j<cfg.starCount;j++){
  const u=(t-(j*97)%540)/600
  if(u<0||u>1)continue
  const a=j*2.4,r=165+(j*37)%120+55*u
  fx.save();fx.translate(400+Math.cos(a)*r,555+Math.sin(a)*r*1.17-100*u)
  fx.rotate(u*1.5);fx.globalAlpha=Math.sin(u*Math.PI)
  const size=cfg.starScale*(10+j%5*5)*fx.globalAlpha
  fx.shadowBlur=15;fx.shadowColor=cfg.starGlow;fx.fillStyle=cfg.starColors[j%cfg.starColors.length]
  fx.beginPath();fx.moveTo(0,-size)
  for(let k=0;k<4;k++){fx.quadraticCurveTo(0,0,size,0);fx.rotate(Math.PI/2)}
  fx.fill();fx.restore()
 }
}
// 回到衣櫃只恢復眨眼，不自動重新跳舞。
function syncWardrobe() {
  if (activity.paused || document.querySelector('dialog[open]')) stopDance()
  cancelAnimationFrame(frame)
  clearTimeout(blinkTimer)
  fx.clearRect(0,0,800,1000)
  if (headBox && wardrobeActive()) idle()
}
document.addEventListener('candy-activity',syncWardrobe)
reduce.addEventListener('change',()=>{if(!reduce.matches)idle()})
if(spellConfig.onClick)stage.addEventListener('click',()=>animateDoll(true))
start()
