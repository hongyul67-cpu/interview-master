/* ══════════════════════════════════════════════════════════════
   면접 마스터 — 배우기 그림 모음 (보조07 · 2026-10-01)
   공용 그리기 도우미 links/fig.js 를 쓴다(사본 두지 않음). index.html 이 fig.js 다음에 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['LEARN 카드 제목'], draw:function(){ … } }
       cards — index.html 의 LEARN[].t 와 **글자까지 똑같이**. 그 카드 본문 아래에 그림이 붙는다
     순서 = 화면에 나오는 순서.

   그림 내용은 LEARN 카드 본문을 그대로 옮긴 것이다(카드에 없는 내용은 넣지 않음).
   전공 단답 그림(다이오드·실린더·서보 등)은 모양만 보여 주는 개념도다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow;

  var K = {
    ready: '내 경험을 직무와 연결하기',
    star: 'STAR로 경험 답변 정리하기',
    set3: '안전·갈등·개선 경험 찾기',
    safe: '작업 절차를 생략하라는 지시를 받았다면',
    tail: '꼬리질문에서 확인된 사실 말하기',
    weak: '출결·성적·근무지에 대해 답하기',
    match: '서류와 면접에서 내 역할 확인하기',
    unk: '모르는 전공 질문이 나왔을 때',
    tech: '전공 개념을 짧고 정확하게 설명하기',
    close: '마지막 말과 회사에 묻고 싶은 것'
  };

  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  function ok(x, y) { return t(x, y, '✓', { size: 20, b: 1, c: C.green, a: 'm' }); }
  function no(x, y) { return t(x, y, '✗', { size: 20, b: 1, c: C.red, a: 'm' }); }

  return {

  /* ─────────── 들어가기 ─────────── */
  ready: { cards: [K.ready],
    cap: '내 경험 창고에서 연습 주제 3가지마다 장면을 2개씩 — 재료 6개',
    draw: function () {
      var s = t(90, 26, '내 경험 창고', { a: 'm', b: 1, size: 16 }) +
        t(347, 26, '연습 주제 3가지', { a: 'm', b: 1, size: 16, c: C.blue });
      ['실습', '동아리', '아르바이트', '학급 활동'].forEach(function (w, i) {
        s += box(20, 48 + i * 56, 140, 40, { label: w, size: 15, fill: C.grayL });
        s += line(160, 68 + i * 56, 184, 68 + i * 56, { c: C.sub, w: 1.4 });
      });
      s += line(184, 68, 184, 236, { c: C.sub, w: 1.4 });
      ['① 우리 일을 아는가', '② 규정대로 일할 사람인가', '③ 함께 일할 수 있는가'].forEach(function (w, i) {
        var y = 46 + i * 80;
        s += arrow(184, y + 31, 226, y + 31, { c: C.sub, w: 1.4, head: 9 });
        s += box(230, y, 235, 64, { fill: C.blueL, c: C.blue });
        s += t(347, y + 20, w, { a: 'm', b: 1, size: 15, halo: false });
        s += box(285, y + 36, 58, 20, { fill: '#fff', c: C.blue, w: 1.2, r: 10, label: '장면 1', size: 13, b: 0 });
        s += box(351, y + 36, 58, 20, { fill: '#fff', c: C.blue, w: 1.2, r: 10, label: '장면 2', size: 13, b: 0 });
      });
      s += t(240, 290, '3가지 × 장면 2개 = 재료 6개 — 질문이 바뀌어도 꺼내 쓴다', { a: 'm', size: 14, b: 1, c: C.green });
      return F.svg(480, 308, s);
    } },

  /* ─────────── 답변의 뼈대 ─────────── */
  star: { cards: [K.star],
    cap: 'STAR 네 칸 — 내가 한 행동을 구체적으로 말한다 · 흔한 실패는 S 만 길고 A 는 한 줄',
    draw: function () {
      var s = t(20, 26, '행동이 구체적인 예시', { b: 1, size: 16, c: C.green });
      var rows = [['S', '상황', 60, '1문장'], ['T', '과제', 60, '1문장'], ['A', '내가 한 행동', 210, '3~4문장'], ['R', '결과·배움', 100, '1~2문장']];
      rows.forEach(function (r, i) {
        var y = 56 + i * 36, A = r[0] === 'A';
        s += F.num(32, y, r[0], { c: A ? C.blue : C.sub, r: 13, size: 15 });
        s += t(52, y, r[1], { size: 15, b: A ? 1 : 0, c: A ? C.blue : C.ink });
        s += box(160, y - 12, r[2], 24, { fill: A ? C.blue : C.grayM, c: A ? C.blue : C.line, w: 1, r: 5 });
        s += t(168 + r[2], y, r[3], { size: 14, b: A ? 1 : 0, c: A ? C.blue : C.sub });
      });
      s += line(20, 206, 460, 206, { c: C.edge, w: 1.4 });
      s += t(20, 228, '흔한 실패 — 상황만 길고 행동은 한 줄', { b: 1, size: 16, c: C.red });
      s += F.num(32, 260, 'S', { c: C.sub, r: 13, size: 15 }) + t(52, 260, '상황', { size: 15 }) +
        box(160, 248, 250, 24, { fill: C.grayM, c: C.line, w: 1, r: 5 }) + t(418, 260, '길다', { size: 14, c: C.sub });
      s += F.num(32, 294, 'A', { c: C.red, r: 13, size: 15 }) + t(52, 294, '행동', { size: 15, c: C.red, b: 1 }) +
        box(160, 282, 24, 24, { fill: C.red, c: C.red, w: 1, r: 5 }) + t(194, 294, '“열심히 했습니다”', { size: 14, c: C.red, b: 1 });
      return F.svg(480, 318, s);
    } },

  set3: { cards: [K.set3],
    cap: '안전·갈등·개선 경험 3개를 STAR 로 미리 써 두면 여러 질문에 돌려 쓴다',
    draw: function () {
      var s = t(105, 24, '내 경험 3개 (STAR)', { a: 'm', b: 1, size: 16, c: C.blue }) +
        t(375, 24, '여기에 돌려 쓴다', { a: 'm', b: 1, size: 16 });
      var L = ['① 안전 규정을\n지킨 경험', '② 갈등을\n중재한 경험', '③ 기존 방식을\n개선한 경험'];
      L.forEach(function (w, i) {
        var y = 42 + i * 72;
        s += box(20, y, 170, 58, { fill: C.blueL, c: C.blue, label: w, size: 15 });
        s += line(190, y + 29, 236, 142, { c: C.blue, w: 1.4 });
      });
      s += F.circle(240, 142, 7, { fill: C.blue, c: C.blue });
      ['자기소개서 문항', '“경험을 말해 보세요”', '상황 면접', '인성 질문'].forEach(function (w, i) {
        var y = 40 + i * 56;
        s += arrow(246, 142, 288, y + 20, { c: C.sub, w: 1.3, head: 9 });
        s += box(290, y, 172, 40, { label: w, size: 14, fill: C.grayL });
      });
      s += t(240, 280, '어떤 경험이 질문과 맞는지 먼저 고른다', { a: 'm', size: 14, c: C.orange, b: 1 });
      return F.svg(480, 298, s);
    } },

  /* ─────────── 상황 면접 ─────────── */
  safe: { cards: [K.safe],
    cap: '선배가 매뉴얼을 건너뛰자고 할 때 — 위험을 알리고 정해진 절차 확인',
    draw: function () {
      var s = t(240, 22, '선배가 “매뉴얼 건너뛰자”고 할 때 — 답의 순서', { a: 'm', b: 1, size: 16 });
      function cell(x, y, k, title, c, fill) {
        return box(x, y, 215, 110, { fill: fill || C.grayL, c: c || C.line, w: c ? 2 : 1.4 }) +
          F.num(x + 22, y + 22, k, { c: c || C.blue }) + t(x + 42, y + 22, title, { b: 1, size: 16 });
      }
      /* 1 결론 */
      s += cell(20, 40, '1', '결론 먼저');
      s += t(127, 88, '“안전이 우선입니다.”', { a: 'm', size: 16, b: 1, c: C.blue });
      s += t(127, 118, '위험 시 작업 중지·대피', { a: 'm', size: 13, c: C.sub });
      /* 2 크기 비교 — 저울 */
      s += cell(245, 40, '2', '지연과 위험 구분');
      var px = 352, py = 84;
      s += F.poly([[px, py], [px - 9, py + 50], [px + 9, py + 50]], { close: 1, fill: C.grayM, w: 1.2 });
      s += line(px - 72, py - 10, px + 72, py + 10, { w: 2.4 });
      s += line(px - 72, py - 10, px - 84, py + 6, { w: 1 }) + line(px - 72, py - 10, px - 60, py + 6, { w: 1 }) +
        F.path('M' + (px - 90) + ',' + (py + 6) + ' h36 a18,8 0 0 1 -36,0 Z', { fill: C.grayL, w: 1.4 });
      s += line(px + 72, py + 10, px + 60, py + 26, { w: 1 }) + line(px + 72, py + 10, px + 84, py + 26, { w: 1 }) +
        F.path('M' + (px + 54) + ',' + (py + 26) + ' h36 a18,8 0 0 1 -36,0 Z', { fill: C.red, c: C.red, w: 1.4 });
      s += t(px - 72, py + 30, '지연·민원', { a: 'm', size: 13, c: C.sub });
      s += t(px + 72, py + 50, '인명 사고', { a: 'm', size: 13, c: C.red, b: 1 });
      /* 3 내가 맡겠다 */
      s += cell(20, 175, '3', '관리감독자에게 보고');
      s += t(127, 222, '“감시인이 배치되지 않았습니다”', { a: 'm', size: 14, b: 1, c: C.blue });
      s += t(127, 254, '배치 확인 전 작업하지 않기', { a: 'm', size: 13, c: C.sub });
      /* 4 효율 대안 */
      s += cell(245, 175, '4', '일정 재조정', C.orange, C.orangeL);
      s += t(352, 222, '담당자와 지연 시간 공유', { a: 'm', size: 14, b: 1 });
      s += t(352, 254, '재개 절차와 일정 확인', { a: 'm', size: 13, c: C.sub });
      s += arrow(235, 95, 243, 95, { head: 9 });
      s += F.route([[352, 150], [352, 162], [127, 162], [127, 173]], { c: C.sub, w: 1.4, head: 9 });
      s += arrow(235, 230, 243, 230, { head: 9 });
      s += t(240, 304, '감시인을 임의로 대신하지 않는다. 감시 중 다른 업무를 겸하지 않는다.', { a: 'm', size: 13, c: C.red, b: 1 });
      return F.svg(480, 322, s);
    } },

  tail: { cards: [K.tail],
    cap: '네 가지 꼬리질문에 관찰과 보고 사실로 답하기',
    draw: function () {
      var s = t(116, 22, '꼬리질문', { a: 'm', b: 1, size: 16, c: C.red }) +
        t(361, 22, '답의 방향', { a: 'm', b: 1, size: 16, c: C.green });
      var R = [
        ['구체적으로\n어떤 사고가 나나?', '접근 열차를 못 보고\n선로 위에 남는 상황'],
        ['원인이\n무엇이라고 보나?', '이유를 추측하지 않고\n빠진 절차를 설명'],
        ['당신은 어떤\n행동을 했나?', '누구에게 언제\n무엇을 알렸나'],
        ['상사가 직접\n무시하라고 해도?', '결론은 그대로 +\n보고 체계로 확인받기']
      ];
      R.forEach(function (r, i) {
        var y = 40 + i * 66;
        s += box(16, y, 200, 54, { fill: C.redL, c: C.red, w: 1.4, label: r[0], size: 14, b: 0 });
        s += arrow(220, y + 27, 254, y + 27, { c: C.sub, head: 9 });
        s += box(258, y, 206, 54, { fill: C.greenL, c: C.green, w: 1.4, label: r[1], size: 14, b: 0 });
      });
      return F.svg(480, 314, s);
    } },

  /* ─────────── 약점 방어 ─────────── */
  weak: { cards: [K.weak],
    cap: '사실과 현재 조치를 연결하기 · 건강 정보는 생략할 수 있다',
    draw: function () {
      var s = box(16, 112, 132, 66, { fill: C.grayL, label: '약점 질문\n(출결·성적·거리)', size: 14 });
      /* 좋은 길 */
      s += F.route([[148, 130], [164, 130], [164, 62], [176, 62]], { c: C.green, w: 1.6, head: 9 });
      s += box(178, 40, 72, 44, { fill: C.greenL, c: C.green, label: '인정', size: 15 });
      s += arrow(252, 62, 262, 62, { c: C.green, head: 8 });
      s += box(264, 40, 72, 44, { fill: C.greenL, c: C.green, label: '원인', size: 15 });
      s += arrow(338, 62, 348, 62, { c: C.green, head: 8 });
      s += box(350, 40, 114, 44, { fill: C.greenL, c: C.green, label: '지금 하는 조치', size: 15 });
      s += ok(462, 26);
      s += t(321, 104, '“버스 시각을 확인해 출발 시간을 바꿨습니다.”', { a: 'm', size: 13, c: C.green });
      /* 나쁜 길 */
      s += F.route([[148, 160], [164, 160], [164, 216], [176, 216]], { c: C.red, w: 1.6, head: 9 });
      s += box(178, 194, 150, 44, { fill: C.redL, c: C.red, label: '대응 빠짐', size: 15 });
      s += arrow(330, 216, 348, 216, { c: C.red, head: 8 });
      s += box(350, 194, 114, 44, { fill: C.redL, c: C.red, label: '대책은?', size: 15 });
      s += no(462, 180);
      s += t(321, 258, '“버스를 놓쳤어요.”', { a: 'm', size: 13, c: C.red });
      return F.svg(480, 278, s);
    } },

  match: { cards: [K.match],
    cap: '자기소개서와 면접에서 경험 대조하기 · 상황과 행동을 구분한다',
    draw: function () {
      var s = t(240, 22, '서류와 면접 답은 “한 사람”이어야 한다', { a: 'm', b: 1, size: 16 });
      [['자기소개서', '“꼼꼼합니다”'], ['인성검사', '“성격이 매우 급함”'], ['면접 답', '전날 서류 다시 읽기']].forEach(function (d, i) {
        var x = 20 + i * 152;
        s += box(x, 40, 136, 40, { fill: C.blueL, c: C.blue, label: d[0], size: 15 });
        s += t(x + 68, 98, d[1], { a: 'm', size: 13, c: i === 2 ? C.green : C.ink, b: i === 2 ? 1 : 0 });
      });
      s += line(130, 116, 214, 116, { c: C.red, w: 1.6 }) + t(172, 116, '≠', { a: 'm', size: 20, b: 1, c: C.red });
      s += t(172, 140, '달라 보이는 부분은 상황을 설명', { a: 'm', size: 14, b: 1, c: C.red });
      s += line(20, 162, 460, 162, { c: C.edge, w: 1.4 });
      s += t(20, 184, '자소서에 쓴 프로젝트 — 이 4칸을 다 답할 수 있게', { b: 1, size: 15 });
      ['만든 시기', '재료', '가공 방법', '아쉬운 점'].forEach(function (w, i) {
        s += box(20 + i * 112, 202, 100, 44, { fill: C.orangeL, c: C.orange, label: w, size: 15 });
      });
      s += t(240, 268, '내가 직접 한 일을 기록과 대조한다.', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 286, s);
    } },

  /* ─────────── 전공 질문 ─────────── */
  unk: { cards: [K.unk],
    cap: '모르는 전공 질문 — 지어내면 꼬리질문에서 무너진다 · 인정하고 아는 것까지, 장비 이름과 프로그램 구분',
    draw: function () {
      var s = box(16, 108, 124, 64, { fill: C.grayL, label: '모르는\n전공 질문', size: 15 });
      /* 지어내기 */
      s += F.route([[140, 126], [152, 126], [152, 62], [158, 62]], { c: C.red, w: 1.6, head: 9 });
      s += box(160, 40, 105, 44, { fill: C.redL, c: C.red, label: '지어내기', size: 15 });
      s += arrow(267, 62, 276, 62, { c: C.red, head: 8 });
      s += box(278, 40, 95, 44, { fill: C.redL, c: C.red, label: '꼬리질문', size: 15 });
      s += arrow(375, 62, 384, 62, { c: C.red, head: 8 });
      s += box(386, 40, 80, 44, { fill: C.red, c: C.red, label: '무너짐', size: 15, lc: '#fff' });
      s += no(426, 104);
      /* 인정하고 아는 것까지 */
      s += F.route([[140, 154], [152, 154], [152, 218], [158, 218]], { c: C.green, w: 1.6, head: 9 });
      s += box(160, 192, 105, 52, { fill: C.greenL, c: C.green, label: '“정확히\n알지 못합니다”', size: 14 });
      s += arrow(267, 218, 276, 218, { c: C.green, head: 8 });
      s += box(278, 196, 95, 44, { fill: C.greenL, c: C.green, label: '아는 것까지', size: 15 });
      s += arrow(375, 218, 384, 218, { c: C.green, head: 8 });
      s += box(386, 196, 80, 44, { fill: C.greenL, c: C.green, label: '프로그램 예시', size: 14 });
      s += ok(426, 176);
      s += t(212, 268, '“끝나면 바로\n찾아볼게요”', { a: 'm', size: 13, c: C.sub });
      s += t(325, 268, '“근접센서는\n닿지 않아도 감지”', { a: 'm', size: 13, c: C.sub });
      s += t(426, 268, '“XG5000\n으로 작성”', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 294, s);
    } },

  diode: { cards: [K.tech],
    cap: '일반 다이오드는 한 방향으로 전류가 더 잘 흐른다(정류) · 트랜지스터는 작은 신호로 큰 전류를 켜고 끈다(스위칭·증폭)',
    draw: function () {
      var s = t(120, 26, '다이오드 — 정류', { a: 'm', b: 1, size: 17 }) +
        t(360, 26, '트랜지스터', { a: 'm', b: 1, size: 17 }) + divider(240, 16, 222);
      /* 다이오드 기호 */
      s += line(30, 100, 102, 100) + F.poly([[102, 80], [102, 120], [138, 100]], { close: 1, fill: C.ink, w: 1.6 }) +
        line(138, 80, 138, 120, { w: 2.6 }) + line(138, 100, 210, 100);
      s += arrow(50, 60, 190, 60, { c: C.green, w: 2 }) + t(120, 46, '이쪽으로 흐른다', { a: 'm', size: 14, c: C.green, b: 1 });
      s += arrow(190, 142, 140, 142, { c: C.red, w: 2 }) + line(110, 142, 140, 142, { c: C.red, w: 2, dash: '4 4' }) +
        t(100, 142, '✗', { a: 'm', size: 18, b: 1, c: C.red }) + t(120, 166, '역방향은 거의 차단', { a: 'm', size: 14, c: C.red, b: 1 });
      s += t(120, 204, '순방향으로 잘 흐른다', { a: 'm', size: 15, b: 1 });
      /* NPN 트랜지스터 기호 */
      var cx = 360, cy = 110;
      s += F.circle(cx, cy, 38, { fill: '#fff', w: 1.6 });
      s += line(290, cy, 346, cy) + line(346, cy - 22, 346, cy + 22, { w: 3 });
      s += line(346, cy - 10, 374, cy - 32) + line(374, cy - 32, 374, cy - 66);
      s += arrow(346, cy + 10, 374, cy + 32, { head: 10 }) + line(374, cy + 32, 374, cy + 66);
      s += t(282, cy - 14, 'B', { size: 14, b: 1, a: 'm' }) + t(390, cy - 58, 'C', { size: 14, b: 1 }) + t(390, cy + 58, 'E', { size: 14, b: 1 });
      s += arrow(270, cy + 22, 300, cy + 22, { c: C.blue, w: 1.4, head: 8 }) + t(262, cy + 40, '작은 신호', { size: 13, c: C.blue, b: 1 });
      s += arrow(420, cy - 60, 420, cy + 50, { c: C.orange, w: 4, head: 14 }) + t(430, cy - 6, '큰\n전류', { size: 13, c: C.orange, b: 1 });
      s += t(360, 204, '작은 신호로 큰 전류를 켜고 끈다', { a: 'm', size: 14, b: 1 });
      return F.svg(480, 226, s);
    } },

  wave: { cards: [K.tech],
    cap: '아날로그는 연속적인 값, 디지털은 구별되는 단계로 표현한다',
    draw: function () {
      var s = t(120, 26, '아날로그 — 연속', { a: 'm', b: 1, size: 17 }) +
        t(360, 26, '디지털 예시 — 0과 1', { a: 'm', b: 1, size: 17, c: C.blue }) + divider(240, 16, 196);
      function axes(x0) {
        return arrow(x0, 160, x0 + 180, 160, { c: C.sub, w: 1.2, head: 8 }) + arrow(x0, 170, x0, 50, { c: C.sub, w: 1.2, head: 8 }) +
          t(x0 + 184, 160, '시간', { size: 13, c: C.sub });
      }
      s += axes(20) + axes(260);
      var p = [];
      for (var i = 0; i <= 60; i++) { var x = 26 + i * 2.6; p.push([x, 110 - 38 * Math.sin(i / 60 * Math.PI * 3) - 8 * Math.sin(i / 60 * Math.PI * 7)]); }
      s += F.poly(p, { c: C.green, w: 2.6 });
      s += F.poly([[266, 140], [296, 140], [296, 72], [336, 72], [336, 140], [356, 140], [356, 72], [406, 72], [406, 140], [434, 140]], { c: C.blue, w: 2.6 });
      s += t(247, 72, '1', { a: 'e', size: 15, b: 1, c: C.blue }) + t(247, 140, '0', { a: 'e', size: 15, b: 1, c: C.blue });
      s += t(120, 188, '값이 끊기지 않고 이어진다', { a: 'm', size: 14 });
      s += t(360, 188, '두 단계로 표시한 예시', { a: 'm', size: 14 });
      return F.svg(480, 206, s);
    } },

  cyl: { cards: [K.tech],
    cap: '단동 실린더의 복귀는 스프링 또는 외력(그림은 스프링 예시) · 복동 실린더는 양방향 모두 공기로',
    draw: function () {
      var s = t(120, 26, '단동 실린더', { a: 'm', b: 1, size: 17 }) +
        t(360, 26, '복동 실린더', { a: 'm', b: 1, size: 17, c: C.blue }) + divider(240, 16, 214);
      function barrel(x0) {
        return box(x0, 84, 150, 54, { fill: C.grayL, r: 3, w: 2.2 }) +
          box(x0 + 52, 86, 12, 50, { fill: C.grayM, r: 2, w: 1.6 }) +
          box(x0 + 64, 104, 118, 14, { fill: C.grayM, r: 2, w: 1.6 });
      }
      /* 단동 */
      s += barrel(25);
      var z = [[89, 111]];
      for (var i = 1; i <= 9; i++) z.push([89 + i * 9.4, i % 2 ? 92 : 130]);
      z.push([175, 111]);
      s += F.poly(z, { c: C.orange, w: 1.6 });
      s += line(40, 84, 40, 58, { w: 2 }) + arrow(40, 46, 40, 82, { c: C.blue, w: 2, head: 10 }) + t(50, 50, '공기', { size: 14, c: C.blue, b: 1 });
      s += arrow(160, 158, 205, 158, { c: C.blue, w: 2, head: 9 }) + t(182, 176, '밀기 = 공기', { a: 'm', size: 13, c: C.blue });
      s += arrow(110, 158, 70, 158, { c: C.orange, w: 2, head: 9 }) + t(90, 176, '복귀 = 스프링', { a: 'm', size: 13, c: C.orange, b: 1 });
      s += t(120, 204, '공기 구멍 1개', { a: 'm', size: 14, b: 1 });
      /* 복동 */
      s += barrel(265);
      s += line(280, 84, 280, 58, { w: 2 }) + arrow(280, 46, 280, 82, { c: C.blue, w: 2, head: 10 }) + t(290, 50, '전진', { size: 14, c: C.blue, b: 1 });
      s += line(400, 84, 400, 58, { w: 2 }) + arrow(400, 46, 400, 82, { c: C.blue, w: 2, head: 10 }) + t(410, 50, '후진', { size: 14, c: C.blue, b: 1 });
      s += arrow(330, 158, 410, 158, { c: C.blue, w: 2, head: 9, both: true }) + t(370, 176, '양방향 모두 공기', { a: 'm', size: 13, c: C.blue });
      s += t(360, 204, '공기 구멍 2개', { a: 'm', size: 14, b: 1 });
      return F.svg(480, 222, s);
    } },

  servo: { cards: [K.tech],
    cap: '서보모터 — 지금 위치·속도를 되먹임(피드백)으로 돌려 보내 정밀하게 맞춘다',
    draw: function () {
      var s = t(240, 24, '서보모터 — 되먹임으로 정밀하게', { a: 'm', b: 1, size: 16 });
      s += box(16, 58, 100, 56, { fill: C.grayL, label: '지령\n(위치·속도)', size: 14 });
      s += arrow(118, 86, 146, 86, { head: 9 });
      s += box(148, 58, 112, 56, { fill: C.blueL, c: C.blue, label: '제어기\n(드라이버)', size: 14 });
      s += arrow(262, 86, 290, 86, { head: 9 });
      s += box(292, 58, 100, 56, { fill: C.blue, c: C.blue, label: '서보모터', size: 15, lc: '#fff' });
      s += arrow(394, 86, 424, 86, { head: 9 }) + t(452, 86, '움직임', { a: 'm', size: 13, b: 1 });
      s += F.route([[342, 114], [342, 156], [204, 156], [204, 116]], { c: C.green, w: 2.2, head: 10, flow: true });
      s += box(232, 142, 82, 28, { fill: '#fff', c: C.green, w: 1.4, r: 6, label: '검출기', size: 13, lc: C.green });
      s += t(240, 192, '지금 위치를 되돌려 보내 → 지령과의 차이를 고친다', { a: 'm', size: 14, c: C.green, b: 1 });
      return F.svg(480, 212, s);
    } },

  closing: { cards: [K.close],
    cap: '마지막 말은 나를 설명하고, 회사에 하는 질문은 아직 모르는 사실을 확인합니다.',
    draw: function () {
      var s = '';
      [['마지막 말', '빠진 강점 한 가지', '내 행동과 근거'], ['회사에 할 질문', '공고에 없는 정보', '배치 전 교육은?']].forEach(function(row, i) {
        var y = 36 + i * 84, color = i ? C.green : C.blue;
        s += t(68, y, row[0], { size:15, b:1, c:color, a:'m' });
        s += box(130, y - 24, 146, 48, { fill:'#fff', c:color, r:6, label:row[1], size:15 });
        s += arrow(280, y, 308, y, {head:8, c:color});
        s += box(312, y - 24, 154, 48, { fill:'#fff', c:color, r:6, label:row[2], size:15 });
      });
      return F.svg(480, 158, s);
    } },

  volt: { cards: [K.tech],
    cap: '전압 구분(교류) — 저압 1kV 이하 · 고압 1kV 초과 7kV 이하 · 특고압 7kV 초과 (한국전기설비규정)',
    draw: function () {
      var s = t(240, 24, '전압 구분 — 교류(AC) 기준', { a: 'm', b: 1, size: 16 });
      s += box(20, 70, 130, 46, { fill: C.blueL, c: C.blue, r: 4, label: '저압', size: 16 });
      s += box(150, 70, 150, 46, { fill: C.orangeL, c: C.orange, r: 4, label: '고압', size: 16 });
      s += box(300, 70, 160, 46, { fill: C.redL, c: C.red, r: 4, label: '특고압', size: 16 });
      s += line(150, 62, 150, 126, { w: 2 }) + line(300, 62, 300, 126, { w: 2 });
      s += t(150, 52, '1kV', { a: 'm', size: 15, b: 1 }) + t(300, 52, '7kV', { a: 'm', size: 15, b: 1 });
      s += t(85, 146, '1kV 이하', { a: 'm', size: 14 });
      s += t(225, 152, '1kV 초과\n7kV 이하', { a: 'm', size: 14 });
      s += t(380, 146, '7kV 초과', { a: 'm', size: 14 });
      s += t(240, 194, '직류의 저압 상한은 1.5 kV · 특고압은 교류와 직류 모두 7 kV 초과', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 214, s);
    } }

  };
})();
