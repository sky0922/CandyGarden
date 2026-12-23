// 糖果夢幻衣櫥｜修改後存檔，再按 Ctrl + F5 重新載入。
// 時間單位為毫秒，1000 = 1 秒。true 開啟，false 關閉。顏色用 #RRGGBB。
const settings = {
  dance: {
    bpm: 112,            // 每分鐘拍數，越大跳得越快
    sway: 43,            // 左右擺動幅度（畫布像素）
    lift: 34,            // 抬腳高度（畫布像素）
    tilt: 8,             // 頭部左右擺動角度
  },
  blink: {
    enabled: true,       // 平時自然眨眼
    minMs: 3100,         // 最短等待時間
    maxMs: 5900,         // 最長等待時間，請大於或等於 minMs
    durationMs: 210,     // 一次眨眼的長度
  },
  smile: {
    enabled: true,       // 換裝時瞇眼微笑，含腮紅
    durationMs: 1150,    // 從換裝開始到笑容消退
  },
  magic: {
    enabled: true,       // 換裝星光，與微笑分開控制
    onClick: true,       // 點娃娃時也觸發換裝效果
    durationMs: 1150,    // 魔法持續時間
    starCount: 32,       // 星星總數，0 就只剩光帶
    starScale: 1,        // 大小倍率，例如 1.5 表示放大 50%
    starColors: ['#fff7ab', '#ffffff', '#ffbadd'], // 至少留一色
    starGlow: '#ffbe62', // 星星外圍光暈
    ribbon: true,        // 螺旋光帶
    ribbonGlow: '#ff9bd7',
    ribbonWidth: 7,      // 光帶最寬處，畫布像素
  },
  messageMs: 2100,       // 收藏等提示的顯示時間
  // 背景順序對應 catalog.js 的五種背景
  backgrounds: ['#ffdee7', '#e5dcff', '#d4f3e7', '#daeeff', '#ffe5cb'],
  // 色票、髮色與衣服色相旋轉角度（0～360）。第一列保留原色。
  palette: [
    { name:'原色', chip:'#ffffff', hair:'#ffffff', hue:0 },
    { name:'粉紅', chip:'#ff95ac', hair:'#ff5892', hue:322 },
    { name:'金色', chip:'#ffc064', hair:'#f09a23', hue:42 },
    { name:'薄荷', chip:'#81d8a2', hair:'#2ca68e', hue:125 },
    { name:'天空', chip:'#80baf8', hair:'#3fa0f6', hue:200 },
    { name:'紫色', chip:'#c899f6', hair:'#a860ef', hue:270 },
  ],
}
