const $ = s => document.querySelector(s), { designs, draw } = Cards;
const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
const lines = {
  早安: ['新的一天，願您平安喜樂', '身體健康，就是最大的財富', '早起喝杯溫水，暖胃又暖心', '知足的人，天天都是好日子', '記得吃早餐，再忙也要顧身體', '一句早安，一份惦記', '笑一笑，好運自然來'],
  午安: ['吃飽飽，下午更有精神', '忙了一上午，休息一下吧', '願好心情陪您一整天', '喝口茶，歇歇腳', '再忙，也別忘了吃飯'],
  晚安: ['辛苦了一天，祝您好夢', '放下今天，明天會更好', '早點休息，別滑手機囉', '蓋好被子，別著涼了', '願您一夜好眠'],
  週末: ['出門走走，心情也會跟著好', '和家人吃頓飯，就是幸福', '放慢腳步，好好休息', '約老朋友，喝杯茶聊聊天'],
  新年: ['三羊開泰，福氣滿滿', '平安健康，萬事如意', '新的一年，好事連連', '花開富貴，歲歲平安', '闔家平安，笑口常開', '財源廣進，喜氣洋洋'],
  生日: ['福如東海，壽比南山', '願您天天開心，年年健康', '心想事成，青春永駐', '又長一歲，福氣加倍'],
  節日: ['月圓人圓，事事圓滿', '闔家團圓，平安喜樂', '佳節愉快，福氣滿滿'],
  感謝: ['有您真好，感恩在心', '謝謝您一直以來的照顧', '這份心意，我記在心裡']
};
let me = { name: '', photo: '', mark: true, ...read('me', {}) }, photo = null, cat = '全部', cur = null, st = {}, busy = false;
const opts = () => ({ name: me.name, photo, mark: me.mark });
const paint = (cv, d, o) => draw(cv.getContext('2d'), d, o);
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); };
window.nativeResult = (ok, text) => { busy = false; if (text) toast(text); };

function pick(now = new Date()) {
  const md = `${now.getMonth() + 1}/${now.getDate()}`, y = now.getFullYear(), h = now.getHours(), n = Math.floor((now - new Date(y, 0, 0)) / 864e5);
  if (md === '12/22') return designs.find(d => d.id === 'f1');
  if (md === '12/31' || md === '1/1') return designs.find(d => d.id === 'y3');
  if (y === 2027 && md === '2/20') return designs.find(d => d.id === 'f2');
  if (y === 2027 && now.getMonth() === 1 && now.getDate() >= 5 && now.getDate() <= 11) return designs.find(d => d.id === ['y1', 'y2', 'y4'][now.getDate() % 3]);
  const c = h >= 18 || h < 4 ? '晚安' : h >= 11 ? '午安' : (now.getDay() % 6 === 0 ? '週末' : '早安'), l = designs.filter(d => d.cat === c);
  return l[n % l.length];
}
const todays = pick();
const small = document.createElement('canvas'); small.width = small.height = 1080;
let run = 0;
function grid() {
  const token = ++run, box = $('#grid'); box.replaceChildren();
  const list = designs.filter(d => cat === '全部' || d.cat === cat);
  const cells = list.map(d => { const b = document.createElement('button'), k = document.createElement('canvas'); k.width = k.height = 400; b.ariaLabel = `${d.t}，${d.m}`; b.append(k); b.onclick = () => edit(d); box.append(b); return [d, k]; });
  (function step() { if (token !== run || !cells.length) return; const [d, k] = cells.shift(); paint(small, d, opts()); k.getContext('2d').drawImage(small, 0, 0, 400, 400); setTimeout(step, 0); })();
}
function cats() { const box = $('#cats'); box.replaceChildren(...['全部', ...new Set(designs.map(d => d.cat))].map(c => { const b = document.createElement('button'); b.textContent = c; b.setAttribute('aria-pressed', c === cat); b.onclick = () => { cat = c; cats(); grid(); }; return b; })); }
function home() { paint($('#today canvas'), todays, opts()); $('#today').ariaLabel = `${todays.t}，${todays.m}`; const p = $('#mePic'); p.textContent = me.photo ? '' : (me.name[0] || '我'); p.style.backgroundImage = me.photo ? `url(${me.photo})` : ''; grid(); }
function show(id) { $(id).hidden = false; history.pushState({ id }, ''); }
window.onpopstate = () => { document.activeElement?.blur(); $('#editor').hidden = $('#card').hidden = true; };
document.querySelectorAll('.back').forEach(b => b.onclick = () => history.back());

