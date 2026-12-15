/* 취업 면접 수업 화면 · 설명 장 고르기(?w=주, ?slide=원래 장) · 같이 복습하자 근거 공개 · 이 장의 PC/A4 활동지와 관련 자료 */
(() => {
  'use strict';
  const scriptURL = document.currentScript.src;
  const data = JSON.parse(document.getElementById('iv-slide-data').textContent);
  const slides = [...document.querySelectorAll('#slides article.slide')];
  const prev = document.getElementById('prev'), next = document.getElementById('next');
  const shown = () => slides.findIndex(s => !s.hidden);

  /* 같이 복습하자 — 발문은 처음부터 보이고, 근거는 교사가 누를 때 그 칸만 열린다. */
  for (const b of document.querySelectorAll('.iv-reveal')) {
    b.addEventListener('click', () => {
      const a = b.parentNode.querySelector('.iv-a');
      const open = a.hidden;
      a.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? '근거 닫기' : '근거 보기';
    });
  }

  /* 주소의 장을 연다 — 페이지의 원래 이전/다음 단추를 그대로 눌러 장 번호 표시와 단추 상태를 맞춘다. */
  const params = new URLSearchParams(location.search);
  const want = params.get('slide') || (params.get('w') ? 'w' + params.get('w') : '');
  const target = want ? slides.findIndex(s => s.dataset.iv === want) : -1;
  for (let guard = 0; target > 0 && shown() < target && !next.disabled && guard < 60; guard++) next.click();

  function remember() {
    const s = slides[shown()];
    if (!s) return;
    const url = new URL(location.href);
    url.searchParams.delete('slide');
    url.searchParams.delete('w');
    const key = s.dataset.iv;
    if (/^w\d+$/.test(key)) url.searchParams.set('w', key.slice(1));
    else url.searchParams.set('slide', key);
    history.replaceState(null, '', url);
  }
  for (const b of [prev, next]) b.addEventListener('click', e => { if (e.isTrusted) remember(); });

  /* 이 장의 PC 활동지 · A4 활동지 · 관련 자료 */
  function attach() {
    for (const s of slides) {
      const d = data[s.dataset.iv];
      if (!d) continue;
      const source = [];
      for (const el of s.children) {
        if (el.matches('small, h3, .wk-links, .slide-activity-nav')) continue;
        if (el.matches('.iv-review')) {
          const q = el.cloneNode(true);
          q.querySelectorAll('.iv-a-row').forEach(x => x.remove());
          source.push(q);
          continue;
        }
        source.push(el);
      }
      const links = s.querySelector('.wk-links');
      const done = window.SlideActivity.mount({
        title: d.title, source, url: new URL(d.url, location.href).href,
        anchor: links || s.querySelector('.iv-review'), where: links ? 'beforebegin' : 'afterend',
        current: !s.hidden, items: d.items,
        key: 'interview/' + location.pathname.split('/').pop() + '/' + s.dataset.iv,
        unit: d.small, course: '취업 면접',
        questions: [d.prompt, d.review]
      });
      if (done) break;
    }
  }
  if (window.SlideActivity) attach();
  else {
    const script = document.createElement('script');
    script.src = location.protocol === 'file:' ? new URL('../links/slide-activity.js', scriptURL).href : 'https://hongyul67-cpu.github.io/links/slide-activity.js';
    script.onload = attach;
    document.head.append(script);
  }
})();
