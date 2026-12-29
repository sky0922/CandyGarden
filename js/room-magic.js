// 房間特效沿用場景畫布與動畫時鐘，不另外啟動計時器。
const roomMagic = (() => {
  const d = ctx($('#scene'))
  const cfg = homeSettings.magic
  const bursts = []

  // 只在有持續動作的房間更新背景。
  function active(key, state) {
    return key === 'garden' || (key === 'bed' && state.sleep) ||
      (key === 'bath' && (state.soap || state.hair)) ||
      (key === 'cook' && state.ready && !homeSettings.recipes[state.recipe].cold)
  }

  // 每顆泡泡分開計時，連續戳破時不會蓋掉上一朵星光。
  function pop(x, y) {
    if (!reduce.matches) bursts.push({x, y, start:performance.now()})
  }

  // 切換房間或玩具時清除暫時粒子。
  function clear() {
    bursts.length = 0
  }

  // 用柔光包住四角星，星尖在旋轉時逐漸縮小。
  function star(x, y, radius, color, angle) {
    if (radius < .5) return
    d.save()
    d.translate(x,y)
    d.rotate(angle)
    d.shadowColor = color
    d.shadowBlur = radius
    d.fillStyle = color
    d.beginPath()
    d.moveTo(0,-radius)
    for (let i=0; i<4; i++) {
      d.quadraticCurveTo(0,0,radius,0)
      d.rotate(Math.PI/2)
    }
    d.fill()
    d.restore()
  }

  // 從實際觸碰位置向外散開，末段稍微下墜。
  function fireworks() {
    const now = performance.now()
    for (let j=bursts.length-1; j>=0; j--) {
      const burst = bursts[j]
      const p = (now-burst.start)/cfg.popMs
      if (p >= 1) {
        bursts.splice(j,1)
        continue
      }
      for (let i=0; i<16; i++) {
        const a = i*2.4
        const r = (80+i%4*21)*(1-(1-p)**3)
        star(burst.x+Math.cos(a)*r, burst.y+Math.sin(a)*r+55*p*p,
          (11+i%3*5)*Math.sin(Math.PI*Math.sqrt(p)),cfg.colors[i%cfg.colors.length],a+p)
      }
    }
  }

  // 泡泡沿浴缸兩側上升，沖水時在水面濺起小水珠。
  function bath(state, t, p, effect) {
    if (state.soap || state.hair) {
      for (let i=0; i<10; i++) {
        const u = (t*.16+i*.137)%1
        const x = (i%2 ? 676 : 124)+54*Math.sin(t+i*3.5)
        const y = 546-u*439
        const r = 14+i%4*6
        d.globalAlpha = Math.sin(Math.PI*u)*.78
        const fill = d.createRadialGradient(x,y,0,x,y,r)
        fill.addColorStop(0,'#ffffff0a')
        fill.addColorStop(.7,'#dcfaff45')
        fill.addColorStop(.91,cfg.colors[i%cfg.colors.length])
        fill.addColorStop(1,'#ffffffcc')
        d.fillStyle = fill
        d.beginPath()
        d.arc(x,y,r,0,Math.PI*2)
        d.fill()
        d.strokeStyle = 'white'
        d.lineWidth = 3
        d.beginPath()
        d.arc(x,y,r*.73,3.6,4.55)
        d.stroke()
      }
    }
    if (effect !== 'rinse') return
    for (let i=0; i<18; i++) {
      const u = (p*3+i*.17)%1
      d.fillStyle = i%2 ? '#8bddff' : '#ffffff'
      d.beginPath()
      d.ellipse(615+(i%2 ? 1 : -1)*(30+9*i)*u,550-(190+i*9)*u*(1-u),5,9,0,0,7)
      d.fill()
    }
  }

  // 從臥室窗戶灑下月光，讓小星星沿床邊緩慢飄動。
  function moonlight(t) {
    const glow = d.createRadialGradient(125,160,20,125,160,480)
    glow.addColorStop(0,'#fff9c688')
    glow.addColorStop(1,'#e4ebff00')
    d.fillStyle = glow
    d.fillRect(0,0,800,840)
    for (let i=0; i<17; i++) {
      const x = (i%2 ? 687 : 112)+77*Math.sin(i*5+t*.35)
      const y = (i*157+840-(t*14)%840)%840
      star(x,y,8+6*Math.sin(i+t*1.6),'#fff9c7',t*.3)
    }
  }

  // 交錯出現的小鑽光圍繞臉頰或指尖，避開眼睛。
  function diamonds(p, nails) {
    for (let i=0; i<22; i++) {
      const u = (p-i%6*.075)/.62
      if (u<0 || u>1) continue
      const a = i*2.4
      const x = 400+(nails ? 151 : 278)*Math.cos(a)
      const y = (nails ? 700 : 284)+(nails ? 113 : 207)*Math.sin(a)-35*u
      star(x,y,(13+i%4*5)*Math.sin(Math.PI*u),i%2 ? '#fff' : '#ffc8ee',u)
    }
  }

  // 完成時繞餐盤閃金光，只有熱食會冒出蒸氣。
  function cooking(state, t, p) {
    if (!state.ready || p < .74) return
    const u = (p-.74)/.26
    for (let i=0; i<16; i++) {
      const a = i*Math.PI/8
      star(400+190*Math.cos(a),610+152*Math.sin(a),22*Math.sin(Math.PI*u),'#ffdc67',a+u)
    }
    if (homeSettings.recipes[state.recipe].cold) return
    d.lineCap = 'round'
    for (let i=0; i<3; i++) {
      const v = (t*.6+i/3)%1
      const x = 348+i*52
      const y = 539-v*76
      d.strokeStyle = 'rgba(255,255,255,' + .8*Math.sin(v*Math.PI) + ')'
      d.lineWidth = 9
      d.beginPath()
      d.moveTo(x,y)
      d.bezierCurveTo(x-28,y-22,x+28,y-38,x,y-68)
      d.stroke()
    }
  }

  // 花瓣從兩側落下，螢火蟲在花圃附近閃爍，蝴蝶在花朵旁拍翅。
  function garden(t) {
    for (let i=0; i<12; i++) {
      const x = (i%2 ? 684 : 110)+86*Math.sin(t*.75+i*7)
      const y = (i*193+t*42)%890-25
      d.fillStyle = i%2 ? '#ffabc9dc' : '#fff0f5ed'
      d.beginPath()
      d.ellipse(x,y,7,14,t+i,0,7)
      d.fill()
      star(58+i*63,490+90*Math.sin(i+t*.6),7+5*Math.sin(t*2+i*4),'#fff99d',i)
    }
    if (pets.current()) d.translate(114+54*Math.sin(t/.9),244+26*Math.sin(t*1.4))
    else d.translate(178+112*Math.sin(t*.68),425+53*Math.sin(t*1.4))
    d.rotate(.22*Math.sin(t))
    const wing = .35+.65*Math.abs(Math.cos(t*5))
    for (const side of [-1,1]) {
      d.save()
      d.scale(side*wing,1)
      for (const [x,y,r,color] of [[18,-10,19,'#bf91f8'],[14,12,13,'#ffa3cb'],[21,-12,7,'#fff2fa']]) {
        d.fillStyle = color
        d.beginPath()
        d.arc(x,y,r,0,7)
        d.fill()
      }
      d.restore()
    }
    d.fillStyle = '#80517e'
    d.beginPath()
    d.ellipse(0,0,4,18,0,0,7)
    d.fill()
  }

  // 隔離畫布樣式，遵循裝置的減少動態效果偏好。
  function draw(key, state, p, effect) {
    if (reduce.matches) return
    const t = performance.now()/1000
    d.save()
    if (key === 'bath') bath(state,t,p,effect)
    if (key === 'bed' && state.sleep) moonlight(t)
    if (key === 'beauty' && effect === 'sparkle') diamonds(p,state.nailEffect)
    if (key === 'cook') cooking(state,t,p)
    if (key === 'garden') garden(t)
    if (key === 'play' && state.toy === 3) fireworks()
    d.restore()
  }
  return {active, pop, clear, draw}
})()
