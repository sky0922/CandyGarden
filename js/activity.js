// 集中管理唯一的閒置計時器，背景或逾時後不再輪詢。
const activity = (() => {
  const limits = settings.activity
  let timer, lastInput = performance.now()
  let mode = 'active'

  // 只在狀態改變時通知各場景停止或重新排程。
  function setMode(next) {
    if (mode === next) return
    mode = next
    document.documentElement.dataset.activity = mode
    document.dispatchEvent(new Event('candy-activity'))
  }

  // 每次只排下一個門檻，指標移動時不用反覆建立計時器。
  function check() {
    clearTimeout(timer)
    const elapsed = performance.now()-lastInput
    if (document.hidden || !document.hasFocus() || elapsed >= limits.stopMs) {
      setMode('paused')
      return
    }
    const slow = elapsed >= limits.slowMs
    setMode(slow ? 'slow' : 'active')
    timer = setTimeout(check, (slow ? limits.stopMs : limits.slowMs)-elapsed)
  }

  // 只接受前景輸入，回到視窗本身不會讓掛機動畫重新跑一分鐘。
  function wake() {
    if (document.hidden || !document.hasFocus()) return
    lastInput = performance.now()
    if (mode !== 'active') check()
  }

  // 失焦立刻停，避免切換到其他程式時仍在背景繪製。
  function suspend() {
    clearTimeout(timer)
    setMode('paused')
  }

  for (const name of ['pointerdown','pointermove','keydown','wheel','click']) {
    document.addEventListener(name,wake,{capture:true,passive:true})
  }
  window.addEventListener('blur',suspend)
  window.addEventListener('pagehide',suspend)
  document.addEventListener('visibilitychange',suspend)
  check()
  return {
    // 動畫迴圈據此決定是否允許排下一幀。
    get paused() { return mode === 'paused' },
    // 慢速時限制重繪頻率，正常模式沿用螢幕更新率。
    get interval() { return mode === 'slow' ? 1000/limits.idleFps : 0 }
  }
})()
