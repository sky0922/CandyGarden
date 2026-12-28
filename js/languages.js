// 以中文原文對應英文。
const english = {
  "藍隊足球員":"Blue Team Striker", "藍白足球鞋":"Blue Soccer Cleats",
  "極速賽車手":"Race Car Driver", "方格賽車靴":"Checkered Racing Boots",
  "山林嚮導":"Trail Guide", "山峰登山靴":"Summit Hiking Boots",
  "條紋牛仔外套":"Denim and Stripes", "橘紋帆布鞋":"Orange Stripe Sneakers",
  "領結小紳士":"Little Gentleman", "領結皮鞋":"Bow Tie Loafers",
  "小小建築師":"Little Builder", "黃色工程靴":"Yellow Work Boots",
  "復古飛行員":"Classic Pilot", "飛翼皮靴":"Aviator Boots",
  "綠隊籃球員":"Green Team Hooper", "綠色籃球鞋":"Green Basketball Shoes",
  "救援消防員":"Firefighter", "火焰消防靴":"Firefighter Boots",
  "雪山探險家":"Snow Explorer", "冰藍雪靴":"Ice Blue Snow Boots",
  "妹妹":"Little Sister", "哥哥":"Big Brother",
  "上一頁":"Previous page", "下一頁":"Next page", "選娃娃":"Choose a doll",
  "小浪":"Ripple", "鯨魚泡泡":"Whale Hoodie", "小鯨魚球鞋":"Whale Sneakers",
  "甜圈":"Dottie", "甜甜圈派對":"Donut Party", "糖霜舞鞋":"Icing Shoes",
  "虎虎":"Tiggy", "虎斑背帶褲":"Tiger Overalls", "虎掌靴":"Tiger Boots",
  "阿奇":"Archie", "閃電小英雄":"Lightning Hero", "閃電飛靴":"Lightning Boots",
  "麥麥":"Wheatley", "格紋風衣":"Plaid Trench Coat", "格紋短靴":"Plaid Ankle Boots",
  "銀銀":"Silver", "棒球外套":"Varsity Jacket", "棒球鞋":"Baseball Sneakers",
  "栗子":"Chestnut", "小小技師":"Little Mechanic", "工具袋靴":"Tool Pocket Boots",
  "小芽":"Sprout", "森林鈴蘭":"Forest Bells", "蕨葉鞋":"Fern Shoes",
  "星漪":"Marina", "星海浪花":"Starry Waves", "浪花鞋":"Seafoam Shoes",
  "啾啾":"Pip", "向陽花田":"Sunflower Meadow", "向陽花鞋":"Sunflower Shoes",
  "珍珠人魚": "Pearl Mermaid", "貝殼珍珠鞋": "Pearl Shell Shoes",
  "草莓兔兔": "Strawberry Bunny", "兔兔格紋鞋": "Gingham Bunny Shoes",
  "月夜魔法師": "Midnight Wizard", "月牙魔法靴": "Crescent Moon Boots",
  "檸檬野餐": "Lemon Picnic", "檸檬蝴蝶結鞋": "Lemon Bow Shoes",
  "小瓢蟲": "Little Ladybug", "瓢蟲點點鞋": "Ladybug Spot Shoes",
  "牛仔小熊": "Denim Teddy", "小熊牛仔鞋": "Denim Teddy Shoes",
  "紫藤花仙子": "Wisteria Fairy", "紫藤花瓣鞋": "Wisteria Petal Shoes",
  "恐龍探險家": "Dino Explorer", "恐龍探險靴": "Dino Explorer Boots",
  "奶油橘貓": "Creamsicle Kitten", "橘貓肉球鞋": "Kitten Paw Shoes",
  "白天鵝公主": "Swan Princess", "天鵝羽毛鞋": "Swan Feather Shoes",
  "可可": "Coco",
  "雪莉": "Sherry",
  "泡泡": "Bubbles",
  "布丁": "Pudding",
  "圓圓": "Roly",
  "芋芋": "Taro",
  "莓莓": "Berry",
  "咪橘": "Mimi",
  "小櫻": "Sakura",
  "蜜糖": "Honey",
  "桃桃": "Peach",
  "彩虹": "Rainbow",
  "橘子": "Orange",
  "灰灰": "Ash",
  "紫蘇": "Shiso",
  "棉花": "Cotton",
  "冰冰": "Frost",
  "朵朵": "Dolly",
  "鹿鹿": "Lulu",
  "暖暖": "Sunny",
  "玫瑰公主": "Rose Princess",
  "雪花公主": "Snow Princess",
  "海盜船長": "Pirate Captain",
  "草莓野餐": "Strawberry Picnic",
  "森林探險": "Forest Explorer",
  "蝴蝶芭蕾": "Butterfly Ballet",
  "小鴨雨衣": "Duck Raincoat",
  "甜點師": "Pastry Chef",
  "皇家樂隊": "Royal Band",
  "星星魔法": "Star Magic",
  "櫻花和服": "Cherry Blossom Kimono",
  "彩虹雲朵": "Rainbow Clouds",
  "楓葉斗篷": "Maple Cape",
  "小畫家": "Little Artist",
  "金色歌手": "Golden Singer",
  "雛菊花園": "Daisy Garden",
  "小水手": "Sailor",
  "蜜蜂精靈": "Bee Fairy",
  "蘑菇森林": "Mushroom Forest",
  "太空人": "Astronaut",
  "粉嫩蝴蝶": "Pink Butterflies",
  "冰雪毛靴": "Snow Boots",
  "海盜靴": "Pirate Boots",
  "紅櫻桃": "Red Cherries",
  "森林靴": "Forest Boots",
  "芭蕾舞鞋": "Ballet Slippers",
  "小鴨雨靴": "Duck Rain Boots",
  "薄荷球鞋": "Mint Sneakers",
  "黑皮靴": "Black Leather Boots",
  "星光鞋": "Starlight Shoes",
  "櫻花鞋": "Blossom Shoes",
  "彩虹靴": "Rainbow Boots",
  "楓葉靴": "Maple Boots",
  "彩繪鞋": "Painted Shoes",
  "金光靴": "Gold Boots",
  "雛菊鞋": "Daisy Shoes",
  "水手鞋": "Sailor Shoes",
  "蜜蜂靴": "Bee Boots",
  "蘑菇靴": "Mushroom Boots",
  "太空靴": "Space Boots",
  "拿下": "Remove",
  "皇冠": "Crown",
  "蝴蝶結": "Bow",
  "小花": "Flower",
  "蝴蝶": "Butterfly",
  "草莓": "Strawberry",
  "太陽花": "Sun Flower",
  "愛心": "Heart",
  "星星": "Star",
  "幸運草": "Clover",
  "珍珠貝": "Pearl Shell",
  "月亮": "Moon",
  "小蜜蜂": "Bee",
  "雪花": "Snowflake",
  "鬱金香": "Tulip",
  "小雞": "Chick",
  "緞帶帽": "Ribbon Hat",
  "草帽": "Straw Hat",
  "玫瑰": "Rose",
  "小蘋果": "Apple",
  "鑽石": "Diamond",
  "小熊": "Teddy Bear",
  "糖果": "Candy",
  "花束": "Bouquet",
  "氣球": "Balloon",
  "甜筒": "Ice Cream Cone",
  "魔法棒": "Magic Wand",
  "包包": "Bag",
  "雨傘": "Umbrella",
  "吉他": "Guitar",
  "甜甜圈": "Donut",
  "小兔子": "Bunny",
  "足球": "Soccer Ball",
  "蛋糕": "Cake",
  "向日葵": "Sunflower",
  "相機": "Camera",
  "鈴鐺": "Bell",
  "禮物": "Gift",
  "麥克風": "Microphone",
  "素顏": "No Makeup",
  "桃紅腮紅": "Pink Blush",
  "蜜桃腮紅": "Peach Blush",
  "花朵": "Flowers",
  "閃亮": "Sparkles",
  "小櫻桃": "Cherries",
  "西瓜": "Watermelon",
  "葡萄": "Grapes",
  "貓掌": "Cat Paw",
  "花瓣": "Petals",
  "小橘子": "Tangerine",
  "蜂蜜": "Honey",
  "小魚": "Fish",
  "貝殼": "Shell",
  "音符": "Music Note",
  "奶油粉": "Cream Pink",
  "薰衣草": "Lavender",
  "薄荷綠": "Mint Green",
  "晴空藍": "Sky Blue",
  "蜜桃橙": "Peach Orange",
  "草莓牛奶": "Strawberry Milk",
  "珊瑚紅": "Coral",
  "杏桃糖": "Apricot Candy",
  "檸檬黃": "Lemon Yellow",
  "香草奶霜": "Vanilla Cream",
  "青蘋果": "Green Apple",
  "開心果": "Pistachio",
  "泡泡海": "Bubble Lagoon",
  "冰晶藍": "Ice Blue",
  "矢車菊藍": "Cornflower Blue",
  "藍莓冰沙": "Blueberry Slush",
  "紫藤花": "Wisteria",
  "葡萄汽水": "Grape Soda",
  "玫瑰奶茶": "Rose Milk Tea",
  "焦糖拿鐵": "Caramel Latte",
  "星光": "Starlight",
  "點心": "Treats",
  "甜甜的，好幸福！": "So sweet! I love it!",
  "草莓蛋糕": "Strawberry Cake",
  "冰淇淋": "Ice Cream",
  "杯子蛋糕": "Cupcake",
  "餅乾": "Cookie",
  "巧克力": "Chocolate",
  "鬆餅": "Pancakes",
  "餐點": "Meals",
  "啊姆，好香喔！": "Yum! Smells great!",
  "漢堡": "Burger",
  "披薩": "Pizza",
  "義大利麵": "Spaghetti",
  "壽司": "Sushi",
  "飯糰": "Rice Ball",
  "咖哩飯": "Curry Rice",
  "三明治": "Sandwich",
  "水餃": "Dumplings",
  "湯品": "Soups",
  "呼呼～暖呼呼的！": "So warm and cozy!",
  "玉米濃湯": "Corn Soup",
  "蔬菜湯": "Vegetable Soup",
  "南瓜濃湯": "Pumpkin Soup",
  "雞湯麵": "Chicken Noodles",
  "關東煮": "Oden",
  "蘑菇濃湯": "Mushroom Soup",
  "飲料": "Drinks",
  "咕嚕咕嚕，好喝！": "Slurp! Delicious!",
  "牛奶": "Milk",
  "珍珠奶茶": "Bubble Tea",
  "蘋果汁": "Apple Juice",
  "草莓奶昔": "Berry Shake",
  "綠茶": "Green Tea",
  "熱可可": "Hot Cocoa",
  "水果": "Fruit",
  "好多果汁呀！": "So juicy!",
  "香蕉": "Banana",
  "蘋果": "Apple",
  "水蜜桃": "Peach",
  "櫻桃": "Cherries",
  "奇異果": "Kiwi",
  "原色":"Original", "粉紅":"Pink", "金色":"Gold", "薄荷":"Mint", "天空":"Sky", "紫色":"Purple",
  "服裝":"Outfits", "鞋子":"Shoes", "頭飾":"Headwear", "手拿":"Props", "美容":"Makeup", "背景":"Scenes",
  "糖果夢幻衣櫥":"Candy Dream Closet", "餐廳":"Café", "隨機搭配":"Mix It Up", "存照片":"Save Photo",
  "上一步":"Undo", "重新搭配":"Reset", "收藏":"Save Look", "我的收藏":"My Look",
  "語言":"Language", "跳舞":"Dance", "停止跳舞":"Stop dancing",
  "正在打開衣櫥…":"Opening the closet…",
  "找不到圖片，請先解壓縮完整資料夾":"Missing images. Please extract the entire game folder.",
  "{name} 的試衣間":"{name}’s Dressing Room", "{name}的穿搭.png":"{name}-outfit.png",
  "已收藏 {name} 的這套穿搭 ♡":"Saved {name}’s outfit ♡",
  "已經是最初的造型囉":"Already at the first look!",
  "本次遊戲已收藏":"Saved for this session.",
  "先幫這隻娃娃收藏一套吧！":"Save a look for this doll first!",
  "請使用 Edge 或 Chrome 開啟遊戲來存照片。":"Open the game in Edge or Chrome to save photos.",
  "瀏覽器需要讀取本機圖片才能合成照片。請選遊戲裡的 assets 資料夾，這次遊戲只需選一次。":"To make the photo, allow access to the local images. Select the game’s assets folder once per session.",
  "請選擇遊戲內的 assets 資料夾。":"Select the assets folder inside the game folder.",
  "糖果小餐廳":"Candy Café", "回衣櫥":"Closet", "飽足度":"Fullness", "{name} 的飽足度":"{name}’s fullness",
  "餵一口":"Feed a bite", "剩下 {n} 口":"Bites left: {n}",
  "今天想吃什麼呢？":"What shall we try today?",
  "吃飽了！謝謝你！":"I’m full! Thank you!",
  "還想再來一口！":"One more bite, please!",
  "吃光光了！再選一道吧 ♡":"All gone! Pick another dish ♡",
  "點餐後，把食物拖到嘴邊，或點盤子餵一口":"Drag food to my mouth or tap the plate to feed me."
}
const languageKey = 'candy-garden-language'
let locale = 'zh-Hant'
try {
  if (localStorage.getItem(languageKey) === 'en') locale = 'en'
} catch {
  // 禁止儲存時仍可在本次遊戲切換。
}

