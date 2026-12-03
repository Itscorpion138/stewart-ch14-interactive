(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, attrs = {}, html) => { const e = document.createElement(tag); for (const k in attrs) { if (k === "class") e.className = attrs[k]; else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- storage (falls back to memory) ---------- */
const mem = {};
const store = {
  ok: (() => { try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return true; } catch { return false; } })(),
  get(k, d) { try { const v = this.ok ? localStorage.getItem(k) : mem[k]; return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { const s = JSON.stringify(v); if (this.ok) { try { localStorage.setItem(k, s); return; } catch {} } mem[k] = s; },
  del(k) { if (this.ok) try { localStorage.removeItem(k); } catch {} delete mem[k]; }
};

/* ---------- syntax highlight ---------- */
const CPP_KW = new Set("if else for while do return break continue switch case default struct class public private protected const constexpr static using namespace template typename new delete this true false nullptr auto void operator sizeof try catch throw inline".split(" "));
const CPP_TY = new Set("int long short char bool double float string vector map unordered_map set unordered_set pair tuple queue stack deque priority_queue size_t ll unsigned signed greater less unique_ptr array std cout cin cerr endl".split(" "));
const PY_KW = new Set("def return if elif else for while in not and or is import from as class lambda None True False pass break continue with try except raise yield global".split(" "));
const PY_TY = new Set("int str list dict set tuple float bool len range print input map sorted sum min max enumerate zip deque heapq".split(" "));
function hl(code, lang) {
  const kw = lang === "py" ? PY_KW : CPP_KW, ty = lang === "py" ? PY_TY : CPP_TY;
  const re = lang === "py"
    ? /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d[\d.eE]*\b)|([A-Za-z_]\w*)|([\s\S])/g
    : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^\s*#\w+[^\n]*)|(\b\d[\d.eE]*(?:LL|ll|u|U)?\b)|([A-Za-z_]\w*)|([\s\S])/gm;
  let out = "", m;
  while ((m = re.exec(code))) {
    if (lang === "py") {
      if (m[1]) out += `<span class="c">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="s">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="n">${esc(m[3])}</span>`;
      else if (m[4]) out += kw.has(m[4]) ? `<span class="k">${m[4]}</span>` : ty.has(m[4]) ? `<span class="y">${m[4]}</span>` : (code[re.lastIndex] === "(" ? `<span class="f">${m[4]}</span>` : m[4]);
      else out += esc(m[5]);
    } else {
      if (m[1]) out += `<span class="c">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="s">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="p">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="n">${esc(m[4])}</span>`;
      else if (m[5]) out += kw.has(m[5]) ? `<span class="k">${m[5]}</span>` : ty.has(m[5]) ? `<span class="y">${m[5]}</span>` : (code[re.lastIndex] === "(" ? `<span class="f">${m[5]}</span>` : m[5]);
      else out += esc(m[6]);
    }
  }
  return out;
}
function codeBlock(code, lang = "cpp") {
  const pre = el("pre", { class: "code" }, hl(code, lang));
  const b = el("button", { class: "cp", onclick: () => { copy(code); b.textContent = "copied"; setTimeout(() => b.textContent = "copy", 1200); } }, "copy");
  pre.appendChild(b);
  return pre;
}
function copy(t) { (navigator.clipboard?.writeText(t) || Promise.reject()).catch(() => { const a = el("textarea"); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch {} a.remove(); }); }

/* ---------- state ---------- */
const st = store.get("cpp.progress", { done: [], quiz: {} });
const save = () => store.set("cpp.progress", st);
function updProg() {
  const n = LESSONS.length, d = st.done.length, pts = Object.values(st.quiz).filter(v => v === 1).length;
  $("#progBar").style.width = (100 * d / n) + "%";
  $("#progTxt").textContent = `${d} / ${n} lessons • ${pts} quiz points`;
  document.querySelectorAll(".stations a").forEach(a => a.parentElement.classList.toggle("done", st.done.includes(+a.dataset.n)));
}

/* ---------- confetti ---------- */
const cv = $("#confetti"), cx = cv.getContext("2d"); let parts = [], raf = 0;
function confetti(x, y) {
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#f472b6"];
  for (let i = 0; i < 70; i++) parts.push({ x, y, vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 2, r: 3 + Math.random() * 4, c: cols[i % 5], life: 60 + Math.random() * 30 });
  if (!raf) tick();
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.life-- > 0);
  for (const p of parts) { p.vy += .3; p.x += p.vx; p.y += p.vy; cx.fillStyle = p.c; cx.fillRect(p.x, p.y, p.r, p.r * 1.6); }
  raf = parts.length ? requestAnimationFrame(tick) : (cx.clearRect(0, 0, cv.width, cv.height), 0);
}
function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("show"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("show"), 2200); }

