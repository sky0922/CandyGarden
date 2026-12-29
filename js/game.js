
const $=s=>document.querySelector(s),C=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),ctx=c=>c.getContext('2d'),stage=$('#stage'),g=ctx(stage),names=catalog[0].map(item=>item.name)
const art=[]
// 衣櫃保留可直接繪製的圖片，只有裁切或本機授權合照需要複製像素。
async function loadArt(directory){
 // 最後一列供本機合照使用，不影響衣櫥分類。
 const portraits = []
 for (const pet of petList) portraits.push({path:picturePath(pet.key)})
 const rows=await Promise.all([...catalog,portraits].map(row=>Promise.all(row.map(async item=>{
 if(!item.path)return null
 let img=new Image(),url=item.path
 if(directory){
 let parts=item.path.split('/'),dir=directory
 if(dir.name==='assets')parts.shift()
 for(const folder of parts.slice(0,-1))dir=await dir.getDirectoryHandle(folder)
 url=URL.createObjectURL(await (await dir.getFileHandle(parts.at(-1))).getFile())
 }
 img.src=url;await img.decode()
 if(!item.crop && !directory)return img
 // 預覽與實際穿搭共用裁切結果，排除原圖邊緣殘留的圖案。
 const [left,top,width,height] = item.crop || [0,0,img.width,img.height]
 const c = C(width,height)
 ctx(c).drawImage(img,left,top,width,height,0,0,width,height)
 if(directory)URL.revokeObjectURL(url)
 return c
 }))))
 art.splice(0,art.length,...rows)
}
// 衣櫥就緒後開放入口，房間圖片等進房時才載入。
async function start() {
  try {
    await loadArt()
    render()
    danceButton.disabled = false
    $('#visit').disabled = false
  } catch (error) {
    $('#note').textContent = t('找不到圖片，請先解壓縮完整資料夾')
    console.error(error)
  }
}
const colors=settings.backgrounds
// 新角色可指定預設衣鞋，舊角色沿用原本索引。
function base(i) {
  const outfit = catalog[0][i].outfit ?? i
  return [i,outfit,outfit,0,0,0,0,0,0]
}
const states=names.map((_,i)=>base(i)),hist=names.map(()=>[]),fav={}
let id=dollOrder[0],tab=1,timer
revealLook()
try{Object.assign(fav,JSON.parse(localStorage.candyV1))}catch{}
function msg(s){clearTimeout(timer);$('#note').textContent=s;timer=setTimeout(()=>$('#note').textContent=t('{name} 的試衣間',t(names[id])),settings.messageMs)}
// 每位娃娃的寵物與穿搭共用復原上限，不更動已收藏的造型。
function rememberLook() {
  const history = hist[id]
  history.push(states[id])
  if (history.length > settings.historyLimit) history.shift()
}

// 套用新穿搭並更新展示區。
function change(s) {
  rememberLook()
  states[id] = s
  revealLook()
  render()
  pets.cheer()
  animateDoll(true)
}
function set(k,v){let s=states[id].slice();s[k]=v;change(s)}
// 按鈕只建立縮圖，不為每次換裝複製數十張全尺寸畫布。
function btn(parent,label,click,on=false,item) {
  const button = document.createElement('button')
  label = t(label)
  button.onclick = click
  button.className = on ? 'on' : ''
  if (item instanceof HTMLCanvasElement || item instanceof HTMLImageElement) {
    const scale = Math.min(1,settings.thumbnailPixels/Math.max(item.width,item.height))
    const preview = C(Math.round(item.width*scale),Math.round(item.height*scale))
    ctx(preview).drawImage(item,0,0,preview.width,preview.height)
    button.append(preview)
  } else if (item) {
    button.append(item.cloneNode(true))
  }
  button.title = label
  button.setAttribute('aria-label',label)
  button.setAttribute('aria-pressed',String(on))
  if (parent !== '#grid' && parent !== '#tabs') button.append(label)
  $(parent).append(button)
  return button
}
function render(){
stopDance()
pets.sync()
let s=states[id];clearTimeout(timer);$('#note').textContent=t('{name} 的試衣間',t(names[id]))
for(let el of ['#tabs','#grid','#extra'])$(el).replaceChildren()
showDolls()

const pictures=['dress','shoes','crown','purse','lipstick','scene'].map(picturePath)
;['服裝','鞋子','頭飾','手拿','美容','背景'].forEach((name,i)=>{
 const button=btn('#tabs',name,()=>{tab=i+1;render()},tab===i+1)
 const icon=new Image();icon.alt='';icon.src=pictures[i];button.append(icon)
})
const removable=tab>=3&&tab<=5
showItems()
if(removable){
 const clear=btn('#extra','✕',()=>set(tab,0))
 clear.replaceChildren(picture('close'))
 clear.title=t(tab===5?'素顏':'拿下');clear.setAttribute('aria-label',clear.title)
}
if(tab===5||tab===1){let k=tab===5?7:8;settings.palette.forEach(({chip:c,name},i)=>{let a=btn('#extra',i?'':'↺',()=>set(k,i),s[k]===i);a.classList.add('swatch');if(!i)a.replaceChildren(picture('reset'));a.style.background=c;a.title=t(name);a.setAttribute('aria-label',a.title)})}
cancelAnimationFrame(frame);fx.clearRect(0,0,800,1000);draw(s);idle()}
$('#random').onclick=()=>change([id,...[catalog[1].length,catalog[2].length,21,21,21,colors.length,1,1].map(n=>Math.floor(Math.random()*n)),states[id][petSettings.field] ?? 0])
$('#undo').onclick=()=>{if(hist[id].length){states[id]=hist[id].pop();revealLook();render()}else msg(t('已經是最初的造型囉'))}
// 重搭只清除服飾，留下娃娃選好的小夥伴。
$('#reset').onclick = function resetLook() {
  const look = base(id)
  look[petSettings.field] = states[id][petSettings.field] ?? 0
  change(look)
}
$('#save').onclick=()=>{fav[id]=states[id];try{localStorage.candyV1=JSON.stringify(fav);msg(t('已收藏 {name} 的這套穿搭 ♡',t(names[id])))}catch{msg(t('本次遊戲已收藏'))}}
$('#restore').onclick=()=>fav[id]?change(fav[id]):msg(t('先幫這隻娃娃收藏一套吧！'))
$('#photo').onclick=async()=>{
 let a=document.createElement('a')
 try{a.href=pets.photo()}catch{
 if(!window.showDirectoryPicker)return alert(t('請使用 Edge 或 Chrome 開啟遊戲來存照片。'))
 if(!confirm(t('瀏覽器需要讀取本機圖片才能合成照片。請選遊戲裡的 assets 資料夾，這次遊戲只需選一次。')))return
 try{let dir=await window.showDirectoryPicker({mode:'read'});await loadArt(dir);stage.width=800;render();a.href=pets.photo()}catch(e){if(e.name!=='AbortError')alert(t('請選擇遊戲內的 assets 資料夾。'));return}
 }
 a.download=t('{name}的穿搭.png',t(names[id]));a.click()
}

