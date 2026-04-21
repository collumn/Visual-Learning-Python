const lessons = [
  'variables', 'for-loop', 'while-loop',
  'if-else', 'lists', 'dicts', 'functions'
];
 
let currentLesson = 'variables';
let animTimers = [];
 
// NAV 
function navigate(id) {
  clearAllTimers();
  currentLesson = id;
 
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.lesson === id);
  });
 
  document.querySelectorAll('.lesson').forEach(el => {
    el.classList.toggle('active', el.id === `lesson-${id}`);
  });
 
  updateProgress();
  updateTopbar(id);
  resetLesson(id);
}
 
function clearAllTimers() {
  animTimers.forEach(t => clearTimeout(t));
  animTimers = [];
}
 
function delay(fn, ms) {
  const t = setTimeout(fn, ms);
  animTimers.push(t);
  return t;
}
 
function updateProgress() {
  const idx = lessons.indexOf(currentLesson);
  document.querySelectorAll('.prog-seg').forEach((el, i) => {
    el.classList.toggle('done', i <= idx);
  });
}
 
const topbarMeta = {
  'variables': { label: 'Basics', color: '#2563eb', bg: '#eff6ff', title: 'Variables', desc: 'Store and change values in named containers' },
  'for-loop':  { label: 'Loops', color: '#ea580c', bg: '#fff7ed', title: 'For Loops', desc: 'Repeat code for each item in a sequence' },
  'while-loop':{ label: 'Loops', color: '#7c3aed', bg: '#f5f3ff', title: 'While Loops', desc: 'Repeat code as long as a condition is true' },
  'if-else':   { label: 'Control', color: '#16a34a', bg: '#f0fdf4', title: 'If / Else', desc: 'Make decisions and branch your code' },
  'lists':     { label: 'Data', color: '#ea580c', bg: '#fff7ed', title: 'Lists', desc: 'Store multiple values in an ordered collection' },
  'dicts':     { label: 'Data', color: '#0d9488', bg: '#f0fdfa', title: 'Dictionaries', desc: 'Store key-value pairs like a real-world dictionary' },
  'functions': { label: 'Functions', color: '#2563eb', bg: '#eff6ff', title: 'Functions', desc: 'Package reusable code into callable blocks' },
};
 
function updateTopbar(id) {
  const m = topbarMeta[id];
  const badge = document.querySelector('.topic-badge');
  const title = document.querySelector('.topbar-title');
  const desc  = document.querySelector('.topbar-desc');
  badge.textContent = m.label;
  badge.style.background = m.bg;
  badge.style.color = m.color;
  title.textContent = m.title;
  desc.textContent = m.desc;
}
 
//  RESET / INIT 
function resetLesson(id) {
  switch(id) {
    case 'variables': initVariables(); break;
    case 'for-loop':  initForLoop(); break;
    case 'while-loop':initWhileLoop(); break;
    case 'if-else':   initIfElse(); break;
    case 'lists':     initLists(); break;
    case 'dicts':     initDicts(); break;
    case 'functions': initFunctions(); break;
  }
}
 
//  VARIABLES 
function initVariables() {
  const vars = { name: '"Alice"', age: 25, score: 0 };
  renderVarCards(vars, 'var-cards');
}
 
function renderVarCards(vars, containerId) {
  const c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = '';
  Object.entries(vars).forEach(([k, v]) => {
    const card = document.createElement('div');
    card.className = 'var-card';
    card.id = `vc-${k}`;
    card.innerHTML = `<div class="var-name">${k}</div><div class="var-val">${v}</div>`;
    c.appendChild(card);
  });
}
 
function runVariables() {
  const steps = [
    { name: 'name', val: '"Alice"' },
    { name: 'age',  val: 25 },
    { name: 'score', val: 0 },
    { name: 'score', val: 10 },
    { name: 'age',   val: 26 },
    { name: 'name',  val: '"Bob"' },
  ];
 
  steps.forEach((s, i) => {
    delay(() => {
      const card = document.getElementById(`vc-${s.name}`);
      if (!card) return;
      card.querySelector('.var-val').textContent = s.val;
      card.classList.add('changed');
      setTimeout(() => card.classList.remove('changed'), 600);
    }, i * 700);
  });
}
 
//  FOR LOOP 
function initForLoop() {
  const viz = document.getElementById('for-viz');
  const out  = document.getElementById('for-output');
  if (viz) viz.innerHTML = '';
  if (out) out.innerHTML = '<span style="color:#6272a4">// output appears here</span>';
}
 