/* ---------- blocks ---------- */
const allQuizzes = [];
function quizBox(b, lesson, opts = {}) {
  const box = el("div", { class: "box quiz" });
  box.appendChild(el("div", { class: "h" }, opts.label || "🎯 Predict"));
  box.appendChild(el("div", {}, b.q));
  if (b.code) box.appendChild(codeBlock(b.code));
  const list = el("div", { class: "opts" }), ex = el("div", { class: "expl" });
  let answered = false;
  b.opts.forEach((o, i) => {
    const btn = el("button", { class: "opt" }, esc(o));
    btn.onclick = ev => {
      if (answered) return; answered = true;
      const right = i === b.a;
      btn.classList.add(right ? "right" : "wrong");
      list.children[b.a].classList.add("right");
      ex.innerHTML = (right ? "✅ <b>Correct.</b> " : "❌ <b>Not quite.</b> ") + b.ex;
      const ask = el("button", { class: "ask", style: "margin-top:8px;display:inline-block" }, "✨ Ask AI why");
      ask.onclick = () => openChat(`Quiz from Lesson ${lesson.n} (${lesson.title}): "${stripHtml(b.q)}"${b.code ? "\nCode:\n```cpp\n" + b.code + "\n```" : ""}\nThe answer is "${b.opts[b.a]}". Explain step by step why, compare with Python, and give me one similar question to try.`);
      ex.appendChild(el("br")); ex.appendChild(ask);
      ex.classList.add("show");
      if (opts.onAnswer) opts.onAnswer(right);
      else { if (st.quiz[b.id] == null) st.quiz[b.id] = right ? 1 : 0; save(); updProg(); }
      if (right) confetti(ev.clientX, ev.clientY);
    };
    list.appendChild(btn);
  });
  box.append(list, ex);
  return box;
}
function stripHtml(h) { const d = el("div", {}, h); return d.textContent; }

function bugBox(b) {
  const box = el("div", { class: "box bug" });
  box.appendChild(el("div", { class: "h" }, "🐞 Find the bug"));
  box.appendChild(el("div", {}, b.q));
  const pre = el("pre", { class: "code bugcode" }), ex = el("div", { class: "expl" });
  let done = false;
  b.lines.forEach((ln, i) => {
    const s = el("span", { class: "ln" }, hl(ln, "cpp") || " ");
    s.onclick = ev => {
      if (done) return;
      if (i === b.bad) { done = true; s.classList.add("hitok"); ex.innerHTML = `✅ Found it. Fix:<br>`; ex.appendChild(codeBlock(b.fix)); ex.appendChild(el("div", {}, b.ex)); ex.classList.add("show"); confetti(ev.clientX, ev.clientY); }
      else { s.classList.add("hitbad"); setTimeout(() => s.classList.remove("hitbad"), 600); toast("That line is fine, keep looking"); }
    };
    pre.appendChild(s);
  });
  box.append(pre, ex);
  return box;
}

