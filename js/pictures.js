// 房間素材使用獨立 PNG，檔名同時作為場景與按鈕的識別名稱。
const homeArt = new Map()

// 組合可直接從本機開啟的相對路徑。
function picturePath(name) {
  return 'assets/home/' + name + '.png'
}

// 建立不會攔截點擊或被拖走的圖示，由外層按鈕提供朗讀名稱。
function picture(name) {
  const image = new Image()
  image.alt = ''
  image.draggable = false
  image.className = 'illustration'
  image.src = picturePath(name)
  return image
}

let artOwner

// 觀察開啟屬性，分頁已在背景時也不必等到下次畫面更新才釋放資源。
function onRoomExit(dialog,cleanup) {
  // 廚房轉到餐廳時，關閉舊視窗不得清掉新視窗的圖片。
  const observer = new MutationObserver(function checkClosed() {
    if (dialog.open) return
    dialog.removeAttribute('aria-busy')
    cleanup()
    if (artOwner?.dialog === dialog) {
      artOwner = null
      homeArt.clear()
    }
    syncWardrobe()
  })
  observer.observe(dialog,{attributes:true,attributeFilter:['open']})
}

// 依房間與目前夥伴準備圖片，等待期間仍可關閉；過期請求不能覆蓋新場景。
async function openWithArt(dialog,key) {
  const ticket = {dialog}
  artOwner = ticket
  homeArt.clear()
  dialog.setAttribute('aria-busy','true')
  dialog.showModal()
  syncWardrobe()
  const names = new Set(roomPictures[key])
  const pet = pets.current()
  if (pet && ['cafe','bed','play','garden'].includes(key)) {
    names.add(pet.key)
    names.add(pet.key+'-joy')
    if (key === 'bed') names.add(pet.key+'-nap')
    if (key === 'cafe') names.add(pet.key+'-food')
  }
  const ready = []
  for (const name of names) {
    const image = picture(name)
    homeArt.set(name,image)
    ready.push(image.decode())
  }
  try {
    await Promise.all(ready)
    return ticket === artOwner && dialog.open
  } catch (error) {
    if (ticket === artOwner && dialog.open) {
      dialog.close()
      msg(t('找不到圖片，請先解壓縮完整資料夾'))
      console.error(error)
    }
    return false
  } finally {
    if (ticket === artOwner) dialog.removeAttribute('aria-busy')
  }
}

// 圖片中心對準指定位置，大小以畫布像素計算。
function paintPicture(context, name, x, y, size) {
  const image = homeArt.get(name)
  context.drawImage(image, x-size/2, y-size/2, size, size)
}
