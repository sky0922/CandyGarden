// 名稱固定對應收藏代號，新增夥伴時只需追加。
const petList = [
  {key:'pet-dog', name:'布丁', toy:'ball'},
  {key:'pet-cat', name:'奶茶', toy:'butterfly'},
  {key:'pet-rabbit', name:'麻糬', toy:'bubble'},
  {key:'pet-lamb', name:'綿綿', toy:'butterfly'},
  {key:'pet-pig', name:'蘋果糖', toy:'bubble'},
  {key:'pet-tiger', name:'虎寶', toy:'ball'}
]
const petSettings = {
  tools: [['pet-dog-food','餵食'],['comb','梳毛'],['bath','洗澡'],['ball','陪玩'],['pet-hug','抱抱'],['moon','睡覺']],
  duration: [2200,2100,3300,2600,2900,1200,1350],
  hidden: -1,
  field: 9
}
const petImages = ['pet-room','pet-paw','pet-hug','butterfly']
for (const {key} of petList) petImages.push(key,key+'-joy',key+'-smile',key+'-nap',key+'-food')