function runForLoop() {
  const items = document.getElementById('for-items').value.split(',').map(s => s.trim()).filter(Boolean);
  const viz = document.getElementById('for-viz');
  const out  = document.getElementById('for-output');
  viz.innerHTML = '';
  out.innerHTML = '';
 
  // create boxes
  items.forEach((item, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'loop-item';
    wrap.innerHTML = `
      <div class="loop-box" id="fb-${i}" style="background:#f0ece3;color:#1a1814">${item}</div>
      <div class="loop-label">[${i}]</div>`;
    viz.appendChild(wrap);
  });
 
  // animate each
  items.forEach((item, i) => {
    delay(() => {
      document.getElementById(`fb-${i}`).classList.add('show');
    }, i * 80);
 
    delay(() => {
      // activate
      document.querySelectorAll('.loop-box').forEach(b => b.classList.remove('active'));
      const box = document.getElementById(`fb-${i}`);
      box.style.background = '#eff6ff';
      box.style.color = '#2563eb';
      box.classList.add('active');
 
      // output
      const line = document.createElement('div');
      line.className = 'output-line';
      line.textContent = `Hello, ${item}!`;
      out.appendChild(line);
      requestAnimationFrame(() => requestAnimationFrame(() => line.classList.add('show')));
    }, 400 + i * 500);
  });
 
  delay(() => {
    document.querySelectorAll('.loop-box').forEach(b => b.classList.remove('active'));
  }, 400 + items.length * 500 + 300);
}
 
//  WHILE LOOP 
function initWhileLoop() {
  const track = document.getElementById('while-track');
  const out   = document.getElementById('while-output');
  if (track) track.innerHTML = '';
  if (out) out.innerHTML = '<span style="color:#6272a4">// output appears here</span>';
}
 
function runWhileLoop() {
  const limit = parseInt(document.getElementById('while-limit').value) || 5;
  const track = document.getElementById('while-track');
  const out   = document.getElementById('while-output');
  track.innerHTML = '';
  out.innerHTML = '';
 
  let i = 0;
  const max = Math.min(limit, 10);
 
  function addRow(n, pass) {
    const row = document.createElement('div');
    row.className = 'while-row';
    const checkLabel = `count (${n}) < ${max}`;
    row.innerHTML = `
      <div class="while-counter">count = ${n}</div>
      <div class="while-check">${checkLabel}</div>
      <div class="while-result ${pass ? 'pass' : 'fail'}">${pass ? '✓ run loop' : '✗ stop'}</div>`;
    track.appendChild(row);
    requestAnimationFrame(() => requestAnimationFrame(() => row.classList.add('show')));
  }
 
  for (let n = 0; n <= max; n++) {
    const pass = n < max;
    const capturedN = n;
    delay(() => {
      addRow(capturedN, pass);
      if (pass) {
        const line = document.createElement('div');
        line.className = 'output-line';
        line.textContent = `count is ${capturedN}`;
        out.appendChild(line);
        requestAnimationFrame(() => requestAnimationFrame(() => line.classList.add('show')));
      }
    }, n * 450);
  }
}
 
//  IF / ELSE 
function initIfElse() {
  updateIfElse();
}
 
function updateIfElse() {
  const score = parseInt(document.getElementById('if-score').value) || 0;
  document.getElementById('if-score-display').textContent = score;
 
  const aBlock  = document.getElementById('cond-a');
  const bBlock  = document.getElementById('cond-b');
  const cBlock  = document.getElementById('cond-c');
  const dBlock  = document.getElementById('cond-d');
  const resultEl= document.getElementById('if-result');
 
  [aBlock, bBlock, cBlock, dBlock].forEach(b => { if(b) { b.classList.remove('active-true', 'active-false'); }});
 
  let result, branch;
  if (score >= 90) {
    result = '🏆 Grade: A — Excellent!'; branch = 'a';
  } else if (score >= 70) {
    result = '✅ Grade: B — Good job!'; branch = 'b';
  } else if (score >= 50) {
    result = '⚠️ Grade: C — Pass'; branch = 'c';
  } else {
    result = '❌ Grade: F — Keep studying'; branch = 'd';
  }
 
  ['a','b','c','d'].forEach(k => {
    const el = document.getElementById(`cond-${k}`);
    if (!el) return;
    el.classList.toggle('active-true', k === branch);
    el.classList.toggle('active-false', k !== branch);
  });
 
  if (resultEl) resultEl.textContent = result;
}
 
// LISTS 
function initLists() {
  renderList(['apple', 'banana', 'cherry'], false);
}
 
