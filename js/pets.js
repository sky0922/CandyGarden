// 舊收藏沒有寵物欄位時，預設由布丁陪伴。
const pets = (() => {
  const button = $('#companion')
  let timer, shown
  // 從目前娃娃讀取夥伴，負值表示暫時隱藏。
  function current() {
    return petList[states[id][petSettings.field] ?? 0]
  }

  // 照片與主畫面使用相同的舞台比例。
  function fit() {
    const scale = Math.min(stage.clientWidth/800,stage.clientHeight/1000)
    Object.assign(button.style,{
      left:stage.offsetLeft+stage.clientWidth/2-376*scale+'px',
      top:stage.offsetTop+stage.clientHeight/2+151*scale+'px',
      width:242*scale+'px',height:242*scale+'px'
    })
  }

  // 更新常駐夥伴，避免換娃娃後仍播放上一隻的動作。
  function sync() {
    const pet = current()
    button.hidden = !pet
    if (pet) {
      button.title = t(pet.name)
      button.setAttribute('aria-label',button.title)
    }
    if (shown === pet) return
    shown = pet
    clearTimeout(timer)
    button.classList.remove('joy')
    button.replaceChildren()
    if (pet) button.append(picture(pet.key),picture(pet.key+'-smile'))
  }

  // 輕觸或換裝時，舉爪兩次並飄出愛心。
  function cheer() {
    if (!shown || activity.paused || document.querySelector('dialog[open]')) return
    clearTimeout(timer)
    button.firstChild.src = picturePath(shown.key+'-joy')
    button.classList.remove('joy')
    void button.offsetWidth
    button.classList.add('joy')
    timer = setTimeout(syncPose,1200)
  }

  // 回到原本的坐姿。
  function syncPose() {
    button.classList.remove('joy')
    if (shown) button.firstChild.src = picturePath(shown.key)
  }

  // 讓使用者可以還原上一個選擇，保留原穿搭的所有欄位。
  function choose(index) {
    if ((states[id][petSettings.field] ?? 0) === index) return
    rememberLook()
    states[id] = states[id].slice()
    states[id][petSettings.field] = index
    sync()
  }

  // 合照使用與服裝相同的本機讀取授權，避免污染原舞台。
  function photo() {
    const copy = C(800,1000)
    const d = ctx(copy)
    d.drawImage(stage,0,0)
    if (current()) stamp(d,art[catalog.length][petList.indexOf(current())],145,772,242)
    return copy.toDataURL()
  }

  // 保持圖片長寬比，座標以中心點計算。
  function stamp(d,image,x,y,size) {
    const scale = size/Math.max(image.width,image.height)
    const w = image.width*scale, h = image.height*scale
    d.drawImage(image,x-w/2,y-h/2,w,h)
  }

  // 用透明獨立圖層繪製各場景的寵物和道具。
  function sprite(d,key,x,y,size) {
    stamp(d,homeArt.get(key),x,y,size)
  }

  // 原房間保留主要玩具、桌面及被子的操作區。
  function visit(d,key,s,p) {
    const pet = current()
    if (!pet) return
    const jump = Math.abs(Math.sin(p*Math.PI*2))
    const joy = p > 0 && p < .93 ? '-joy' : ''
    if (key === 'bed') {
      sprite(d,pet.key+(s.sleep ? '-nap' : joy),647,693-(s.sleep ? 0 : jump*32),245)
    }
    if (key === 'garden') {
      const wave = reduce.matches ? 0 : Math.sin(performance.now()/900)
      sprite(d,pet.key+joy,111+wave*33,401-jump*40,152)
    }
    if (key === 'play') {
      let x = 644, y = 663
      if (s.toy === 0) {
        x = 155+480*s.tracks[0].position
        y = 522+142*jump
      } else if (s.toy === 3 && s.bubbles.length) {
        x = Math.max(101,Math.min(699,s.bubbles[0].x))
        y = 724-jump*52
      } else if (s.toy === 1) y = 490
      sprite(d,pet.key+joy,x,y,185)
    }
    if (key === 'cafe') {
      sprite(d,pet.key+joy,147,573-jump*15,215)
      sprite(d,pet.key+'-food',153,694,135)
    }
  }

  // 房間內的選擇器只顯示圖片，使用標準按鈕支援鍵盤及雙語提示。
  function controls(state,select) {
    const row = $('#roomName')
    row.replaceChildren()
    for (const pet of [...petList,{name:'隱藏寵物'}]) {
      const index = pet.key ? petList.indexOf(pet) : petSettings.hidden
      const choice = document.createElement('button')
      const image = pet.key ? picture(pet.key) : new Image()
      if (!pet.key) {
        image.src = 'assets/home/pet-hide.svg'
        image.className = 'illustration'
        image.alt = ''
      }
      choice.append(image)
      choice.title = t(pet.name)
      choice.setAttribute('aria-label',choice.title)
      choice.setAttribute('aria-pressed',String(pet.key === current()?.key))
      choice.onclick = select.bind(null,index)
      row.append(choice)
    }
    const pet = current()
    const tools = $('#tools').children
    for (const tool of tools) tool.disabled = !pet
    if (!pet) return
    tools[0].replaceChildren(picture(pet.key+'-food'))
    tools[3].replaceChildren(picture(pet.toy))
    tools[5].replaceChildren(picture(state.sleep ? 'sun' : 'moon'))
    tools[5].title = t(state.sleep ? '起床' : '睡覺')
    tools[5].setAttribute('aria-label',tools[5].title)
  }

  // 獨立動作一次播完，點另一個工具能立即接手。
  function room(d,state,layers,p) {
    d.drawImage(homeArt.get('pet-room'),0,0,800,840)
    const pet = current()
    const action = state.action
    const active = p < 1 && pet
    const wave = Math.sin(p*Math.PI)
    const bounce = Math.abs(Math.sin(p*Math.PI*3))
    const hug = action === 4 ? Math.min(1,4*p,4*(1-p)) : 0
    const play = action === 3 ? wave : 0
    const wash = action === 2 && active && p < .85
    const center = pet ? 235+125*hug : 400
    d.save()
    d.translate(center-320,30)
    d.scale(.8,.8)
    d.drawImage(layers.portrait.canvas,0,0)
    if (hug > .65 || state.sleep || (active && p > .74)) {
      d.translate(400-headBox.w/2,headBox.y)
      d.scale(headBox.w/200,headBox.h/200)
      expression(d,id,1,state.sleep ? 0 : 1)
    }
    d.restore()
    if (!pet) return
    if (state.sleep) {
      d.fillStyle = '#35286557'
      d.fillRect(0,0,800,840)
      sprite(d,'moon',664,153,136)
      const breath = reduce.matches ? 0 : Math.sin(performance.now()/650)*3
      sprite(d,pet.key+'-nap',566,603+breath,393)
      return
    }
    const x = 587-227*hug-141*play*Math.cos(p*Math.PI)
    const eat = action === 0 && active && p < .78
    const y = 548-55*hug+(eat ? 41*bounce : 0)-(action === 3 ? 64*bounce : 0)-(wash ? 40 : 0)
    const happy = active && !eat && !wash && (action !== 3 || p > .68)
    const size = 341-118*hug-57*play
    const calm = active && (action === 1 || action === 4 || (eat && bounce > .55))
    const pose = calm ? '-smile' : happy ? '-joy' : ''
    d.save()
    d.translate(x,y)
    if (active && (action === 6 || action === 1)) d.rotate(.12*Math.sin(4*Math.PI*p))
    sprite(d,pet.key+pose,0,0,size)
    d.restore()
    if (eat) sprite(d,pet.key+'-food',578,710,207)
    if (action === 1 && active) sprite(d,'comb',x+98*Math.sin(4*Math.PI*p),390+32*bounce,154)
    if (wash) {
      d.drawImage(homeArt.get('tub'),383,586,410,166)
      sprite(d,'foam',580,606,204)
      if (p < .5) sprite(d,'foam',581,366,134)
      else {
        sprite(d,'rainhead',694,270,157)
        for (let i=0;i<7;i++) sprite(d,'drop',516+i*25,297+(p*1100+i*47)%194,31)
      }
    }
    if (action === 3 && active) {
      // 玩具由娃娃手邊拋出，落在毛孩前方再一起回到地毯。
      const toss = Math.min(1,p*2)
      const toyX = 325+365*toss
      const toyY = 486+206*toss-275*Math.sin(Math.PI*toss)
      sprite(d,pet.toy,toyX,toyY,113)
    }
    if (happy) sprite(d,'hearts',x+99+102*hug,y-size*.46-75*p,123)
  }

  button.style.setProperty('--pet-beat',60/settings.dance.bpm+'s')
  // 暫停時清掉短暫的舉爪動作。
  document.addEventListener('candy-activity', function restPet() {
    if (!activity.paused) return
    clearTimeout(timer)
    syncPose()
  })
  button.onclick = cheer
  new ResizeObserver(fit).observe(stage)
  return {current,choose,sync,cheer,photo,visit,controls,room}
})()