// 替換姓名或剩餘口數，沒有翻譯時沿用中文。
function t(source, value = '') {
  const text = locale === 'en' ? english[source] ?? source : source
  return text.replace(/\{name\}|\{n\}/g, String(value))
}

// 以首次載入的中文為準，保留按鈕上的圖示。
function applyLanguage() {
  document.documentElement.lang = locale
  document.title = t('糖果夢幻衣櫥')
  for (const el of document.querySelectorAll('h1, .cafeTitle strong, .menu small')) {
    el.dataset.source ??= el.textContent
    const source = el.dataset.source
    const label = source.match(/[一-龥].*?[一-龥](?= ×$|$)/u)?.[0] ?? source
    el.textContent = source.replace(label, t(label))
  }
  for (const select of document.querySelectorAll('.language')) {
    select.value = locale
    select.setAttribute('aria-label', t('語言'))
  }
  const dance = document.querySelector('#dance')
  dance.title = t('跳舞')
  dance.setAttribute('aria-label', dance.title)
  document.querySelector('#cafe').setAttribute('aria-label', t('糖果小餐廳'))
  document.querySelector('#fullness').setAttribute('aria-label', t('飽足度'))
}

// 從衣櫥同步語言，保留目前造型、歷史和餐點。
function switchLanguage(event) {
  locale = event.target.value
  try {
    localStorage.setItem(languageKey, locale)
  } catch {
    // 本機儲存不可用時只更新畫面。
  }
  applyLanguage()
  if (!danceButton.disabled) render()
  document.dispatchEvent(new Event('candy-language'))
}

for (const select of document.querySelectorAll('.language')) {
  select.append(new Option('中文', 'zh-Hant'), new Option('English', 'en'))
  select.onchange = switchLanguage
}
applyLanguage()
document.querySelector('#note').textContent = t('正在打開衣櫥…')