function cmpBox(b) {
  const box = el("div", { class: "cmp" });
  const bar = el("div", { class: "bar" });
  bar.appendChild(el("span", { class: "t" }, esc(b.title)));
  if (b.same != null) bar.appendChild(el("span", { class: "badge " + (b.same ? "same" : "diff"), title: b.same ? "Same idea and behavior" : "Behaves differently, read the note" }, b.same ? "≈ same idea" : "≠ differs"));
  const seg = el("span", { class: "seg" });
  const cols = el("div", { class: "cols" });
  [["both", "Both"], ["py", "Py"], ["cpp", "C++"]].forEach(([m, t], i) => {
    const bt = el("button", { class: i === 0 ? "on" : "" }, t);
    bt.onclick = () => { seg.querySelectorAll("button").forEach(x => x.classList.remove("on")); bt.classList.add("on"); cols.className = "cols" + (m === "both" ? "" : " mode-" + m); };
    seg.appendChild(bt);
  });
  bar.appendChild(seg);
  const py = el("div", { class: "py" }); py.appendChild(el("div", { class: "lbl" }, "🐍 Python")); py.appendChild(codeBlock(b.py, "py"));
  const cp = el("div", { class: "cpp" }); cp.appendChild(el("div", { class: "lbl" }, "⚡ C++")); cp.appendChild(codeBlock(b.cpp, "cpp"));
  cols.append(py, cp);
  box.append(bar, cols);
  if (b.note) box.appendChild(el("div", { class: "note" }, "💡 " + esc(b.note)));
  return box;
}

/* ---------- labs ---------- */
function labInteger() {
  const box = el("div", { class: "box lab" });
  box.innerHTML = `<div class="h">🧪 Integer Lab</div>
  <div class="row"><input id="ilN" type="text" value="2147483647" style="width:190px" inputmode="numeric">
  <select id="ilOp"><option value="inc">+ 1</option><option value="dbl">× 2</option><option value="sq">squared</option></select>
  <button class="btn" id="ilGo">Run</button></div>
  <table class="t"><tr><th>Type</th><th>Result</th></tr>
  <tr><td><code>int</code> (32-bit)</td><td class="res" id="ilI"></td></tr>
  <tr><td><code>long long</code> (64-bit)</td><td class="res" id="ilL"></td></tr>
  <tr><td>🐍 Python int</td><td class="res" id="ilP"></td></tr></table>
  <div class="h" style="margin-top:16px">Division explorer</div>
  <div class="row">a <input id="dvA" type="number" value="-7" style="width:90px"> b <input id="dvB" type="number" value="2" style="width:90px"></div>
  <table class="t"><tr><th></th><th>quotient</th><th>remainder</th></tr>
  <tr><td>C++ <code>a / b</code>, <code>a % b</code></td><td class="res" id="dvC1"></td><td class="res" id="dvC2"></td></tr>
  <tr><td>Python <code>a // b</code>, <code>a % b</code></td><td class="res" id="dvP1"></td><td class="res" id="dvP2"></td></tr></table>`;
  const run = () => {
    let x; try { x = BigInt($("#ilN", box).value.trim() || "0"); } catch { $("#ilP", box).textContent = "not an integer"; return; }
    const op = $("#ilOp", box).value;
    const r = op === "inc" ? x + 1n : op === "dbl" ? x * 2n : x * x;
    const w32 = BigInt.asIntN(32, r), w64 = BigInt.asIntN(64, r);
    const fits = (v, bits) => v === BigInt.asIntN(bits, v);
    $("#ilI", box).innerHTML = fits(r, 32) ? `${w32} <span class="pill g">ok</span>` : `${w32} <span class="pill rd">overflow: UB, wrapped value shown</span>`;
    $("#ilL", box).innerHTML = fits(r, 64) ? `${w64} <span class="pill g">ok</span>` : `${w64} <span class="pill rd">overflow: UB</span>`;
    $("#ilP", box).innerHTML = `${r} <span class="pill g">never overflows</span>`;
  };
  const div = () => {
    const a = Math.trunc(+$("#dvA", box).value), b = Math.trunc(+$("#dvB", box).value);
    if (!b) { ["dvC1", "dvC2", "dvP1", "dvP2"].forEach(i => $("#" + i, box).textContent = "÷0 (UB / ZeroDivisionError)"); return; }
    $("#dvC1", box).textContent = Math.trunc(a / b); $("#dvC2", box).textContent = a % b || 0;
    $("#dvP1", box).textContent = Math.floor(a / b); $("#dvP2", box).textContent = ((a % b) + b) % b || 0;
  };
  setTimeout(() => { $("#ilGo", box).onclick = run; $("#ilOp", box).onchange = run; $("#dvA", box).oninput = div; $("#dvB", box).oninput = div; run(); div(); });
  return box;
}

