const roomData = {
  pet: {icon:'pet-paw', name:'寵物房', tools:petSettings.tools},
  bath: {
    icon: 'bath', name: '浴室', colors: ['#a6e1ec','#fff6dc'],
    tools: [['soap','洗澡'],['shampoo','洗頭'],['brush','刷牙'],['shower','沖水'],['duck','小鴨']]
  },
  bed: {
    icon: 'bed', name: '臥室', colors: ['#ad9ade','#ffe2d6'],
    tools: [['pajamas','換睡衣'],['quilt','換棉被'],['bear','抱小熊'],['moon','睡覺'],['sun','起床']]
  },
  beauty: {
    icon: 'beauty', name: '化妝間', colors: ['#fab8cf','#fff1cf'],
    tools: [['comb','梳頭'],['palette','染髮'],['blush','腮紅'],['bow','髮飾'],['polish','擦指甲油'],['sponge','卸妝']]
  },
  cook: {
    icon: 'cook', name: '廚房', colors: ['#ffe0a4','#fff7e9'],
    pages: [[0,1,2], [3,4,5], [6,7,8,9], [10,11,12]]
  },
  play: {
    icon: 'bear', name: '遊戲室', colors: ['#b1dbf9','#fff1c5'],
    tools: [['ball','踢球'],['car','小汽車'],['bear','抱小熊'],['bubble','戳泡泡'],['blocks','疊積木']]
  },
  garden: {
    icon: 'tulip', name: '花園', colors: ['#87d9f6','#fffee1'],
    tools: [['tulip','種花'],['berry','種草莓'],['watering','澆水'],['basket','採收'],['bunny','餵兔子']]
  }
}

const homeSettings = {
  magic: {
    popMs: 720,
    colors: ['#ff9fc6','#ffeb86','#95f5ef','#ccaaff','#ffffff']
  },
  pajamas: ['mint-suit', 'moon-suit', 'berry-suit', 'rainbow-suit', 'tiger-suit'],
  quilts: ['duvet', 'bear-quilt', 'berry-quilt', 'rainbow-quilt', 'tiger-quilt'],
  quiltTop: 556,
  actionMs: 1100,
  polish: ['#f95b89','#b387f6','#56caac','#ffad46'],
  kitchenSpots: [82, 208, 695],
  recipes: [
    {steps:['flour','egg','berry'], appliance:'oven', dish:[0,0]},
    {steps:['rice','carrot','potato'], appliance:'pot', dish:[1,5]},
    {steps:['berry','bottle','ice'], appliance:'blender', dish:[3,3], cold:true},
    // 主餐
    {steps:['flour','tomato','cheese'], appliance:'oven', dish:[1,1]},
    {steps:['spaghetti','tomato','cheese'], appliance:'pot', dish:[1,2]},
    {steps:['bread','lettuce','cheese'], appliance:'plate', dish:[1,6], cold:true},
    // 湯品
    {steps:['corncob','butter','bottle'], appliance:'pot', dish:[2,0]},
    {steps:['broccoli','carrot','potato'], appliance:'pot', dish:[2,1]},
    {steps:['squash','bottle','butter'], appliance:'pot', dish:[2,2]},
    {steps:['mushrooms','butter','bottle'], appliance:'pot', dish:[2,5]},
    // 甜點與飲料
    {steps:['flour','butter','chocolate'], appliance:'oven', dish:[0,5]},
    {steps:['flour','egg','bottle'], appliance:'cook', dish:[0,7]},
    {steps:['chocolate','bottle','berry'], appliance:'pot', dish:[3,5]}
  ],
  ingredients: {
    flour:'麵粉', egg:'雞蛋', berry:'草莓', rice:'白飯', carrot:'紅蘿蔔',
    potato:'馬鈴薯', bottle:'牛奶', ice:'冰塊', oven:'烤箱', pot:'湯鍋', blender:'打奶昔',
    tomato:'番茄', cheese:'起司', broccoli:'花椰菜', squash:'南瓜', mushrooms:'蘑菇',
    spaghetti:'麵條', bread:'吐司', lettuce:'生菜', corncob:'玉米', butter:'奶油',
    chocolate:'巧克力', plate:'組合三明治', cook:'煎鬆餅'
  },
  blocks: ['coral','yellow','mint','lilac','coral'],
  // 手部原圖中的指甲中心與傾斜角度（弧度）。
  nails: [[111,298,-.76],[205,114,-.25],[316,75,0],[432,107,.24],[518,205,.57]],
  bubbles: [[151,220],[649,233],[165,539],[635,539],[400,668]],
  drift: {horizontal:55, vertical:74, speed:.48, hitRadius:103}
}

