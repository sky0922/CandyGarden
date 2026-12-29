// 以 800 × 840 畫布繪製房間，與衣櫥共用娃娃的五官座標。
const scenery = (() => {
  const d = ctx($('#scene'))

  // 繪製圓角家具及裝飾。
  function box(x, y, w, h, color, radius = 25) {
    d.fillStyle = color
    d.beginPath()
    d.roundRect(x, y, w, h, radius)
    d.fill()
  }

  // 繪製置中的圖示。
  function icon(symbol, x, y, size = 78) {
    paintPicture(d, symbol, x, y, size)
  }

  // 蓮蓬頭的出水面中心在畫布 (657, 141)，水滴只落到浴缸水面。
  function shower(progress) {
    d.save()
    d.lineCap = 'round'
    for (let i=0; i<25; i++) {
      const fraction = (progress*2 + i*.38197)%1
      const x = 657 + (i%7-3)*(11+fraction*8) - fraction*38
      const y = 141 + fraction*407
      d.strokeStyle = '#68c7f3cc'
      d.lineWidth = 7
      d.beginPath()
      d.moveTo(x,y)
      d.lineTo(x-1,y+13)
      d.stroke()
      box(x-2,y+2,3,7,'#ffffffcc')
    }
    d.restore()
  }

  // 牆面、窗景、戶外草地與家具。
  function backdrop(key, state) {
    const [top, bottom] = roomData[key].colors
    const sky = d.createLinearGradient(0, 0, 0, 840)
    sky.addColorStop(0, top)
    sky.addColorStop(1, bottom)
    d.fillStyle = sky
    d.fillRect(0, 0, 800, 840)
    if (key === 'garden') {
      icon('sun', 110, 110, 130)
      icon('cloud', 655, 133, 160)
      icon('tree', 100, pets.current() ? 260 : 414, 268)
      if (pets.current()) box(-55, 437, 286, 141, '#9ddd85', 72)
      box(-60, 520, 920, 400, '#9ddd85', 135)
      for (let i=0; i<16; i++) icon('flower', i*53, 560+i%3*40, 32)
      return
    }
    for (let i=0; i<10; i++) box(i*80, 0, 38, 840, '#ffffff22', 0)
    box(0, 610, 800, 230, '#edbb9f', 0)
    box(0, 600, 800, 20, '#fff5e8', 0)
    if (key === 'bath') {
      for (let i=0; i<8; i++) box(0, i*80, 800, 4, '#ffffff75')
      box(30, 305, 177, 24, 'white')
      icon('shampoo', 88, 256)
      icon('sponge', 165, 264, 63)
      d.drawImage(homeArt.get('rainhead'), 601, 25, 202, 137)
    } else if (key === 'bed') {
      box(30, 50, 195, 236, 'white', 86)
      box(43, 63, 169, 210, state.sleep ? '#39326d' : '#a6eaff', 76)
      icon(state.sleep ? 'moon' : 'sun', 125, 160, 108)
      box(48, 300, 704, 540, '#c77ba0', 110)
      box(78, 338, 644, 490, '#ffe6ee', 100)
      icon('star', 669, 118)
    } else if (key === 'beauty') {
      box(54, 34, 692, 720, '#fff4cf', 330)
      box(93, 76, 614, 636, '#ceebf5', 300)
      for (let i=0; i<12; i++) {
        const angle = i*Math.PI/6
        box(382+326*Math.cos(angle), 376+336*Math.sin(angle), 36, 36, 'white', 18)
      }
    } else {
      for (let i=0; i<10; i++) {
        box(i*80, -55, 80, 116, i%2 ? '#fff9e8' : '#fa97a5', 40)
      }
      if (key === 'play') {
        icon('balloon', 97, 211, 134)
        icon('kite', 700, 212, 126)
      }
    }
  }

  // 睡衣覆蓋原服裝，睡眠與笑容使用原本的表情模組。
  function doll(key, state, layers, happy) {
    if (key === 'bed') {
      d.drawImage(homeArt.get(state.pajamas), 183, 438, 434, 408)
    } else if (key === 'bath') {
      // 浴巾蓋到水面，避免原本的裙襬穿出澡盆。
      box(241, 443, 318, 172, '#fff7e9', 80)
    } else d.drawImage(layers.body.canvas, 0, 0)
    d.drawImage(layers.head.canvas, 0, 0)
    if (state.sleep || happy) {
      d.save()
      d.translate(400-headBox.w/2, headBox.y)
      d.scale(headBox.w/200, headBox.h/200)
      expression(d, id, 1, state.sleep ? 0 : 1)
      d.restore()
    }
  }

  // 泡沫與刷牙位置依目前娃娃的嘴巴調整。
  function bath(s, wave) {
    d.drawImage(homeArt.get('tub'), 8, 506, 784, 318)
    // 水面底層始終遮住浴巾和身體，沖水只清除上層與頭上的泡沫。
    icon('foam', 253, 482, 232)
    icon('foam', 547, 482, 232)
    icon('foam', 400, 489, 256)
    if (s.soap) {
      icon('foam', 149, 491, 192)
      icon('foam', 651, 491, 192)
      icon('foam', 280, 448, 188)
      icon('foam', 520, 448, 188)
      icon('foam', 400, 502, 184)
    }
    if (s.hair) {
      const top = Math.max(70,headBox.y+51)
      icon('foam', 328, top, 212)
      icon('foam', 451, top+10, 172)
    }
    if (s.teeth) {
      // 刷毛中心位在原圖 (122,53)，只沿嘴巴左右小幅移動。
      const mouthX = 400 + headBox.w/200
      const mouthY = headBox.y + headBox.h*features[id][5]/200
      const scale = .32
      icon('foam', mouthX, mouthY, 68)
      d.drawImage(homeArt.get('toothbrush'), mouthX-122*scale+wave*10,
        mouthY-53*scale, 627*scale, 170*scale)
    }
    if (s.duck) icon('duck', 160+wave*16, 488, 121)
  }

  // 只在蓋被時繪製選定款式，掀開後露出睡衣。
  function bed(s) {
    if (s.teddy) icon('bear', 535, 569, 240)
    if (s.covered) {
      const quilt = homeSettings.quilts[s.quilt]
      d.drawImage(homeArt.get(quilt), 31, homeSettings.quiltTop, 738, 302)
    }
    if (s.sleep) {
      box(0, 0, 800, 840, '#30276755', 0)
      icon('sleep', 658, 202, 125)
    }
  }

  // 在梳妝台上顯示手部與目前指彩。
  function beauty(s, wave) {
    box(0, 644, 800, 210, '#ef9fb7')
    box(0, 637, 800, 40, '#fff0d1')
    icon('lipstick', 119, 690, 126)
    icon('bow', 674, 705, 119)
    if (s.comb) icon('comb', 225+wave*45, 209+wave*70, 150)
    d.save()
    d.translate(238, 554)
    d.scale(.52,.52)
    d.drawImage(homeArt.get('hand'),0,0,627,627)
    if (s.polish >= 0) {
      for (const [x,y,angle] of homeSettings.nails) {
        d.save()
        d.translate(x,y)
        d.rotate(angle)
        box(-22,-21,44,42,homeSettings.polish[s.polish],15)
        box(-14,-13,8,11,'#ffffffbb',4)
        d.restore()
      }
    }
    d.restore()
  }

  // 桌上依頁面均分樣品位置，再讓材料逐個飛進碗裡，最後呈現烹調和成品。
  function cook(s, progress) {
    box(0, 523, 800, 340, '#df9f78')
    box(0, 537, 800, 284, '#ffedd4')
    for (let x=0; x<800; x+=70) box(x,537,34,284,'#ffb5be33',0)
    const recipe = homeSettings.recipes[s.recipe]
    if (!recipe) {
      const samples = roomData.cook.pages[s.page]
      const width = 800/samples.length
      for (const [i,index] of samples.entries()) {
        const x = (i+.5)*width
        icon('plate', x, 685, width*.94)
        icon(recipeCard(index)[0], x, 644, width*.74)
      }
      return
    }
    const [result] = recipeCard(s.recipe)
    if (s.ready) {
      if (recipe.appliance === 'plate' && progress < .74) {
        icon('plate',400,687,340)
        for (const [i,item] of recipe.steps.entries()) {
          const lift = Math.max(0,1-(progress-i*.14)*3)
          icon(item,400,655-32*i-145*lift,196)
        }
      } else if (progress < .3 && !recipe.cold) {
        const mixing = recipe.appliance !== 'pot'
        icon(mixing ? 'batter' : 'pot',400,652,302)
        icon(mixing ? 'whisk' : 'spoon',435+57*Math.sin(progress*38),516,163)
      } else if (progress < .74) {
        icon(recipe.appliance,400+12*Math.sin(progress*38),629,325)
        icon('sparkle',601,526,113)
      } else {
        icon('plate',400,671,345)
        icon(result,400,607,285)
        icon('arrow',606,661,96)
        icon('cafe',716,661,120)
      }
      return
    }
    icon('bowl',400,671,343)
    for (const [i,item] of recipe.steps.entries()) {
      const startX = homeSettings.kitchenSpots[i]
      const added = s.added.includes(item)
      const p = !added ? 0 : item === s.falling ? Math.min(1,progress*2) : 1
      const endX = 325+i*75
      icon(item,startX+(endX-startX)*p,651-50*p-155*Math.sin(p*Math.PI),110-12*p)
    }
    if (s.added.length === recipe.steps.length && progress >= .5) {
      icon('arrow',614,655,86)
      icon(recipe.appliance,718,647,140)
    }
  }

  // 玩具動畫與泡泡使用同一組點擊座標。
  function play(s) {
    box(18, 659, 764, 165, '#fff3d7', 82)
    if (s.toy === 0) {
      const position = s.tracks[0].position
      const bounce = Math.abs(Math.sin(position*2*Math.PI))
      icon('ball', 140+510*position, 713-(pets.current() ? 203 : 300)*bounce, 202)
    }
    if (s.toy === 1) {
      const {position, target} = s.tracks[1]
      // 原圖車頭朝左，往右時只翻轉車子，不影響房間和娃娃。
      d.save()
      d.translate(133+532*position, 701)
      if (target === 1) d.scale(-1,1)
      icon('car', 0, 0, 262)
      d.restore()
    }
    if (s.toy === 2) icon('bear', 399, 638, 333)
    if (s.toy === 3) {
      for (const bubble of s.bubbles) icon('bubble', bubble.x, bubble.y, 185)
    }
    if (s.toy === 4) {
      for (let i=0; i<s.count; i++) {
        icon(homeSettings.blocks[i], 400, 739-i*94, 135)
      }
    }
  }

  // 同一花圃可交替種植花朵及水果，採收後留在籃中。
  function garden(s, wave) {
    box(25, 695, 397, 129, '#bc7655', 56)
    box(12, 674, 423, 52, '#eca781')
    for (let i=0; i<3; i++) {
      const x = 95+i*130
      icon('sprout', x, 642-s.growth*14, 94+s.growth*23)
      if (s.growth === 2) icon(s.crop, x, 542, 113)
    }
    icon('bunny', 693, 285-wave*18, 171)
    if (s.fed) icon('carrot', 709, 339, 83)
    icon('table',609,702,304)
    if (s.harvest) {
      const flowers = s.harvest === 'tulip'
      icon(flowers ? 'vase' : 'strawberries',609,flowers ? 491 : 521,flowers ? 237 : 202)
    }
  }

  // 合成目前房間、角色和短暫的動作回饋。
  function paint(key, state, layers, progress = 1, effect = '') {
    const wave = Math.sin(progress*Math.PI*4)
    if (key === 'pet') return pets.room(d,state,layers,progress)
    backdrop(key, state)
    doll(key, state, layers, progress < .72)
    const rooms = {bath, bed, beauty, cook, play, garden}
    rooms[key](state, key === 'play' || key === 'cook' ? progress : wave)
    if (effect === 'rinse') shower(progress)
    else if (effect === 'drop') {
      for (let i=0; i<12; i++) icon('drop', 93+i*54, 150+(progress*510+i*81)%480, 44)
    } else if (effect) icon(effect, 657, 405-progress*154, 96)
    pets.visit(d,key,state,progress)
    roomMagic.draw(key, state, progress, effect)
  }
  return paint
})()