const PICK = [
  { need: "A list I add to and index by position", ans: "vector<T>", py: "list", cx: "index O(1), push_back amortized O(1), insert in middle O(n)" },
  { need: "Look up a value by a key (fast, order doesn't matter)", ans: "unordered_map<K,V>", py: "dict", cx: "average O(1) find/insert" },
  { need: "Look up by key AND iterate keys in sorted order", ans: "map<K,V>", py: "dict + sorted(), or sortedcontainers", cx: "O(log n) find/insert; lower_bound by key" },
  { need: "Keep unique items, just ask 'is x in it?'", ans: "unordered_set<T>", py: "set", cx: "average O(1)" },
  { need: "Unique items kept sorted (min, max, next bigger)", ans: "set<T>", py: "no built-in (sortedcontainers.SortedList)", cx: "O(log n); *s.begin() = min; s.lower_bound(x)" },
  { need: "Always grab the smallest / largest next", ans: "priority_queue<T> (max) or with greater<T> (min)", py: "heapq (min-heap)", cx: "push/pop O(log n), top O(1)" },
  { need: "First in, first out (BFS)", ans: "queue<T>", py: "collections.deque + popleft()", cx: "O(1) push/pop" },
  { need: "Last in, first out (undo, DFS, brackets)", ans: "stack<T> (or vector)", py: "list append/pop", cx: "O(1) push/pop" },
  { need: "Add/remove at BOTH ends", ans: "deque<T>", py: "collections.deque", cx: "O(1) at both ends, O(1) index" },
  { need: "Count occurrences", ans: "unordered_map<T,int> or map<T,int>", py: "collections.Counter", cx: "cnt[x]++ (missing key starts at 0)" }
];
function labPicker() {
  const box = el("div", { class: "box lab" });
  box.innerHTML = `<div class="h">🧭 Container Picker</div><div>What do you need?</div>`;
  const sel = el("select", { style: "width:100%;margin:8px 0" });
  PICK.forEach((p, i) => sel.appendChild(el("option", { value: i }, esc(p.need))));
  const out = el("div");
  const show = () => { const p = PICK[sel.value]; out.innerHTML = `<table class="t"><tr><td>C++</td><td><code>${esc(p.ans)}</code></td></tr><tr><td>Cost</td><td>${esc(p.cx)}</td></tr><tr><td>🐍 Python</td><td><code>${esc(p.py)}</code></td></tr></table>`; };
  sel.onchange = show; show();
  box.append(sel, out);
  return box;
}

function labComplexity() {
  const box = el("div", { class: "box lab" });
  box.innerHTML = `<div class="h">⏱️ Complexity Estimator</div>
  <div class="row">n = <b id="cxN" class="res"></b></div>
  <input id="cxS" type="range" min="1" max="7" step="0.05" value="5" style="width:100%">
  <table class="t" id="cxT"></table>
  <div style="font-size:13px;color:var(--mut);margin-top:6px">Assumes about 10⁸ simple operations per second, a rough rule of thumb, not a measurement. Real speed depends on constants, memory access, and the judge machine.</div>`;
  const fns = [["O(1)", n => 1], ["O(log n)", n => Math.log2(n)], ["O(n)", n => n], ["O(n log n)", n => n * Math.log2(n)], ["O(n²)", n => n * n], ["O(n³)", n => n * n * n], ["O(2ⁿ)", n => Math.pow(2, n)]];
  const fmt = x => !isFinite(x) || x > 1e300 ? "∞" : x < 1e4 ? x.toFixed(x < 10 ? 1 : 0) : x.toExponential(1).replace("e+", "×10^");
  const ft = s => s < 1e-3 ? "< 1 ms" : s < 1 ? (s * 1000).toFixed(0) + " ms" : s < 3600 ? s.toFixed(1) + " s" : s < 3.15e7 ? (s / 3600).toFixed(1) + " h" : s > 1e300 ? "forever" : fmt(s / 3.15e7) + " years";
  const upd = () => {
    const n = Math.round(Math.pow(10, +$("#cxS", box).value));
    $("#cxN", box).textContent = n.toLocaleString();
    let h = "<tr><th>Big-O</th><th>≈ ops</th><th>≈ time</th><th></th></tr>";
    for (const [name, f] of fns) {
      const ops = f(n), s = ops / 1e8;
      const tag = s <= 0.3 ? '<span class="pill g">fast</span>' : s <= 1 ? '<span class="pill yl">tight</span>' : '<span class="pill rd">too slow</span>';
      h += `<tr><td><code>${name}</code></td><td class="res">${fmt(ops)}</td><td class="res">${ft(s)}</td><td>${tag}</td></tr>`;
    }
    $("#cxT", box).innerHTML = h;
  };
  setTimeout(() => { $("#cxS", box).oninput = upd; upd(); });
  return box;
}

