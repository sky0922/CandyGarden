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

// 共用場景圖，載入後才開放房間，避免畫布首次顯示缺件。
async function loadRoomArt() {
  const files = [
    ...petImages,
    'tomato','cheese','broccoli','squash','mushrooms','spaghetti','bread','lettuce','corncob',
    ...homeSettings.pajamas, ...homeSettings.quilts, 'hand', 'tub', 'foam', 'toothbrush', 'rainhead',
    'bear', 'car', 'ball', 'blocks', 'bubble', 'duck', 'bunny', 'carrot',
    'strawberries', 'vase', 'sprout', 'watering', 'tulip', 'berry', 'table', 'basket',
    'cafe', 'bath', 'bed', 'beauty', 'cook', 'soap', 'shampoo', 'brush',
    'shower', 'pajamas', 'quilt', 'moon', 'sun', 'comb', 'polish', 'blush',
    'cake', 'curry', 'shake', 'batter', 'egg', 'bottle', 'rice', 'potato',
    'ice', 'whisk', 'oven', 'blender', 'pot', 'spoon', 'plate', 'hearts',
    'donut', 'pudding', 'cone', 'cupcake', 'cookie', 'chocolate', 'pancakes', 'burger',
    'pizza', 'pasta', 'sushi', 'onigiri', 'sandwich', 'dumpling', 'corn', 'vegetable',
    'pumpkin', 'noodles', 'oden', 'mushroom', 'milk', 'tea', 'juice', 'green',
    'cocoa', 'melon', 'grapes', 'banana', 'apple', 'peach', 'cherries', 'kiwi',
    'bow', 'dice', 'camera', 'gift', 'save', 'reset', 'undo', 'palette',
    'sponge', 'flower', 'star', 'cloud', 'tree', 'balloon', 'kite', 'drop',
    'dress', 'shoes', 'crown', 'purse', 'lipstick', 'scene', 'dance', 'close',
    'check', 'arrow', 'trophy', 'sleep', 'coral', 'yellow', 'mint', 'lilac',
    'sparkle', 'flour', 'butter', 'bowl', 'pitcher'
  ]
  const ready = []
  for (const name of files) {
    const image = picture(name)
    homeArt.set(name, image)
    ready.push(image.decode())
  }
  await Promise.all(ready)
}

// 圖片中心對準指定位置，大小以畫布像素計算。
function paintPicture(context, name, x, y, size) {
  const image = homeArt.get(name)
  context.drawImage(image, x-size/2, y-size/2, size, size)
}
