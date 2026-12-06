/* LangMaster – Ngân hàng câu hỏi v2
   · loại trùng tuyệt đối, dựng 10 đề KHÔNG câu nào trùng nhau
   · xáo đáp án cân bằng (không thể đoán theo vị trí)
   · câu hỏi sinh từ "hạt giống" (mcq / điền / chọn câu / tìm lỗi / xếp câu / dịch)
   · đánh dấu ⭐ câu hỏi để làm lại */
(function () {
  'use strict';
  const LM = window.LM; const S = LM.S;
  const strip = (s) => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  const qKey = (q) => (q._e ? 'err|' + q._e.parts.join('¦') : q.type + '|' + q.q + '|' + (q.ctx || '') + '|' + (q.words || []).join('') + (q.type === 'mcq' ? '|' + (q.opts || []).slice().sort().join('¦') : ''));
  const qHash = (q) => LM.hash(qKey(q));
  const kindOf = (q) => q.kind || (q.type === 'mcq' ? 'mcq' : q.type === 'fill' ? 'fill' : 'ord');
  const stemOf = (q) => (q._e ? 'err|' + q._e.parts.map(strip).join('¦') : '') + q.type + '|' + strip(q.q) + '|' + strip(q.ctx) + (q.type === 'ord' ? '|' + (q.words || []).map(strip).sort().join(',') : '') + (q.type === 'mcq' && strip(q.q).length < 44 ? '|' + (q.opts || []).map(strip).sort().join(',') : '');
  const normWhy = (q) => String(q.why || '').replace(/<[^>]+>/g, '').replace(/\d+/g, '#').slice(0, 48);
  const B = (LM.bank = { strip, qHash, kindOf, stemOf });

  /* ---------- 1. Xáo đáp án cân bằng + dựng lại câu "tìm lỗi" ---------- */
  const FIXRX = /^(True|False|Not Given|Yes|No|NG|All of|Both|None of|A\)|B\)|C\)|D\)|\[A\]|\[B\]|Cả hai|Tất cả|Cả A|Không có đáp án)/i;
  B.fixedOpts = (it) => it.kind === 'err' || (it.opts || []).some((x) => FIXRX.test(String(x).replace(/<[^>]+>/g, '').trim()));
  const mkBag = () => { const bags = {}; let last = -1; return (L) => { let b = bags[L]; if (!b || !b.length) { b = LM.shuffle(Array.from({ length: L }, (_, i) => i)); if (b[0] === last && L > 1) [b[0], b[1]] = [b[1], b[0]]; bags[L] = b; } last = b.shift(); return last; }; };
  const ABCD = 'ABCD';
  B.errBuild = (parts, w, t, jp) => {
    let pcs = parts.map((p, i) => ({ t: p, w: i === w }));
    const wi = () => pcs.findIndex((p) => p.w);
    const split = (side) => {
      let best = -1, len = 1; const k = wi();
      pcs.forEach((p, i) => { if (p.w || (side < 0 ? i > k : i < k)) return; const n = jp ? 1 : p.t.split(' ').length; if (n > len) { len = n; best = i; } });
      if (best < 0) return false; const ws = pcs[best].t.split(' '); const h = Math.ceil(ws.length / 2);
      pcs.splice(best, 1, { t: ws.slice(0, h).join(' ') }, { t: ws.slice(h).join(' ') }); return true;
    };
    while (wi() < t && split(-1));
    while (pcs.length - 1 - wi() < 3 - t && split(1));
    let k = wi(); t = Math.min(t, k); t = Math.max(t, 3 - (pcs.length - 1 - k)); t = Math.max(0, Math.min(3, t));
    const start = Math.max(0, k - t); const win = pcs.slice(start, start + 4); const a = k - start;
    let n = 0; const html = pcs.map((p, i) => (i >= start && i < start + 4 ? '<b>[' + ABCD[n++] + ']</b> ' + p.t : p.t)).join(jp ? '' : ' ');
    return { q: 'Tìm phần <b>SAI</b> trong câu: ' + html, opts: win.map((p, i) => '[' + ABCD[i] + '] ' + p.t), a };
  };
  B.arrange = (items, noShuffle) => {
    const nxt = mkBag(); const jp = !!(LM.cfg && LM.cfg.jp);
    items.forEach((it) => {
      if (it.type === 'ord') { it._bank = LM.shuffle(it.words.map((_, i) => i)); return; }
      if (it.type !== 'mcq') return;
      const L = it.opts.length; const idx = it.opts.map((_, i) => i);
      if (it._e && !noShuffle && it._e.parts.length >= 3) { const r = B.errBuild(it._e.parts, it._e.w, nxt(4), jp); it.q = r.q; it.opts = r.opts; it.a = r.a; it._ord = it.opts.map((_, i) => i); return; }
      if (noShuffle || B.fixedOpts(it) || L < 2) { it._ord = idx; return; }
      const t = nxt(L); const rest = LM.shuffle(idx.filter((i) => i !== it.a)); rest.splice(t, 0, it.a); it._ord = rest;
    });
  };
  // gợi ý đáp án đúng "dài hơn hẳn" → dễ đoán
  const lenCue = (q) => { if (q.type !== 'mcq' || q.kind === 'err' || q.kind === 'sent' || q.kind === 'tr' || !q.opts || q.opts.length < 3) return 0; const L = q.opts.map((o) => strip(o).length); const c = L[q.a]; const o = L.filter((_, i) => i !== q.a); return c >= 14 && c > Math.max(...o) * 1.45 ? 1 : 0; };

  /* ---------- 2. Loại trùng + dựng 10 đề không trùng ---------- */
  B.prep = (pool) => { const ids = new Set(), stems = new Set(), out = []; pool.forEach((q) => { const h = qHash(q), st = stemOf(q); if (ids.has(h) || stems.has(st)) return; ids.add(h); stems.add(st); out.push(q); }); return out; };
  const ver = (key) => LM.examVersion(key);
  B.plan = (pool, key, n = 10, size = 20) => {
    const s = S(); s.examPlan = s.examPlan || {}; s.qSeen = s.qSeen || {};
    const P = B.prep(pool); const pk = key + '@' + ver(key) + '#' + P.length + '.2';
    const cached = s.examPlan[pk];
    if (cached && cached.ex) { const have = new Set(P.map(qHash)); if (cached.ex.every((e) => e.every((h) => have.has(h)))) return cached; } // nội dung câu hỏi đổi → dựng lại đề
    const eff = Math.min(size, Math.floor(P.length / n)); const total = eff * n; const res = { ex: [], size: eff, pool: P.length };
    LM.withSeed(pk, () => {
      const items = P.map((q) => ({ q, h: qHash(q), kind: kindOf(q), src: q.src || null, sig: q.gen && !q.src ? q.type + '|' + normWhy(q) : null, seen: s.qSeen[qHash(q)] || 0, cue: lenCue(q), r: Math.random() }));
      const sc = (i) => i.seen * 3 + i.cue * 1.6 + (i.q.gen && !i.src ? 0.5 : 0) + i.r * 2;
      const kinds = [...new Set(items.map((i) => i.kind))]; const cnt = {}; items.forEach((i) => (cnt[i.kind] = (cnt[i.kind] || 0) + 1));
      const sq = kinds.reduce((a, k) => a + Math.sqrt(cnt[k]), 0); const quota = {}; let sum = 0;
      kinds.forEach((k) => { quota[k] = Math.min(cnt[k], Math.max(1, Math.round((total * Math.sqrt(cnt[k])) / sq))); sum += quota[k]; });
      let guard = 0; while (sum < total && guard++ < 4000) { const k = kinds.filter((x) => quota[x] < cnt[x]).sort((a, b) => cnt[b] - quota[b] - (cnt[a] - quota[a]))[0]; if (!k) break; quota[k]++; sum++; }
      guard = 0; while (sum > total && guard++ < 4000) { const k = kinds.slice().sort((a, b) => quota[b] - quota[a])[0]; quota[k]--; sum--; }
      const chosen = []; const srcN = {};
      kinds.forEach((k) => { let got = 0; items.filter((i) => i.kind === k).sort((a, b) => sc(a) - sc(b)).forEach((i) => { if (got >= quota[k]) return; if (i.src && (srcN[i.src] || 0) >= 6) return; if (i.src) srcN[i.src] = (srcN[i.src] || 0) + 1; chosen.push(i); got++; }); });
      const ex = Array.from({ length: n }, () => ({ it: [], srcs: new Set(), kc: {}, sg: {} }));
      const place = (i, relax) => {
        let best = null, bc = 1e9;
        ex.forEach((e, k) => { if (e.it.length >= eff) return; if (!relax && i.src && e.srcs.has(i.src)) return; const c = e.it.length * 1.2 + (e.kc[i.kind] || 0) * 2 + (i.sig ? (e.sg[i.sig] || 0) * 2.6 : 0) + Math.random() * 0.6 + (i.src && e.srcs.has(i.src) ? 50 : 0); if (c < bc) { bc = c; best = e; } });
        if (!best) return false; best.it.push(i); if (i.src) best.srcs.add(i.src); best.kc[i.kind] = (best.kc[i.kind] || 0) + 1; if (i.sig) best.sg[i.sig] = (best.sg[i.sig] || 0) + 1; return true;
      };
      const order = chosen.slice().sort((a, b) => cnt[a.kind] - cnt[b.kind] || Math.random() - 0.5); const placed = new Set();
      order.forEach((i) => { if (place(i, false)) placed.add(i); });
      const rest = items.filter((i) => !placed.has(i)).sort((a, b) => sc(a) - sc(b));
      for (const i of rest) { if (ex.every((e) => e.it.length >= eff)) break; if (place(i, false)) placed.add(i); }
      for (const i of rest) { if (ex.every((e) => e.it.length >= eff)) break; if (!placed.has(i) && place(i, true)) placed.add(i); }
      ex.forEach((e) => {
        let l = LM.shuffle(e.it);
        for (let p = 2; p < l.length; p++) { if (l[p].kind === l[p - 1].kind && l[p].kind === l[p - 2].kind) { const j = l.findIndex((x, y) => y > p && x.kind !== l[p].kind); if (j > 0) [l[p], l[j]] = [l[j], l[p]]; } }
        res.ex.push(l.map((i) => i.h));
      });
    });
    s.examPlan[pk] = res; LM.Store.save(); return res;
  };
  B.exam = (pool, key, n) => {
    const plan = B.plan(pool, key); const map = {}; B.prep(pool).forEach((q) => (map[qHash(q)] = q));
    const items = (plan.ex[n - 1] || []).map((h) => map[h]).filter(Boolean).map((q) => Object.assign({}, q));
    return { items, size: plan.size, pool: plan.pool };
  };
  LM.examItems = (pool, key, n) => B.exam(pool, key, n).items;
  LM.markSeen = (items) => { const s = S(); s.qSeen = s.qSeen || {}; items.forEach((it) => { if (!it || !it.type) return; const h = qHash(it); s.qSeen[h] = (s.qSeen[h] || 0) + 1; }); LM.Store.save(); };
  LM.freshRatio = (pool) => { const sn = S().qSeen || {}; return pool.filter((q) => !sn[qHash(q)]).length / Math.max(1, pool.length); };
  B.freshCount = (pool) => { const sn = S().qSeen || {}; const P = B.prep(pool); return Math.round((P.filter((q) => !sn[qHash(q)]).length / Math.max(1, P.length)) * 100); };
  // lấy mẫu n câu (tổng ôn): cân theo bài, ưu tiên chưa gặp & chưa trùng nguồn
  B.sample = (pool, n, o = {}) => {
    const sn = S().qSeen || {}; const P = B.prep(pool); const wrong = S().mistakes || {};
    const sc = (q) => (sn[qHash(q)] || 0) * 2.5 + lenCue(q) * 1.5 + Math.random() * 2 - (o.weak && wrong[qHash(q)] ? 2 : 0);
    const by = {}; P.forEach((q) => { (by[q.tag || '_'] = by[q.tag || '_'] || []).push(q); });
    Object.keys(by).forEach((k) => by[k].sort((a, b) => sc(a) - sc(b)));
    const keys = LM.shuffle(Object.keys(by)); const out = [], srcs = new Set(), kc = {}; let guard = 0;
    while (out.length < n && guard++ < n * 30 && keys.length) {
      const k = keys[guard % keys.length]; const arr = by[k]; if (!arr.length) { keys.splice(keys.indexOf(k), 1); continue; }
      let j = arr.findIndex((q) => !(q.src && srcs.has(q.src)) && (kc[kindOf(q)] || 0) < Math.ceil(n / 2.2));
      if (j < 0) j = arr.findIndex((q) => !(q.src && srcs.has(q.src))); if (j < 0) { arr.length = 0; continue; }
      const q = arr.splice(j, 1)[0]; out.push(q); if (q.src) srcs.add(q.src); kc[kindOf(q)] = (kc[kindOf(q)] || 0) + 1;
    }
    return LM.shuffle(out);
  };

  /* ---------- 3. "Hạt giống" → nhiều dạng câu hỏi ---------- */
  const SUB = /^(if|when|unless|as soon as|although|because|since|while|before|after|once)\b/i;
  const swapAlt = (s) => { const m = s.match(/^([^,]+), (.+)$/); if (!m || /,/.test(m[2]) || !SUB.test(m[1])) return null; return m[2].charAt(0).toUpperCase() + m[2].slice(1) + ' ' + m[1].charAt(0).toLowerCase() + m[1].slice(1); };
  B.swapAlt = swapAlt;
  // "love and attention" ⇄ "attention and love": đảo 2 từ đơn quanh and/or cũng đúng
  B.andAlts = (s) => { const t = String(s).replace(/[.!?]+$/, '').split(/\s+/); const out = []; for (let i = 1; i < t.length - 1; i++) if (/^(and|or)$/i.test(t[i]) && !/[,.;]$/.test(t[i - 1])) { const u = t.slice(); const a = u[i - 1].replace(/[,.;!?]+$/, ''), pa = u[i + 1].match(/[,.;!?]+$/), b = u[i + 1].replace(/[,.;!?]+$/, ''); u[i - 1] = b; u[i + 1] = a + (pa ? pa[0] : ''); if (i - 1 === 0) { u[0] = u[0].charAt(0).toUpperCase() + u[0].slice(1); u[i + 1] = u[i + 1].charAt(0).toLowerCase() + u[i + 1].slice(1); } out.push(u.join(' ')); } return out; };
  const chunkWords = (txt, r) => { const w = txt.split(/\s+/).filter(Boolean); const out = []; let i = 0; while (i < w.length) { const k = 2 + Math.floor(r() * 2); out.push(w.slice(i, i + k).join(' ')); i += k; } if (out.length > 1 && out[out.length - 1].split(' ').length === 1 && /^[.,;:!?]+$/.test(out[out.length - 1])) { out[out.length - 2] += out.pop(); } return out; };
  B.seedForms = (id, idx, row, jp) => {
    const [sent, ansS, wrS, why0, hint, vi, ordOK] = row; const why = why0 || '';
    const plain = String(sent).replace(/\|/g, ''); const alts = String(ansS).split('/').map((x) => x.trim()).filter(Boolean); const ans = alts[0];
    const wrongs = String(wrS).split('|').map((x) => x.trim()).filter(Boolean); const src = 'sd:' + id + ':' + idx;
    const disp = jp ? plain.replace(/___/g, '（　）') : plain; const full = (x) => plain.replace(/___/g, x);
    const r = LM.rng(src); const out = []; const tag = (q, extra) => Object.assign(q, { src, gen: 1, seed: 1 }, extra);
    const Q = LM.Q;
    out.push(tag(Q.mcq(disp, [ans].concat(wrongs), 0, why)));
    if (hint) { const hs = String(hint); const leak = alts.some((a) => a && hs.includes(a)); out.push(tag(Q.fill((jp ? '（　）に入る言葉を入力：<div class="callout jp-text">' + disp + '</div>' : 'Điền dạng đúng vào chỗ trống: <i>' + disp + '</i>') + (leak ? '' : ' <b>(' + hs + ')</b>'), alts, why))); }
    const fullAns = full(ans); const sentOpts = [fullAns].concat(wrongs.map(full));
    out.push(tag(Q.mcq(jp ? '<b>文法的に正しく、意味も自然な</b>文を選んでください。' : 'Chọn câu <b>đúng ngữ pháp và hợp nghĩa</b>:', sentOpts, 0, (why ? why + '<br>' : '') + '✔ ' + esc(fullAns)), { kind: 'sent' }));
    if (vi) out.push(tag(Q.tr(vi, sentOpts, 0, why), { kind: 'tr' }));
    // tìm lỗi
    const wrong = wrongs[idx % wrongs.length] || wrongs[0];
    if (wrong) {
      let parts, w, fix;
      if (jp && String(sent).includes('|')) {
        const ch = String(sent).split('|'); const bi = ch.findIndex((c) => c.includes('___')); if (bi >= 0 && ch.length >= 3) { parts = ch.map((c, i) => (i === bi ? c.replace(/___/g, wrong) : c)); w = bi; fix = ch[bi].replace(/___/g, ans); }
      } else if (!jp) {
        const at = plain.indexOf('___'); let left = plain.slice(0, at).trim(), right = plain.slice(at + 3).trim(), wt = wrong; const m = right.match(/^([.,;:!?]+)\s*(.*)$/); if (m) { wt += m[1]; right = m[2]; }
        const lp = chunkWords(left, r); parts = lp.concat([wt], chunkWords(right, r)); w = lp.length; fix = ans + (m ? m[1] : '');
      }
      if (parts && parts.length >= 3) out.push(tag(Q.err(parts, w, esc(fix), why)));
    }
    // xếp câu
    if (!jp) {
      const f = fullAns.replace(/[.!?]+$/, ''); const toks = f.split(/\s+/); if (toks.length >= 4 && toks.length <= 12) { const o = tag(Q.ord(toks, f, (why ? why + '<br>' : '') + '✔ ' + esc(fullAns))); const alt = swapAlt(f); if (alt) o.alts = [alt]; out.push(o); }
    } else if (ordOK && String(sent).includes('|')) {
      const ch = String(sent).split('|').map((c) => c.replace(/___/g, ans)); if (ch.length >= 3 && ch.length <= 9) out.push(tag(Q.ord(ch, ch.join(''), (why ? why + '<br>' : '') + '✔ ' + esc(fullAns), '文節を並べ替えて正しい文を作ってください')));
    }
    return out;
  };
  const esc = (s) => LM.esc(s);
  B.seeds = (id, rows, o = {}) => {
    const g = (o.coll ? LM.data[o.coll] : LM.data.grammar).find((x) => x.id === id); if (!g) return;
    const jp = o.jp != null ? o.jp : /^j/.test(id);
    const forms = []; rows.forEach((row, i) => { try { B.seedForms(id, (o.from || 0) + i, row, jp).forEach((q) => forms.push(q)); } catch (e) { console.warn('seed', id, i, e); } });
    g.gen = (g.gen || []).concat(forms);
  };

  /* ---------- 4. ⭐ Đánh dấu câu hỏi ---------- */
  const clean = (it) => { const o = {}; ['type', 'q', 'opts', 'a', 'why', 'ctx', 'words', 'join', 'kind', 'tts', 'tag', '_title', '_cid', '_e', 'alts', 'src'].forEach((k) => { if (it[k] !== undefined) o[k] = JSON.parse(JSON.stringify(it[k])); }); return o; };
  LM.stars = {
    all() { const s = S(); return s.stars || (s.stars = {}); },
    has(it) { return !!this.all()[qHash(it)]; },
    toggle(it, meta) {
      const all = this.all(); const h = qHash(it);
      if (all[h]) { delete all[h]; LM.Store.save(); LM.toast('Đã bỏ đánh dấu'); return false; }
      all[h] = { h, item: clean(it), skill: (meta && meta.skill) || '', title: (meta && meta.title) || it._title || '', href: (meta && meta.href) || location.hash, ts: Date.now(), ok: 0, bad: 0, streak: 0 };
      LM.Store.save(); LM.toast('⭐ Đã lưu – làm lại ở mục "Câu đánh dấu"'); return true;
    },
    count() { return Object.keys(this.all()).length; },
    list() { return Object.values(this.all()).sort((a, b) => b.ts - a.ts); },
    result(it, ok) { const x = this.all()[qHash(it)]; if (!x) return; if (ok) { x.ok++; x.streak = (x.streak || 0) + 1; } else { x.bad++; x.streak = 0; } },
  };
})();