/* ---------- checklist & exam ---------- */
const CHECK = ["I can compile and run a C++ file (or use an online compiler)", "I read input with cin and print with cout + '\\n'", "I know when int overflows and switch to long long", "I know C++ / and % differ from Python for negatives", "I use vector: push_back, size, back, 2D vectors", "I pass big containers by const& and use & to modify", "I can use map / unordered_map / set to count and look up", "I know priority_queue is a MAX-heap and how to make a min-heap", "I can sort with a custom comparator (strict <)", "I can use lower_bound / upper_bound like bisect", "I can write BFS with a queue and DFS with recursion", "I estimate complexity from n before coding"];
function checklistBox() {
  const box = el("div", { class: "box tip check" });
  box.appendChild(el("div", { class: "h" }, "✅ Readiness checklist"));
  const ck = store.get("cpp.check", []);
  const meter = el("div", { style: "font:600 14px var(--mono);margin-bottom:6px" });
  const upd = () => { meter.innerHTML = `${ck.length} / ${CHECK.length} ${ck.length === CHECK.length ? "🚀 You're ready for algorithms!" : ""}`; };
  CHECK.forEach((c, i) => {
    const lab = el("label"); const inp = el("input", { type: "checkbox" }); inp.checked = ck.includes(i);
    inp.onchange = ev => { const k = ck.indexOf(i); if (inp.checked && k < 0) ck.push(i); if (!inp.checked && k >= 0) ck.splice(k, 1); store.set("cpp.check", ck); upd(); if (ck.length === CHECK.length) confetti(innerWidth / 2, innerHeight / 2); };
    lab.append(inp, el("span", {}, esc(c))); box.appendChild(lab);
  });
  box.insertBefore(meter, box.children[1]); upd();
  return box;
}
function examBox() {
  const box = el("div", { class: "box quiz" });
  box.appendChild(el("div", { class: "h" }, "🏁 Final exam: 10 random questions"));
  const area = el("div"), score = el("div", { style: "font:700 15px var(--mono);margin:8px 0" });
  const start = el("button", { class: "btn" }, "Start exam");
  start.onclick = () => {
    area.innerHTML = ""; let right = 0, ans = 0;
    const pool = allQuizzes.slice().sort(() => Math.random() - .5).slice(0, 10);
    score.textContent = "Score: 0 / 10";
    pool.forEach((q, i) => area.appendChild(quizBox(q.b, q.lesson, { label: `Q${i + 1} · Lesson ${q.lesson.n}`, onAnswer: ok => { ans++; if (ok) right++; score.textContent = `Score: ${right} / 10` + (ans === 10 ? (right >= 8 ? " 🏆 Excellent!" : right >= 6 ? " 👍 Good, review the misses" : " 📚 Revisit the lessons and retry") : ""); } })));
    start.textContent = "Restart exam";
  };
  box.append(start, score, area);
  return box;
}