// 只列畫布需要的圖片，按鈕由瀏覽器在加入畫面時自行載入。
const roomPictures = {
  bath: ['shampoo','sponge','rainhead','tub','foam','toothbrush','duck'],
  bed: [...homeSettings.pajamas,...homeSettings.quilts,'moon','sun','star','sleep','bear','hearts'],
  beauty: ['hand','lipstick','bow','comb','sparkle'],
  cook: ['plate','batter','whisk','spoon','bowl','sparkle','arrow','cafe'],
  play: ['balloon','kite','ball','car','bear','bubble','star','sparkle','trophy',...homeSettings.blocks],
  garden: ['sun','cloud','tree','flower','sprout','tulip','berry','bunny','carrot','table','vase','strawberries','drop','hearts'],
  pet: [...petImages,'comb','tub','foam','rainhead','drop','hearts','moon','ball','bubble'],
  cafe: ['hearts']
}
for (const [index,recipe] of homeSettings.recipes.entries()) {
  roomPictures.cook.push(...recipe.steps,recipe.appliance,recipeCard(index)[0])
}

// 直接使用餐廳的圖示與菜名，確保選菜、出餐和餵食一致。
function recipeCard(index) {
  const [course, dish] = homeSettings.recipes[index].dish
  return cafeSettings.courses[course][2][dish].split(' ')
}

Object.assign(english, {
  '綿綿':'Fluffy','蘋果糖':'Candy Apple','虎寶':'Tiggy',
  '奶茶':'Milk Tea','麻糬':'Mochi','寵物房':'Pet room','隱藏寵物':'Hide pet',
  '餵食':'Feed','梳毛':'Brush fur','陪玩':'Play together','抱抱':'Hug',
  '烤箱':'Oven','湯鍋':'Cooking pot','番茄':'Tomato','起司':'Cheese','花椰菜':'Broccoli',
  '南瓜':'Pumpkin','蘑菇':'Mushrooms','麵條':'Noodles','吐司':'Toast','生菜':'Lettuce',
  '玉米':'Corn','奶油':'Butter','組合三明治':'Stack sandwich','煎鬆餅':'Cook pancakes',
  '浴室':'Bathroom','臥室':'Bedroom','化妝間':'Salon','廚房':'Kitchen','遊戲室':'Playroom','花園':'Garden',
  '洗澡':'Wash','洗頭':'Shampoo','刷牙':'Brush teeth','沖水':'Rinse','小鴨':'Rubber duck',
  '換睡衣':'Change pajamas','換棉被':'Change quilt','抱小熊':'Hug teddy','睡覺':'Sleep','起床':'Wake up',
  '梳頭':'Brush hair','染髮':'Hair color','腮紅':'Blush','髮飾':'Hair accessory','擦指甲油':'Paint nails','卸妝':'Clear styling',
  '攪拌':'Mix','端上桌':'Serve','踢球':'Kick ball','小汽車':'Toy car','戳泡泡':'Pop bubbles','疊積木':'Stack blocks',
  '種花':'Plant tulips','種草莓':'Plant strawberries','澆水':'Water','採收':'Harvest','餵兔子':'Feed bunny',
  '關閉':'Close','選料理':'Choose a dish','麵粉':'Flour','雞蛋':'Egg','白飯':'Rice',
  '紅蘿蔔':'Carrot','馬鈴薯':'Potato','冰塊':'Ice','烤蛋糕':'Bake cake','煮咖哩':'Cook curry','打奶昔':'Blend shake','房間':'Rooms'
})
