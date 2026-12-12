// 예식 일시: 2027-06-05 (토) 12:30, 한국 시간
const WEDDING = new Date('2027-06-05T12:30:00+09:00');

// 달력
(function renderCalendar() {
  const el = document.getElementById('calendar');
  const y = 2027, m = 5; // 6월 (0부터 시작)
  const heads = ['일', '월', '화', '수', '목', '금', '토'];
  let html = heads.map((d, i) => `<div class="cal-head${i === 0 ? ' sun' : ''}">${d}</div>`).join('');
  const first = new Date(y, m, 1).getDay();
  const last = new Date(y, m + 1, 0).getDate();
  for (let i = 0; i < first; i++) html += '<div></div>';
  for (let d = 1; d <= last; d++) {
    const dow = (first + d - 1) % 7;
    const cls = ['cal-day', dow === 0 ? 'sun' : '', d === 5 ? 'is-wedding' : ''].join(' ').trim();
    html += `<div class="${cls}">${d}</div>`;
  }
  el.innerHTML = html;
})();

// D-day
(function renderDday() {
  const el = document.getElementById('dday');
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(2027, 5, 5);
  const diff = Math.round((target - today) / 86400000);
  if (diff > 0) el.textContent = `결혼식까지 ${diff}일 남았습니다`;
  else if (diff === 0) el.textContent = '오늘 결혼합니다';
  else el.textContent = '';
})();

// 복사 + 토스트
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}
document.querySelectorAll('.copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    await copyText(btn.dataset.copy);
    showToast('계좌번호가 복사되었습니다');
  });
});
document.getElementById('copy-link').addEventListener('click', async () => {
  await copyText(location.href);
  showToast('링크가 복사되었습니다');
});
