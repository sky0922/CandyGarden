// 按一次開始，再按一次或更換造型時停止。每次開始只合成一次衣服和頭部。
const danceButton = $('#dance')
let danceFrame = 0

// 手動停止與到時停止共用收尾，讓寵物和娃娃一起回到待機。
function stopDance() {
  if (!danceFrame) return
  cancelAnimationFrame(danceFrame)
  danceFrame = 0
  danceButton.setAttribute('aria-pressed', 'false')
  danceButton.title = t('跳舞')
  danceButton.setAttribute('aria-label', t('跳舞'))
  draw(states[id])
  idle()
}

// 每次開始跳舞都重新計時，再按一次即可提前停止。
danceButton.onclick = function toggleDance() {
  if (danceFrame) return stopDance()
  clearTimeout(blinkTimer)
  cancelAnimationFrame(frame)
  fx.clearRect(0, 0, 800, 1000)
  danceButton.setAttribute('aria-pressed', 'true')
  danceButton.title = t('停止跳舞')
  danceButton.setAttribute('aria-label', t('停止跳舞'))
  const parts = {}
  for (const name of ['back','body','head']) parts[name] = ctx(C(800,1000))
  draw(states[id], parts)
  const shoes = art[2][states[id][2]]
  const startTime = performance.now()
  const config = settings.dance
  let lastDraw = -Infinity

  // 使用實際經過時間，避免低幀率讓播放時間延長。
  function step(now) {
    const elapsed = now - startTime
    if (activity.paused || elapsed >= config.maxDurationMs) return stopDance()
    if (now-lastDraw < activity.interval-0.5) {
      danceFrame = requestAnimationFrame(step)
      return
    }
    lastDraw = now
    const beat = elapsed*config.bpm/60000
    const phase = beat*Math.PI
    const scale = reduce.matches ? 0.25 : 1
    const sway = Math.sin(phase)*scale
    const dx = config.sway*sway
    const dy = -13*sway*sway
    const angle = config.tilt*Math.PI/180
    g.drawImage(parts.back.canvas,0,0)

    // 重心移向支撐腳，另一腳抬起向外點地。
    for (const side of [-1,1]) {
      const kick = Math.max(0,-side*sway)
      g.save()
      g.translate(400+side*(58.75+kick*31)+dx*.38,824.5-kick*config.lift)
      g.rotate(-side*kick*.22)
      g.fillStyle='#fffbf3'
      g.beginPath()
      g.ellipse(0,-75,44,91,0,0,Math.PI*2)
      g.fill()
      const half = shoes.width/2
      g.drawImage(shoes,side<0?0:half,0,half,shoes.height,-58.75,-59.5,117.5,119)
      g.restore()
    }
    g.save()
    g.translate(400+dx,740+dy)
    g.rotate(sway*angle*.39)
    g.drawImage(parts.body.canvas,-400,-740)
    g.translate(0,-280)
    g.rotate(Math.sin(phase-.38)*angle*.61*scale)
    g.translate(-400,-460)
    g.drawImage(parts.head.canvas,0,0)
    const {w,h,y}=headBox
    g.translate(400-w/2,y)
    g.scale(w/200,h/200)
    const happy = Math.max(0,1-Math.abs(beat%4-2)*2)
    expression(g,id,settings.smile.enabled?happy:0,settings.smile.enabled?happy:0)
    g.restore()

    for(let j=0;j<4;j++){
      const u=(beat/3+j/4)%1
      g.save()
      g.globalAlpha=Math.sin(Math.PI*u)
      g.fillStyle=j%2?'#d94d89':'#9053c9'
      g.font='bold 52px serif'
      g.fillText(j%2?'♪':'♫', (j%2?700:60)+15*Math.sin(u*7),740-510*u)
      g.restore()
    }
    danceFrame=requestAnimationFrame(step)
  }
  danceFrame=requestAnimationFrame(step)
}