// 將道具的握柄或接觸點對準服裝掌心，跳舞時跟隨身體移動。
function drawProp(context, outfit, prop) {
  const [x,y] = settings.hands[outfit]
  const [gripX,gripY] = settings.grips[prop]
  const size = 128
  context.drawImage(art[4][prop], x-size*gripX/100, y-size*gripY/100, size, size)
}

// 依目前穿搭繪製舞台、跳舞分層或寵物房透明全身像。
function draw(s,parts=null,portrait=null){
let g=portrait ?? (parts?parts.back:ctx(stage))
let [i,out,shoe,hat,prop,face,bg,hair,hue]=s
function oval(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
function stamp(c,x,y,size){g.drawImage(c,x-size/2,y-size/2,size,size)}
if(!portrait){
let grad=g.createLinearGradient(0,0,0,1000);grad.addColorStop(0,colors[bg]);grad.addColorStop(1,'#fff5e9');g.fillStyle=grad;g.fillRect(0,0,800,1000)
for(let j=0;j<50;j++)oval((j*173)%800,(j*97)%1000,6,6,'#ffffff88')
for(let j=0;j<9;j++)oval(j*100,0,69,56,'#ffffffaa')
for(let [x,y] of [[99,240],[710,390],[125,673],[670,780]])stamp(art[7][0],x,y,48)
oval(400,899,315,65,'#c583932f');oval(400,881,315,63,'white');oval(400,881,291,51,colors[bg]);oval(400,879,181,30,'#8a524628')
}
if(!parts)for(let x of [342,458]){oval(x,755,47,100,'#edd2c1');oval(x,767,44,94,'#fffbf3')}
function layer(a,y,w,h,k){g.save();if(k)g.filter='hue-rotate('+settings.palette[k].hue+'deg)';g.drawImage(a,400-w/2,y,w,h);g.restore()}
let a=art[2][shoe];if(!parts)layer(a,884-119,235,119)
if(parts)g=parts.body
a=art[1][out];layer(a,453,Math.min(532,310*a.width/a.height),320,hue)
if(prop)drawProp(g,out,prop)
if(parts)g=parts.head
a=art[0][i];let w=Math.min(556,440*a.width/a.height),h=w*a.height/a.width,y=492-h+(catalog[0][i].neckOffset ?? (i===17?85:i===10?14:0));let cheek=y+h-h*[.21,.20,.21,.22,.20,.21,.17,.21,.20,.21,.21,.19,.22,.20,.20,.21,.20,.36,.21,.22,.32,.15,.25,.14,.13,.24,.22,.14,.22,.26,.18,.18][i];if(hair){
 let c=C(a.width,a.height),d=ctx(c)
 d.drawImage(a,0,0);d.globalCompositeOperation='source-atop'
 d.translate(a.width/2,(cheek-y-30)*a.height/h);d.scale(a.width*.32,125*a.height/h)
 let tint=d.createRadialGradient(0,0,.86,0,0,1.11)
 tint.addColorStop(0,'transparent');tint.addColorStop(1,settings.palette[hair].hair+'78')
 d.fillStyle=tint;d.fillRect(-8,-8,16,16);a=c
}
headBox={y,w,h};layer(a,y,w,h,0)
if(hat)stamp(art[3][hat],400,Math.max(75,y+40),120)
if(face)for(let j of [-1,1]){let x=400+w*[.22,.20,.22,.19,.235,.245,.29,.265,.20,.23,.20,.24,.24,.18,.20,.23,.23,.20,.24,.21,.22,.19,.22,.20,.20,.23,.18,.22,.18,.23,.22,.23][i]*j;if(face<3)oval(x,cheek,31,17,face===1?'#fa447b77':'#ff874e88');else stamp(art[5][face],x,cheek,40)}
}
