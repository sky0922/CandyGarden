// 各房間共用入口與工具列，房內進度按娃娃分開保存。
{
  const home = $('#home')
  const scene = $('#scene')
  const visits = new Map()
  let layers = {}
  let key, state, animation, delay, resumeFrame

  // 移除待執行的繪圖工作，暫停時只保留下一幀的函式。
  function cancelDraw() {
    cancelAnimationFrame(animation)
    clearTimeout(delay)
  }

  // 閒置後用延時計時器降低排程次數，完全暫停後不再喚醒。
  function scheduleDraw() {
    if (!resumeFrame || activity.paused || !home.open) return
    animation = requestAnimationFrame(resumeFrame)
  }

  // 只在仍有動作的房間恢復繪製，靜態房間不需更新。
  document.addEventListener('candy-activity', function syncRoom() {
    cancelDraw()
    scheduleDraw()
  })

  // 圖示按鈕保留滑鼠提示與螢幕閱讀器名稱。
  function label(button, icon, name) {
    button.replaceChildren(picture(icon))
    button.title = t(name)
    button.setAttribute('aria-label', button.title)
  }

  // 只在第一次進入房間時建立初始狀態。
  function initial() {
    return {
      pet: {action:6}, bath: {}, bed: {remaining:[], quilt:0}, beauty: {polish:-1},
      cook: {page:0, recipe:-1, added:[], ready:false}, play: {toy:2, count:0, bubbles:[], tracks:[]},
      garden: {crop:'tulip', growth:0}
    }
  }

  // 重新取得娃娃分層，不修改衣櫥的收藏與照片。
  function prepare() {
    const needed = key === 'pet' ? ['portrait'] : ['back','body','head']
    for (const name of needed) {
      layers[name] ??= ctx(C(800,1000))
      layers[name].clearRect(0,0,800,1000)
    }
    const outfit = states[id].slice()
    outfit[4] = 0
    if (key === 'bath' || key === 'bed') outfit[3] = 0
    if (key === 'pet') draw(outfit,null,layers.portrait)
    else draw(outfit, layers)
  }

  // 每顆泡泡分別抽取速度及起點，保留間隔，方便小朋友點選。
  function createBubble([originX,originY]) {
    return {
      originX, originY, x:originX, y:originY,
      phase:Math.random()*Math.PI*2,
      speed:homeSettings.drift.speed*(.65+Math.random()*.65)
    }
  }

  // 畫面與點擊共用最後繪製的座標，重新進房時從上次位置繼續。
  function driftBubbles(seconds) {
    const {horizontal,vertical} = homeSettings.drift
    for (const bubble of state.bubbles) {
      bubble.phase += seconds*bubble.speed
      bubble.x = bubble.originX + horizontal*Math.sin(bubble.phase)
      bubble.y = bubble.originY + vertical*Math.cos(bubble.phase*1.27)
    }
  }

  // 只播放最新動作，避免快速點擊造成多組動畫重疊。
  function animate(effect, ambientOnly = false) {
    cancelDraw()
    const start = performance.now()
    const duration = key === 'pet' ? petSettings.duration[state.action] : homeSettings.actionMs
    let previous = start
    // 靜態偏好下仍短暫顯示操作結果。
    function tick(now) {
      if (!home.open || activity.paused) return
      const floating = key === 'play' && state.toy === 3 && state.bubbles.length && !reduce.matches
      if (floating) driftBubbles(Math.min(.08, Math.max(0, now-previous)/1000))
      previous = now
      const p = ambientOnly ? 1 : Math.min(1, Math.max(0, (now-start)/duration))
      const ambient = !reduce.matches && (roomMagic.active(key, state) || (key === 'pet' && state.sleep))
      if (p === 1) state.comb = state.teeth = false
      // 以完整路程的速度前進，途中折返時只走剩下的距離。
      if (key === 'play' && state.toy < 2) {
        const track = state.tracks[state.toy]
        track.position = reduce.matches ? track.target :
          track.start + Math.sign(track.target-track.start)*Math.min(p,Math.abs(track.target-track.start))
      }
      const still = key === 'pet' && p < 1 ? .45 : 1
      scenery(key, state, layers, reduce.matches ? still : p, p < 1 ? effect : '')
      if (p === 1 && !floating && !ambient) {
        resumeFrame = null
      } else if (activity.interval) {
        delay = setTimeout(scheduleDraw,activity.interval-1)
      } else {
        scheduleDraw()
      }
    }
    resumeFrame = tick
    scheduleDraw()
  }

  // 洗澡增加水面泡沫，沖水清除額外泡沫與洗髮泡沫。
  function wash(i) {
    if (i === 0) state.soap = true
    if (i === 1) state.hair = !state.hair
    if (i === 2) state.teeth = true
    if (i === 3) state.soap = state.hair = state.teeth = false
    if (i === 4) state.duck = !state.duck
    return i === 3 ? 'rinse' : ''
  }

  // 每位娃娃獨立抽完一輪才補滿，跨輪也避開身上的睡衣。
  function changePajamas() {
    if (!state.remaining.length) state.remaining = [...homeSettings.pajamas]
    const choices = state.remaining.slice()
    const last = choices.indexOf(state.pajamas)
    if (last >= 0 && choices.length > 1) choices.splice(last,1)
    state.pajamas = choices[Math.floor(Math.random()*choices.length)]
    state.remaining.splice(state.remaining.indexOf(state.pajamas),1)
  }

  // 首次點棉被先蓋上，再點換款。睡覺蓋被，起床掀被。
  function rest(i) {
    if (i === 0) {
      changePajamas()
    }
    if (i === 1) {
      if (state.covered) state.quilt = (state.quilt+1)%homeSettings.quilts.length
      state.covered = true
    }
    if (i === 2) state.teddy = !state.teddy
    if (i === 3 || i === 4) {
      state.sleep = i === 3
      state.covered = state.sleep
    }
    return state.sleep ? 'star' : 'hearts'
  }

  // 髮色、腮紅及髮飾共用衣櫥復原紀錄，指彩留在梳妝台。
  function styleDoll(i) {
    state.nailEffect = i === 4
    const look = states[id].slice()
    if (i === 0) state.comb = true
    if (i === 1) look[7] = (look[7]+1)%settings.palette.length
    if (i === 2) look[5] = look[5]%2+1
    if (i === 3) look[3] = (look[3]+1)%catalog[3].length
    if (i === 4) state.polish = (state.polish+1)%homeSettings.polish.length
    if (i === 5) {
      state.polish = -1
      look[3] = look[5] = look[7] = 0
    }
    if ([1,2,3,5].includes(i)) {
      change(look)
      prepare()
    }
    return 'sparkle'
  }

  // 選餐後只顯示食材，再依序顯示烹調工具和送餐鍵。
  function kitchenTools() {
    const recipe = homeSettings.recipes[state.recipe]
    if (!recipe) return roomData.cook.pages[state.page].map(recipeCard)
    const choices = [['undo','選料理']]
    if (state.ready) choices.push(['cafe','端上桌'])
    else if (state.added.length === recipe.steps.length) {
      choices.push([recipe.appliance, homeSettings.ingredients[recipe.appliance]])
    } else {
      for (const item of recipe.steps) choices.push([item, homeSettings.ingredients[item]])
    }
    return choices
  }

  // 點一份食材就放入碗中，完成後送到同一位娃娃的餐盤。
  function cook(i) {
    const recipe = homeSettings.recipes[state.recipe]
    state.falling = null
    if (!recipe) {
      state.recipe = roomData.cook.pages[state.page][i]
    } else if (i === 0 || state.ready) {
      state.recipe = -1
      state.added = []
      state.ready = false
      if (i !== 0) {
        home.close()
        document.dispatchEvent(new CustomEvent('candy-serve', {detail:recipe.dish}))
        return
      }
    } else if (state.added.length === recipe.steps.length) {
      state.ready = true
    } else {
      const item = recipe.steps[i-1]
      if (!item || state.added.includes(item)) return
      state.falling = item
      state.added.push(item)
    }
    showTools()
    return state.ready ? 'sparkle' : ''
  }

  // 重新選泡泡會補滿，積木疊到頂後可從頭再玩。
  function play(i) {
    roomMagic.clear()
    state.toy = i
    // 球和車分開記錄位置，0 是左端，1 是右端。
    if (i < 2) {
      const track = state.tracks[i] ??= {position:1, target:1}
      track.start = track.position
      track.target = 1-track.target
    }
    if (i === 3) state.bubbles = homeSettings.bubbles.map(createBubble)
    if (i === 4) state.count = state.count%homeSettings.blocks.length+1
    return 'star'
  }

  // 澆兩次水可採收，餵兔子不消耗作物。
  function grow(i) {
    if (i < 2) {
      state.crop = roomData.garden.tools[i][0]
      state.growth = 0
    }
    if (i === 2) state.growth = Math.min(2,state.growth+1)
    if (i === 3 && state.growth === 2) {
      state.harvest = state.crop
      state.growth = 0
    }
    if (i === 4) state.fed = !state.fed
    return i === 2 ? 'drop' : 'hearts'
  }

  // 黃框提示下一步，灰掉還不能執行的按鈕。
  function guide() {
    const tools = $('#tools').children
    let selected, next
    if (key === 'cook' && state.recipe >= 0) {
      const recipe = homeSettings.recipes[state.recipe]
      for (let i=1; i<tools.length; i++) {
        const used = tools.length > 2 && state.added.includes(recipe.steps[i-1])
        tools[i].disabled = used
        tools[i].classList.toggle('used', used)
        if (!used && !next) next = i
      }
    }
    if (key === 'garden') {
      selected = state.crop === 'tulip' ? 0 : 1
      tools[2].disabled = state.growth === 2
      tools[3].disabled = state.growth !== 2
      next = state.growth === 2 ? 3 : 2
    }
    if (key === 'play') selected = state.toy
    if (key === 'bed') next = state.sleep ? 4 : 3
    if (key === 'bath' && (state.soap || state.hair)) next = 3
    for (const [i, button] of Array.from(tools).entries()) {
      if (selected !== undefined) button.setAttribute('aria-pressed', i === selected)
      button.classList.toggle('hint', i === next)
    }
  }

  // 選擇夥伴後立即換圖，清掉前一隻的睡眠與動畫。
  function selectPet(index) {
    pets.choose(index)
    state.sleep = false
    state.action = 6
    showTools()
    animate('')
  }

  // 不限制操作順序，睡著時點任何照護工具都會醒來。
  function care(i) {
    const wasSleeping = state.sleep
    state.sleep = i === 5 && !wasSleeping
    state.action = i === 5 && !state.sleep ? 6 : i
    if (i === 5 || wasSleeping) {
      pets.controls(state,selectPet)
    }
    return ''
  }

  // 觸發目前房間的指定工具。
  function use(i) {
    const actions = {pet:care, bath:wash, bed:rest, beauty:styleDoll, cook, play, garden:grow}
    const effect = actions[key](i)
    if (!home.open) return
    guide()
    animate(effect)
  }

  // 翻頁只換桌上的樣品，保留娃娃原本的餐廳進度。
  function turnRecipes(page) {
    state.page = page
    cancelDraw()
    resumeFrame = null
    showTools()
    scenery(key,state,layers)
  }

  // 建立工具按鈕，切換語言時沿用進度。
  function showTools() {
    const room = roomData[key]
    home.dataset.room = key
    const browsing = key === 'cook' && state.recipe < 0
    $('#recipePages').hidden = !browsing
    if (browsing) updatePager('recipe',state.page,room.pages.length,turnRecipes)
    $('#roomName').replaceChildren(picture(room.icon), t(room.name))
    $('#tools').replaceChildren()
    const choices = key === 'cook' ? kitchenTools() : room.tools
    for (const [i, [icon, name]] of choices.entries()) {
      const button = document.createElement('button')
      label(button, icon, name)
      button.onclick = use.bind(null,i)
      $('#tools').append(button)
    }
    if (key === 'pet') pets.controls(state,selectPet)
    guide()
  }

  // 進房前停止跳舞，還原這位娃娃的上次進度。
  async function openRoom(roomKey) {
    cancelDraw()
    resumeFrame = null
    layers = {}
    if (!await openWithArt(home,roomKey)) return
    key = roomKey
    if (!visits.has(id)) visits.set(id, initial())
    state = visits.get(id)[key]
    // 每次進臥室都先醒著展示睡衣，保留上次挑選的款式。
    if (key === 'bed') {
      if (!state.pajamas) changePajamas()
      state.sleep = false
      state.covered = false
    }
    if (key === 'pet') {
      state.sleep = false
      state.action = 6
    }
    prepare()
    showTools()
    scenery(key, state, layers)
    if (roomMagic.active(key,state) || (key === 'play' && state.toy === 3)) animate('', true)
  }

  // 點場景可直接操作常用工具，也能瞄準泡泡。
  scene.onclick = function touch(event) {
    if (home.hasAttribute('aria-busy')) return
    if (key === 'pet') {
      if (pets.current()) use(state.sleep ? 5 : event.offsetX*800/scene.clientWidth < 390 ? 4 : 6)
      return
    }
    if (key === 'play' && state.toy === 3) {
      const x = event.offsetX*800/scene.clientWidth
      const y = event.offsetY*840/scene.clientHeight
      for (const [i, bubble] of state.bubbles.entries()) {
        if (Math.hypot(bubble.x-x,bubble.y-y) > homeSettings.drift.hitRadius) continue
        roomMagic.pop(bubble.x,bubble.y)
        state.bubbles.splice(i,1)
        animate(state.bubbles.length ? 'sparkle' : 'trophy')
        return
      }
      if (!state.bubbles.length) use(3)
      return
    }
    if (key === 'cook') {
      const recipe = homeSettings.recipes[state.recipe]
      if (!recipe) {
        if (event.offsetY*840/scene.clientHeight < 475) return
        const count = roomData.cook.pages[state.page].length
        const choice = Math.min(count-1, Math.floor(event.offsetX*count/scene.clientWidth))
        use(choice)
      } else {
        const x = event.offsetX*800/scene.clientWidth
        const y = event.offsetY*840/scene.clientHeight
        if (y < 475) return
        if (state.added.length === recipe.steps.length) {
          use(1)
          return
        }
        // 直接點桌上食材時依實際位置選取，點碗則放入下一份。
        for (const [index, center] of homeSettings.kitchenSpots.entries()) {
          if (Math.abs(center-x) < 63) {
            use(index+1)
            return
          }
        }
        for (const [index, ingredient] of recipe.steps.entries()) {
          if (!state.added.includes(ingredient)) {
            use(index+1)
            break
          }
        }
      }
      return
    }
    // 直接點被面也能換款，點被面上方仍可切換睡眠。
    if (key === 'bed' && state.covered && event.offsetY*840/scene.clientHeight >= homeSettings.quiltTop) {
      use(1)
      return
    }
    const defaults = {
      bath:state.soap || state.hair ? 3 : 0, bed:state.sleep ? 4 : 3,
      beauty:0,
      play:state.toy, garden:state.growth === 2 ? 3 : 2
    }
    use(defaults[key])
  }

  // 各入口等衣櫃準備完畢才開放。
  function syncReady() {
    for (const button of document.querySelectorAll('#rooms button:not(#visit)')) {
      button.disabled = $('#visit').disabled
    }
  }

  // 同步主要操作、房間與返回按鈕的雙語提示。
  function translateHome() {
    label($('#visit'),'cafe','餐廳')
    label($('#random'),'dice','隨機搭配')
    label($('#photo'),'camera','存照片')
    label($('#undo'),'undo','上一步')
    label($('#reset'),'reset','重新搭配')
    label($('#save'),'save','收藏')
    label($('#restore'),'gift','我的收藏')
    label($('#leave'),'close','關閉')
    label($('#back'),'close','關閉')
    $('#rooms').setAttribute('aria-label', t('房間'))
    for (const [name, room] of Object.entries(roomData)) {
      label($('#room-'+name),room.icon,room.name)
    }
    if (home.open && !home.hasAttribute('aria-busy')) showTools()
  }

  for (const name of Object.keys(roomData)) {
    const button = document.createElement('button')
    button.id = 'room-'+name
    button.onclick = openRoom.bind(null,name)
    $('#rooms').append(button)
  }
  $('#back').onclick = home.close.bind(home)
  // 離開房間時移除暫時動作。
  onRoomExit(home, function finish() {
    roomMagic.clear()
    cancelDraw()
    resumeFrame = null
    layers = {}
    scene.width = 800
    $('#tools').replaceChildren()
    $('#roomName').replaceChildren()
    if (state) state.comb = state.teeth = false
  })
  document.addEventListener('candy-language',translateHome)
  new MutationObserver(syncReady).observe($('#visit'),{attributes:true,attributeFilter:['disabled']})
  translateHome()
  syncReady()
}
