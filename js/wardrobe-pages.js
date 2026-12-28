// 衣鞋共用頁碼，方便小朋友依照相同格子找到配套。
// 只調整顯示順序，保留原始角色索引供收藏和房間進度使用。
const dollOrder = [...catalog[0].keys()].sort(function compareDolls(a,b) {
  const first = catalog[0][a].frontOrder ?? Infinity
  const second = catalog[0][b].frontOrder ?? Infinity
  return first === second ? a-b : first-second
})
let dollPage = 0
let outfitPage = 0

// 用圓點標示目前位置，箭頭可循環翻到另一端。
function updatePager(prefix, page, total, select) {
  const dots = $('#' + prefix + 'Dots')
  dots.replaceChildren()
  for (let i=0; i<total; i++) {
    const dot = document.createElement('span')
    dot.classList.toggle('current', i === page)
    dots.append(dot)
  }
  for (const step of [-1,1]) {
    const button = $('#' + prefix + (step < 0 ? 'Prev' : 'Next'))
    button.hidden = total < 2
    button.replaceChildren(picture('arrow'))
    button.title = t(step < 0 ? '上一頁' : '下一頁')
    button.setAttribute('aria-label',button.title + ' (' + (page+1) + '/' + total + ')')
    button.onclick = select.bind(null,(page+step+total)%total)
  }
}

// 翻角色頁只瀏覽頭像，不改變現在的娃娃。
function turnDolls(page) {
  dollPage = page
  showDolls()
}

// 選人時直接顯示該娃娃穿搭所在頁。
function selectDoll(index) {
  id = index
  revealLook()
  render()
}

// 收藏、還原與隨機搭配後，讓選定款式留在畫面內。
function revealLook() {
  dollPage = Math.floor(dollOrder.indexOf(id)/settings.dollsPerPage)
  outfitPage = Math.floor(states[id][tab === 2 ? 2 : 1]/settings.itemsPerPage)
}

// 保留原本的角色索引，確保每一頁都能讀到正確收藏。
function showDolls() {
  const size = settings.dollsPerPage
  const start = dollPage*size
  $('nav').replaceChildren()
  $('nav').setAttribute('aria-label',t('選娃娃'))
  for (let i=start; i<Math.min(start+size,names.length); i++) {
    const index = dollOrder[i]
    btn('nav',names[index],selectDoll.bind(null,index),index===id,art[0][index])
  }
  updatePager('doll',dollPage,Math.ceil(names.length/size),turnDolls)
}

// 衣鞋翻頁不換裝，也不新增復原紀錄。
function turnOutfits(page) {
  outfitPage = page
  render()
}

// 只分頁衣服和鞋子，其他分類維持原本的完整清單。
function showItems() {
  const removable = tab>=3 && tab<=5
  const paged = tab===1 || tab===2
  const items = catalog[tab]
  const size = settings.itemsPerPage
  const total = paged ? Math.ceil(items.length/size) : 1
  $('#itemPages').hidden = total <= 1
  if (paged) {
    outfitPage = Math.min(outfitPage,total-1)
    updatePager('item',outfitPage,total,turnOutfits)
  }
  const start = paged ? outfitPage*size : Number(removable)
  const end = paged ? Math.min(start+size,items.length) : items.length
  for (let i=start; i<end; i++) {
    const icon = document.createElement('span')
    icon.className = 'icon'
    if (tab === 6) icon.style.background = colors[i]
    const selected = states[id][tab] === i
    const value = removable && selected ? 0 : i
    btn('#grid',items[i].name,set.bind(null,tab,value),selected,art[tab]?.[i] || icon)
  }
}