function render() { paint($('#big'), cur, { ...(st.me ? opts() : { mark: me.mark }), title: st.title, msg: st.msg, size: st.size }); }
function edit(d) { cur = d; st = { title: d.t, msg: d.m, size: 1, me: true, i: 0 }; $('#title').value = st.title; $('#msg').value = st.msg; $('#showMe').checked = true; render(); show('#editor'); $('#editor .scroll').scrollTop = 0; }
$('#today').onclick = $('#sendToday').onclick = () => edit(todays);
$('#title').oninput = e => { st.title = e.target.value; render(); };
$('#msg').oninput = e => { st.msg = e.target.value; render(); };
$('#next').onclick = () => { const l = lines[cur.cat]; do st.msg = l[st.i++ % l.length]; while (st.msg === $('#msg').value); $('#msg').value = st.msg; render(); };
$('#bigger').onclick = () => { st.size = Math.min(1.6, st.size + .15); render(); };
$('#smaller').onclick = () => { st.size = Math.max(.7, st.size - .15); render(); };
$('#showMe').onchange = e => { st.me = e.target.checked; render(); if (st.me && !me.name && !photo) openCard(); };

async function send(how) {
  if (busy) return; const url = $('#big').toDataURL('image/jpeg', .92);
  if (window.Android) { busy = true; how === 'save' ? Android.save(url) : Android.share(url, how === 'line'); return; }
  const file = new File([await (await fetch(url)).blob()], '日日早安.jpg', { type: 'image/jpeg' });
  if (how !== 'save' && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch { } return; }
  const a = document.createElement('a'); a.href = url; a.download = file.name; a.click(); toast('圖片已儲存');
}
$('#save').onclick = () => send('save'); $('#line').onclick = () => send('line'); $('#more').onclick = () => send('share');

function pic() { $('#preview').hidden = !me.photo; $('#noPic').hidden = !!me.photo; if (me.photo) $('#preview').src = me.photo; }
function openCard() { $('#name').value = me.name; $('#mark').checked = me.mark; pic(); show('#card'); }
const loadPhoto = () => new Promise(r => { photo = null; if (!me.photo) return r(); const i = new Image(); i.onload = () => { photo = i; r(); }; i.onerror = r; i.src = me.photo; });
const keep = () => { try { localStorage.setItem('me', JSON.stringify(me)); } catch { toast('照片太大，沒有存起來'); } };
$('#openMe').onclick = openCard; $('#pick').onclick = () => $('#file').click();
$('#file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const b = await createImageBitmap(f), q = Math.min(b.width, b.height), k = document.createElement('canvas'); k.width = k.height = 320; k.getContext('2d').drawImage(b, (b.width - q) / 2, (b.height - q) / 2, q, q, 0, 0, 320, 320); me.photo = k.toDataURL('image/jpeg', .88); keep(); await loadPhoto(); pic(); redraw(); } catch { toast('這張照片打不開，請換一張'); } };
$('#unpic').onclick = () => { me.photo = ''; photo = null; keep(); pic(); redraw(); };
function redraw() { home(); if (cur) render(); }
$('#name').oninput = e => { me.name = e.target.value.trim(); keep(); clearTimeout(redraw.t); redraw.t = setTimeout(redraw, 300); };
$('#mark').onchange = e => { me.mark = e.target.checked; keep(); redraw(); };
$('#done').onclick = () => history.back();
$('#date').textContent = new Intl.DateTimeFormat('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date());
cats(); loadPhoto().then(home); document.fonts?.ready.then(home);
