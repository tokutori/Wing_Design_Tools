'use strict';
const $ = selector => document.querySelector(selector);
const theme = $('#theme');
function setTheme(light) {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  theme.setAttribute('aria-pressed', String(light));
  theme.title = light ? 'ダークモードに切り替え' : 'ライトモードに切り替え';
}
try { setTheme(localStorage.getItem('portal.theme') === 'light'); }
catch { setTheme(false); }
theme.onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'light');
  try { localStorage.setItem('portal.theme', document.documentElement.dataset.theme); }
  catch { /* 保存できないブラウザでも切り替えは有効 */ }
};

const category = $('select');
const query = $('input');
for (const value of new Set(tools.map(tool => tool.category))) {
  category.add(new Option(value, value));
}
const entries = tools.map(tool => {
  const card = $('template').content.firstElementChild.cloneNode(true);
  const find = selector => card.querySelector(selector);
  find('h2').textContent = tool.name;
  find('small').textContent = tool.category;
  find('p').textContent = tool.description;
  find('.tool-icon').classList.add(tool.icon || 'generic');
  find('.launch').href = tool.web;
  find('.guide').href = tool.guide;
  find('.repo').href = 'https://github.com/' + tool.repo;
  find('nav').setAttribute('aria-label', tool.name);
  $('#list').append(card);
  return {tool, card, find};
});
function filter() {
  const terms = query.value.normalize('NFKC').toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const {tool, card} of entries) {
    const text = [tool.name, tool.description, tool.category, tool.repo].join(' ').normalize('NFKC').toLowerCase();
    card.hidden = Boolean(category.value && category.value !== tool.category) ||
      !terms.every(term => text.includes(term));
    if (!card.hidden) count++;
  }
  $('output').textContent = count + ' 件';
  $('#empty').hidden = count !== 0;
}
query.oninput = category.onchange = filter;
$('#empty button').onclick = () => {
  query.value = category.value = '';
  filter();
  query.focus();
};
filter();

async function check({tool, find}, web) {
  const version = find(web ? '.web' : '.release');
  const date = version.closest('div').querySelector('.date');
  const url = web ? new URL('version.json', tool.web) :
    'https://api.github.com/repos/' + tool.repo + '/releases/latest';
  if (!web) version.href = find('.repo').href + '/releases';
  version.textContent = '確認中…';
  date.textContent = '';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url, {cache: 'no-cache', signal: controller.signal});
    if (!response.ok) throw Error(response.status);
    const data = await response.json();
    const value = web ? data.version : data.tag_name;
    if (typeof value !== 'string' || !value) throw Error('missing version');
    version.textContent = value;
    if (!web) version.href += '/tag/' + encodeURIComponent(value);
    const stamp = web ? response.headers.get('Last-Modified') : data.published_at;
    if (stamp && Number.isFinite(Date.parse(stamp))) {
      date.textContent = (web ? '配信更新 ' : 'リリース ') +
        new Date(stamp).toLocaleDateString('ja-JP');
    }
    return true;
  } catch {
    version.textContent = '取得不可';
    return false;
  } finally { clearTimeout(timer); }
}
async function refresh() {
  $('#refresh').disabled = true;
  $('#status').textContent = 'バージョンを確認中…';
  const results = await Promise.all(entries.flatMap(entry => [check(entry,true), check(entry,false)]));
  $('#status').textContent = (results.every(Boolean) ? '確認完了 ' : '一部取得不可・確認時刻 ') +
    new Date().toLocaleTimeString('ja-JP');
  $('#refresh').disabled = false;
}
$('#refresh').onclick = refresh;
refresh();
