(() => {
  const vw = window.innerWidth;
  const docW = document.documentElement.scrollWidth;
  // is any ancestor a horizontal scroll container? (intentional overflow)
  const inHScroller = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const ox = getComputedStyle(p).overflowX;
      if (ox === 'auto' || ox === 'scroll') return true;
    }
    return false;
  };
  const offenders = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return;
    const bad = r.right > vw + 2 || r.left < -2;
    if (bad && !inHScroller(el) && getComputedStyle(el).position !== 'fixed') {
      offenders.push(
        el.tagName +
          '.' + String(el.className).slice(0, 50) +
          ' L' + Math.round(r.left) + ' R' + Math.round(r.right)
      );
    }
  });
  // clipped text check: anything whose scrollWidth exceeds clientWidth badly (text overflow)
  const clipped = [];
  document.querySelectorAll('h1,h2,h3,h4,p,a,span,button').forEach((el) => {
    if (el.scrollWidth > el.clientWidth + 6 && el.clientWidth > 0 && getComputedStyle(el).overflow !== 'hidden') {
      const r = el.getBoundingClientRect();
      if (r.width) clipped.push(el.tagName + ':' + (el.textContent || '').trim().slice(0, 30));
    }
  });
  return JSON.stringify({
    vw,
    docW,
    overflow: docW > vw + 2,
    offenders: [...new Set(offenders)].slice(0, 4),
    clipped: [...new Set(clipped)].slice(0, 3),
  });
})()