function renderList(items, animate) {
  const viz = document.getElementById('list-viz');
  if (!viz) return;
  viz.innerHTML = '';
  items.forEach((item, i) => {
    const cell = document.createElement('div');
    cell.className = 'list-cell';
    cell.innerHTML = `<div class="list-idx">[${i}]</div>${item}`;
    viz.appendChild(cell);
    if (animate) {
      delay(() => cell.classList.add('show'), i * 150);
    } else {
      setTimeout(() => cell.classList.add('show'), i * 80 + 50);
    }
  });
}
 
let listData = ['apple', 'banana', 'cherry'];
 
function listAppend() {
  const val = document.getElementById('list-input').value.trim();
  if (!val) return;
  listData.push(val);
  document.getElementById('list-input').value = '';
  renderList(listData, true);
  updateListOutput();
}
 
function listPop() {
  if (listData.length === 0) return;
  listData.pop();
  renderList(listData, false);
  updateListOutput();
}
 
function listAccess() {
  const idx = parseInt(document.getElementById('list-idx-input').value);
  const out = document.getElementById('list-output');
  if (isNaN(idx)) { out.textContent = 'Enter a valid index'; return; }
 
  const cells = document.querySelectorAll('.list-cell');
  cells.forEach(c => c.classList.remove('active'));
 
  const actual = idx < 0 ? listData.length + idx : idx;
  if (actual >= 0 && actual < listData.length) {
    cells[actual].classList.add('active');
    out.textContent = `list[${idx}]  ->  "${listData[actual]}"`;
  } else {
    out.textContent = `IndexError: list index ${idx} out of range`;
  }
}
 
function updateListOutput() {
  const out = document.getElementById('list-output');
  if (out) out.textContent = `my_list = ${JSON.stringify(listData)}`;
}
 
// DICTS 
let dictData = { name: 'Alice', age: 25, city: 'Melbourne' };
 
function initDicts() {
  renderDict(false);
}
 
function renderDict(animate) {
  const viz = document.getElementById('dict-viz');
  if (!viz) return;
  viz.innerHTML = '';
  Object.entries(dictData).forEach(([k, v], i) => {
    const row = document.createElement('div');
    row.className = 'dict-row';
    row.id = `dr-${k}`;
    row.innerHTML = `<span class="dict-key">"${k}"</span><span class="dict-sep">:</span><span class="dict-val">${typeof v === 'string' ? `"${v}"` : v}</span>`;
    viz.appendChild(row);
    const ms = animate ? i * 200 : i * 80 + 50;
    delay(() => row.classList.add('show'), ms);
  });
}
 
function dictAdd() {
  const k = document.getElementById('dict-key').value.trim();
  const v = document.getElementById('dict-val').value.trim();
  if (!k || !v) return;
  dictData[k] = isNaN(v) ? v : Number(v);
  document.getElementById('dict-key').value = '';
  document.getElementById('dict-val').value = '';
  renderDict(true);
}
 
function dictLookup() {
  const k = document.getElementById('dict-lookup').value.trim();
  const out = document.getElementById('dict-output');
  document.querySelectorAll('.dict-row').forEach(r => r.classList.remove('active'));
 
  if (dictData.hasOwnProperty(k)) {
    const row = document.getElementById(`dr-${k}`);
    if (row) row.classList.add('active');
    const v = dictData[k];
    out.textContent = `person["${k}"]  ->  ${typeof v === 'string' ? `"${v}"` : v}`;
  } else {
    out.textContent = `KeyError: "${k}" not found`;
  }
}
 
// FUNCTIONS
function initFunctions() {
  document.getElementById('fn-a').value = 3;
  document.getElementById('fn-b').value = 4;
  calcFn();
}
 
function calcFn() {
  const a = parseFloat(document.getElementById('fn-a').value) || 0;
  const b = parseFloat(document.getElementById('fn-b').value) || 0;
  const choice = document.getElementById('fn-choice').value;
 
  let result, formula;
  switch(choice) {
    case 'add':      result = a + b;            formula = `${a} + ${b}`; break;
    case 'multiply': result = a * b;            formula = `${a} × ${b}`; break;
    case 'power':    result = Math.pow(a, b);   formula = `${a} ^ ${b}`; break;
    case 'hyp':      result = Math.sqrt(a*a+b*b).toFixed(3); formula = `√(${a}² + ${b}²)`; break;
  }
 
  document.getElementById('fn-input-display').textContent = `a=${a}, b=${b}`;
  document.getElementById('fn-output-display').textContent = `${formula} = ${result}`;
  document.getElementById('fn-name-display').textContent = `def ${choice}(a, b)`;
}
 
// BOOT
document.addEventListener('DOMContentLoaded', () => {
  navigate('variables');
});