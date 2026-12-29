// 餐廳只保留本次遊戲的進食進度，沿用衣櫥的畫布和五官座標。
{
  const config = cafeSettings
  const room = $('#cafe')
  const guest = $('#guest')
  const brush = ctx(guest)
  const plate = $('#plate')
  const food = $('#morsel')
  const message = $('#reaction')
  const fullness = $('#fullness')
  const meals = new Map()
  let meal, mouth, drag, animation
  fullness.max = config.capacity

  // 顯示目前份量，吃完時留下空盤。
  function serve() {
    const dish = config.courses[meal.course][2][meal.index]
    const [icon, name] = dish.split(' ')
    const size = guest.clientWidth * (0.07 + 0.09 * meal.left / config.bites)
    plate.style.fontSize = food.style.fontSize = size + 'px'
    plate.replaceChildren()
    if (meal.left) plate.append(picture(icon))
    food.replaceChildren(picture(icon))
    plate.disabled = !meal.left
    plate.setAttribute('aria-label', t(name) + ' · ' + t('剩下 {n} 口', meal.left))
    fullness.value = meal.total
  }

  // 換餐時補滿新的一份。
  function order(course, index) {
    if (animation || drag) return
    Object.assign(meal, {course, index, left: config.bites})
    message.textContent = t(config.courses[course][2][index].split(' ')[1]) + ' × ' + meal.left
    showMenu()
    serve()
  }

  // 產生分類與餐點按鈕，切換分類時先上第一道。
  function showMenu() {
    $('#courses').replaceChildren()
    $('#dishes').replaceChildren()
    for (const [number, course] of config.courses.entries()) {
      const button = document.createElement('button')
      button.append(picture(course[2][0].split(' ')[0]))
      button.title = t(course[0])
      button.setAttribute('aria-label', button.title)
      if (number === meal.course) button.className = 'hot'
      button.onclick = order.bind(null, number, 0)
      $('#courses').append(button)
    }
    for (const [index, dish] of config.courses[meal.course][2].entries()) {
      const button = document.createElement('button')
      const [symbol, name] = dish.split(' ')
      button.append(picture(symbol))
      button.title = t(name)
      button.setAttribute('aria-label', button.title)
      button.setAttribute('aria-pressed', meal.left > 0 && meal.index === index)
      button.onclick = order.bind(null, meal.course, index)
      $('#dishes').append(button)
    }
  }

  // 在獨立畫布上畫張嘴、咀嚼與笑臉，保留原本的穿搭。
  function paint(t = 0, hungry = false) {
    brush.drawImage(stage, 0, 0)
    brush.save()
    brush.translate(400 - headBox.w / 2, headBox.y)
    brush.scale(headBox.w / 200, headBox.h / 200)
    if (hungry || (t > 0 && t < 0.56)) {
      const height = hungry ? 10 : 6 + 4 * Math.sin(t * 32)
      brush.fillStyle = '#8f3546'
      brush.beginPath()
      brush.ellipse(101, features[id][5], features[id][6], height, 0, 0, Math.PI * 2)
      brush.fill()
    } else if (t) {
      expression(brush, id, 1, 1)
    }
    brush.restore()
    pets.visit(brush,'cafe',null,t)
    if (t > 0.52) {
      paintPicture(brush, 'hearts', 635, 360 - t*170, 94)
    }
  }

  // 將視窗中的指標換算成娃娃畫布位置。
  function nearMouth(x, y) {
    const box = guest.getBoundingClientRect()
    return Math.hypot((x - box.left) * 800 / box.width - mouth.x,
      (y - box.top) * 800 / box.height - mouth.y) < 115
  }

  // 讓食物跟隨手指或從盤子飛向嘴邊。
  function positionFood(x, y, scale = 1) {
    food.hidden = false
    food.style.left = x + 'px'
    food.style.top = y + 'px'
    food.style.transform = 'translate(-50%,-50%) scale(' + scale + ')'
  }

  // 一次只吃一口，依照偏好縮短動態效果。
  function feed(from) {
    if (activity.paused || animation || !meal.left) return
    const box = guest.getBoundingClientRect()
    const dish = plate.getBoundingClientRect()
    const x = from?.clientX ?? dish.left + dish.width / 2
    const y = from?.clientY ?? dish.top + dish.height / 2
    const start = performance.now()
    meal.left--
    meal.total = Math.min(config.capacity, meal.total + 1)
    serve()
    message.textContent = t(config.courses[meal.course][1])

    // 先送入口中，再播放咀嚼和開心的表情。
    function chew(now) {
      const progress = Math.max(0, (now - start) / config.duration)
      const p = Math.min(1, progress * 3)
      if (!reduce.matches && p < 1) {
        positionFood(x + (box.left + mouth.x * box.width / 800 - x) * p,
          y + (box.top + mouth.y * box.height / 800 - y) * p, 1 - p * p)
      } else food.hidden = true
      paint(reduce.matches ? 0.8 : progress)
      if (progress < 1) {
        animation = requestAnimationFrame(chew)
        return
      }
      animation = null
      paint()
      if (!meal.left) showMenu()
      message.textContent = t(meal.total === config.capacity ? config.full :
        meal.left ? config.next : config.finished)
    }
    animation = requestAnimationFrame(chew)
  }

  // 取消拖曳不扣份量。
  function cancelDrag() {
    drag = null
    food.hidden = true
    if (!room.open || room.hasAttribute('aria-busy')) return
    serve()
    paint()
  }

  // 捕捉指標，允許離開盤子後繼續拖動。
  plate.onpointerdown = function begin(event) {
    if (animation || drag || event.button !== 0 || !meal.left) return
    plate.setPointerCapture(event.pointerId)
    drag = event
  }

  // 保留輕點時的手指微小位移。
  function moved(event) {
    return Math.hypot(event.clientX - drag.clientX, event.clientY - drag.clientY) > 9
  }

  // 接近嘴邊時張嘴提示。
  plate.onpointermove = function move(event) {
    if (event.pointerId !== drag?.pointerId || !moved(event)) return
    plate.textContent = ''
    positionFood(event.clientX, event.clientY)
    paint(0, nearMouth(event.clientX, event.clientY))
  }

  // 點盤子自動餵食，拖曳則需放在嘴邊。
  plate.onpointerup = function drop(event) {
    if (event.pointerId !== drag?.pointerId) return
    const tap = !moved(event)
    cancelDrag()
    if (tap || nearMouth(event.clientX, event.clientY)) feed(tap ? null : event)
  }
  plate.onpointercancel = cancelDrag

  // 支援鍵盤及輔助工具啟動。
  plate.onclick = function activate(event) {
    if (!event.detail && !event.pointerType) feed()
  }

  // 依目前娃娃取回餐點並計算嘴巴中心。
  async function enter(dish) {
    cancelAnimationFrame(animation)
    animation = null
    drag = null
    food.hidden = true
    if (!await openWithArt(room,'cafe')) return
    draw(states[id])
    mouth = {x: 400 + headBox.w / 200, y: headBox.y + headBox.h * features[id][5] / 200}
    meal = meals.get(id) || {course: 0, index: 0, left: config.bites, total: 0}
    meals.set(id, meal)
    refreshMenu()
    if (dish) order(...dish)
    paint()
  }

  // 重新顯示目前餐點，不重設進食進度。
  function refreshMenu() {
    if (!room.open || room.hasAttribute("aria-busy")) return
    $('#customer').textContent = t('{name} 的飽足度', t(names[id]))
    message.textContent = t(meal.left ? config.welcome : config.finished)
    showMenu()
    serve()
  }
  document.addEventListener('candy-language', refreshMenu)

  // 廚房完成料理後，直接送到目前娃娃的餐盤。
  document.addEventListener('candy-serve', function serveRecipe(event) {
    enter(event.detail)
  })

  $('#visit').onclick = enter.bind(null,null)

  // 暫停時結束已扣除份量的那一口，取消尚未放手的拖曳。
  document.addEventListener('candy-activity', function restCafe() {
    if (!activity.paused || !room.open || room.hasAttribute('aria-busy')) return
    if (animation || drag) {
      cancelAnimationFrame(animation)
      animation = null
      cancelDrag()
      showMenu()
    }
  })

  $('#leave').onclick = room.close.bind(room)
  // 離開時停止動畫，避免切換娃娃後仍繪製上一位。
  onRoomExit(room, function leave() {
    cancelAnimationFrame(animation)
    animation = null
    drag = null
    food.hidden = true
    guest.width = 800
    for (const node of [plate,food,$('#courses'),$('#dishes')]) node.replaceChildren()
  })
  // 旋轉手機時依桌面寬度調整食物。
  window.addEventListener('resize', function fitPlate() {
    if (room.open && !room.hasAttribute("aria-busy")) serve()
  })
}