/* ---------- render lessons ---------- */
function render() {
  const main = $("#lessons"), nav = $("#stations");
  for (const L of LESSONS) {
    const li = el("li"); const a = el("a", { href: "#L" + L.n, "data-n": L.n }, `<span class="dot">${st.done.includes(L.n) ? "✓" : ""}</span><span>${L.n}. ${esc(L.title)}</span>`);
    a.onclick = () => closeNav(); li.appendChild(a); nav.appendChild(li);
    const sec = el("section", { class: "lesson", id: "L" + L.n });
    const hd = el("div", { class: "lh" });
    hd.innerHTML = `<span class="num">L${String(L.n).padStart(2, "0")}</span><h2>${esc(L.title)}<br><small style="color:var(--mut);font-size:13px;font-weight:400">${esc(L.sub)}</small></h2>`;
    const ask = el("button", { class: "ask" }, "✨ Ask AI");
    ask.onclick = () => openChat(`Explain Lesson ${L.n} of my C++ tutorial, "${L.title}" (${L.sub}), more deeply. Include one extra example compared side by side with Python, and the most common mistake beginners make. Then give me 3 practice questions, with answers hidden under a heading "Answers" at the end.`);
    hd.appendChild(ask); sec.appendChild(hd);
    for (const b of L.blocks) {
      if (b.t === "txt") sec.appendChild(el("div", { class: "txt" }, b.h));
      else if (b.t === "cmp") sec.appendChild(cmpBox(b));
      else if (b.t === "code") { if (b.title) sec.appendChild(el("h3", {}, esc(b.title))); sec.appendChild(codeBlock(b.cpp)); }
      else if (b.t === "quiz") { allQuizzes.push({ b, lesson: L }); sec.appendChild(quizBox(b, L)); }
      else if (b.t === "bug") sec.appendChild(bugBox(b));
      else if (b.t === "tip") { const t = el("div", { class: "box tip" }); t.innerHTML = `<div class="h">⚠️ Tip</div>${b.h}`; sec.appendChild(t); }
      else if (b.t === "lab") sec.appendChild(b.name === "integer" ? labInteger() : b.name === "picker" ? labPicker() : labComplexity());
      else if (b.t === "checklist") sec.appendChild(checklistBox());
      else if (b.t === "exam") sec._exam = true;
    }
    if (L.cards.length) {
      sec.appendChild(el("h3", {}, "🃏 Flashcards: tap to flip"));
      const row = el("div", { class: "cards" });
      for (const [f, bk] of L.cards) { const c = el("div", { class: "fc" }, `<div class="in"><div class="fa"><small>Python</small>${esc(f)}</div><div class="fb"><small>C++</small>${esc(bk)}</div></div>`); c.onclick = () => c.classList.toggle("flip"); row.appendChild(c); }
      sec.appendChild(row);
    }
    const md = el("button", { class: "markdone" });
    const sync = () => { const d = st.done.includes(L.n); md.classList.toggle("is", d); md.textContent = d ? "✓ Completed" : "Mark lesson complete"; const dot = a.querySelector(".dot"); dot.textContent = d ? "✓" : ""; };
    md.onclick = ev => { const i = st.done.indexOf(L.n); if (i < 0) { st.done.push(L.n); confetti(ev.clientX, ev.clientY); } else st.done.splice(i, 1); save(); sync(); updProg(); };
    sync(); sec.appendChild(md);
    main.appendChild(sec);
  }
  // exam needs all quizzes collected
  document.querySelectorAll("section.lesson").forEach(s => { if (s._exam) s.insertBefore(examBox(), s.querySelector(".txt")); });
  // cheat sheet
  const tb = $("#cheatT");
  const draw = q => { tb.innerHTML = "<tr><th>🐍 Python</th><th>⚡ C++</th></tr>" + CHEAT.filter(r => (r[0] + r[1]).toLowerCase().includes(q.toLowerCase())).map(r => `<tr><td><code>${esc(r[0])}</code></td><td><code>${esc(r[1])}</code></td></tr>`).join(""); };
  $("#cheatQ").oninput = e => draw(e.target.value); draw("");
  // current station on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll(".stations a").forEach(a => a.classList.toggle("cur", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("section.lesson").forEach(s => io.observe(s));
  updProg();
}

/* ---------- nav & theme ---------- */
const nav = $("#nav"), scrim = $("#scrim");
function closeNav() { nav.classList.remove("open"); scrim.classList.remove("open"); }
$("#menuBtn").onclick = () => { nav.classList.add("open"); scrim.classList.add("open"); };
scrim.onclick = () => { closeNav(); };
const applyTheme = t => { document.body.classList.toggle("light", t === "light"); $("#themeBtn").textContent = t === "light" ? "🌙" : "☀️"; };
let theme = store.get("cpp.theme", "dark"); applyTheme(theme);
$("#themeBtn").onclick = () => { theme = theme === "light" ? "dark" : "light"; store.set("cpp.theme", theme); applyTheme(theme); };
const modal = id => { const m = $(id); m.classList.add("open"); m.onclick = e => { if (e.target === m) m.classList.remove("open"); }; };
$("#cheatBtn").onclick = () => modal("#cheat");
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => b.closest(".modal").classList.remove("open"));

/* ---------- AI (OpenRouter, direct from the browser) ---------- */
const DEFAULT_MODEL = "baidu/ernie-5.5-flash-preview:free";
const cfg = () => store.get("cpp.ai", { k1: "", k2: "", model: DEFAULT_MODEL });
let activeKey = 0; // 0 = key1, 1 = key2 (session)
const SYS = "You are a friendly, concise C++ tutor for a student who knows Python and is preparing to learn algorithms and data structures. Use modern C++17. Compare with Python where it helps. Put code in fenced markdown code blocks (```cpp / ```python). Be accurate; if something is undefined behavior, say so.";
let convo = [];
const msgs = $("#msgs");

function openSettings() {
  const c = cfg();
  $("#k1").value = c.k1 || ""; $("#k2").value = c.k2 || ""; $("#mdl").value = c.model || DEFAULT_MODEL;
  $("#storeNote").textContent = store.ok ? "Saved only in this browser on this device (localStorage). They're sent only to openrouter.ai." : "This browser blocks storage, so the keys are kept for this session only.";
  modal("#settings");
}
$("#keyBtn").onclick = openSettings;
$("#saveKeys").onclick = () => { store.set("cpp.ai", { k1: $("#k1").value.trim(), k2: $("#k2").value.trim(), model: $("#mdl").value.trim() || DEFAULT_MODEL }); activeKey = 0; $("#settings").classList.remove("open"); toast("Keys saved"); renderEmpty(); };
$("#forgetKeys").onclick = () => { store.del("cpp.ai"); $("#k1").value = $("#k2").value = ""; activeKey = 0; toast("Keys forgotten"); renderEmpty(); };
$("#testKeys").onclick = async () => {
  $("#saveKeys").click();
  const out = $("#testOut"); out.textContent = "Testing…";
  const c = cfg(), res = [];
  for (const [i, k] of [[1, c.k1], [2, c.k2]]) {
    if (!k) { res.push(`Key ${i}: empty`); continue; }
    try { const r = await callOnce(k, c.model, [{ role: "user", content: "Reply with: OK" }], 20); res.push(`Key ${i}: ${r.ok ? "✅ works" : "❌ " + r.err}`); }
    catch (e) { res.push(`Key ${i}: ❌ ${e.message}`); }
  }
  out.textContent = res.join("  ·  ");
  modal("#settings");
};

function md(t) {
  // minimal markdown: fenced code, inline code, bold, headings, lists, paragraphs
  const parts = String(t).split(/```(\w*)\n?([\s\S]*?)```/g);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < parts.length; i += 3) {
    const txt = parts[i];
    if (txt && txt.trim()) {
      let h = esc(txt).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/^#{1,4}\s*(.+)$/gm, "<b>$1</b>");
      const lines = h.split("\n"); let out = "", inL = null;
      for (const l of lines) {
        const ul = l.match(/^\s*[-*•]\s+(.*)/), ol = l.match(/^\s*\d+[.)]\s+(.*)/);
        if (ul || ol) { const tg = ul ? "ul" : "ol"; if (inL !== tg) { if (inL) out += `</${inL}>`; out += `<${tg}>`; inL = tg; } out += `<li>${(ul || ol)[1]}</li>`; }
        else { if (inL) { out += `</${inL}>`; inL = null; } if (l.trim()) out += `<p>${l}</p>`; }
      }
      if (inL) out += `</${inL}>`;
      frag.appendChild(el("div", {}, out));
    }
    if (i + 2 < parts.length) { const lang = /^py/.test(parts[i + 1]) ? "py" : "cpp"; frag.appendChild(codeBlock(parts[i + 2].replace(/\n$/, ""), lang)); }
  }
  return frag;
}
function addMsg(role, content, cls = "") {
  const m = el("div", { class: "m " + (role === "user" ? "u" : "a") + " " + cls });
  if (role === "user" || cls) m.textContent = content; else m.appendChild(md(content));
  msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight; return m;
}
function renderEmpty() {
  const c = cfg();
  if (!c.k1 && !c.k2) {
    if (!convo.length) { msgs.innerHTML = ""; const m = el("div", { class: "m a" }, "Add your OpenRouter key in AI settings to start asking questions.<br><br>"); const b = el("button", { class: "btn" }, "🔑 Open AI settings"); b.onclick = openSettings; m.appendChild(b); msgs.appendChild(m); }
  } else if (!convo.length) { msgs.innerHTML = ""; addMsg("assistant", "Hi! Ask me anything about C++ or about a lesson. I'll compare with Python when it helps."); }
  $("#keyState").textContent = (c.k1 || c.k2) ? `Key ${activeKey + 1}` : "no key";
}
function openChat(prefill) {
  $("#drawer").classList.add("open"); renderEmpty();
  if (prefill) { $("#q").value = prefill; send(); }
  else setTimeout(() => $("#q").focus(), 250);
}
$("#fab").onclick = () => openChat();
$("#closeChat").onclick = () => $("#drawer").classList.remove("open");
$("#clearChat").onclick = () => { convo = []; renderEmpty(); };
$("#sendBtn").onclick = () => send();
$("#q").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });

async function callOnce(key, model, messages, max_tokens) {
  let r;
  try {
    r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + key, "Content-Type": "application/json", "HTTP-Referer": location.origin, "X-Title": "C++ for Python Programmers" },
      body: JSON.stringify(Object.assign({ model, messages }, max_tokens ? { max_tokens } : {}))
    });
  } catch (e) { return { ok: false, net: true, err: "Network error: check your connection." }; }
  let j = null; try { j = await r.json(); } catch {}
  const errMsg = j?.error?.message || (j?.error ? JSON.stringify(j.error) : "");
  if (!r.ok || j?.error) return { ok: false, status: r.status, err: `${r.status}${errMsg ? ": " + errMsg : ""}`, switchable: [401, 402, 403, 429].includes(r.status) || /limit|quota|credit|rate/i.test(errMsg) };
  const msg = j?.choices?.[0]?.message || {};
  const text = (msg.content && String(msg.content).trim()) || (msg.reasoning && String(msg.reasoning).trim()) || "";
  if (!text) return { ok: false, err: "Empty reply from the model.", switchable: false };
  return { ok: true, text, usedReasoning: !msg.content };
}
let busy = false;
async function send() {
  const q = $("#q").value.trim(); if (!q || busy) return;
  const c = cfg(); const keys = [c.k1, c.k2];
  if (!keys[0] && !keys[1]) { renderEmpty(); openSettings(); return; }
  $("#q").value = ""; busy = true;
  if (!convo.length) msgs.innerHTML = "";
  addMsg("user", q); convo.push({ role: "user", content: q });
  const typing = el("div", { class: "m a typing" }, "<span></span><span></span><span></span>"); msgs.appendChild(typing); msgs.scrollTop = msgs.scrollHeight;
  const messages = [{ role: "system", content: SYS }, ...convo.slice(-12)];
  const order = [activeKey, 1 - activeKey].filter(i => keys[i]);
  let res, errs = [];
  for (const i of order) {
    res = await callOnce(keys[i], c.model || DEFAULT_MODEL, messages);
    if (res.ok) { if (i !== activeKey) { activeKey = i; toast(`Switched to Key ${i + 1}`); addMsg("assistant", `↪ Key ${1 - i + 1} hit a limit, so I switched to Key ${i + 1}.`, "sys"); } break; }
    errs.push(`Key ${i + 1}: ${res.err}`);
    if (!res.switchable) break;
  }
  typing.remove(); busy = false;
  if (res && res.ok) { addMsg("assistant", res.text); convo.push({ role: "assistant", content: res.text }); }
  else { addMsg("assistant", "Couldn't get an answer. " + errs.join(" · "), "e"); convo.pop(); }
  $("#keyState").textContent = `Key ${activeKey + 1}`;
}

render(); renderEmpty();
})();
