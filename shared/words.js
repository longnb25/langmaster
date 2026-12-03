/* Từ của tôi: bôi đen bất kỳ từ nào → dịch → lưu vào bộ thẻ "Từ của tôi" để ôn bằng SRS */
(function () {
  'use strict';
  const LM = window.LM; const { $, esc } = LM; const S = LM.S;

  LM.syncMine = () => {
    const s = S(); if (!s) return; s.myWords = s.myWords || [];
    const cards = s.myWords.map((w) => ({ f: w.w, r: w.r || '', b: w.b, ex: w.ex || '', exb: '', key: 'm:' + w.w.toLowerCase() }));
    let d = LM.data.cards.find((x) => x.mine);
    if (!d) { d = { id: 'mine', level: 1, kind: 'vocab', mine: true, title: '⭐ Từ của tôi', sub: '', cards }; LM.data.cards.unshift(d); } else d.cards = cards;
    d.sub = cards.length + ' từ bạn đã lưu khi học';
  };
  LM.saveWord = (o) => {
    const s = S(); s.myWords = s.myWords || []; const k = o.w.trim().toLowerCase(); if (!k) return;
    const i = s.myWords.findIndex((x) => x.w.toLowerCase() === k); const rec = Object.assign({ t: Date.now(), src: location.hash }, o, { w: o.w.trim() });
    if (i >= 0) s.myWords[i] = Object.assign(s.myWords[i], rec); else s.myWords.unshift(rec);
    LM.syncMine(); LM.Store.save();
  };

  async function lookup(txt) {
    const t = txt.trim().toLowerCase();
    for (const d of LM.data.cards) { if (d.mine) continue; const c = d.cards.find((c) => String(c.f).toLowerCase() === t); if (c) return { b: c.b, r: c.r || '', src: 'Từ điển trong web' }; }
    for (const r of LM.data.reading) { const g = (r.gloss || []).find((g) => String(g[0]).toLowerCase() === t); if (g) return { b: g[1], r: '', src: 'Chú giải bài đọc' }; }
    try {
      const pair = LM.cfg.jp ? 'ja|vi' : 'en|vi';
      const res = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(txt.trim()) + '&langpair=' + pair);
      const j = await res.json(); const tr = j && j.responseData && j.responseData.translatedText;
      if (tr && !/MYMEMORY WARNING|INVALID/i.test(tr)) return { b: tr, r: '', src: 'MyMemory (dịch máy)' };
    } catch (e) {}
    return { b: '', r: '', src: '' };
  }
  const sentenceOf = (node, txt) => {
    try { const full = (node.nodeType === 3 ? node.textContent : node.textContent) || ''; const parts = full.split(/(?<=[.!?。！？])\s*/); const hit = parts.find((p) => p.includes(txt)); return (hit || '').trim().slice(0, 220); } catch (e) { return ''; }
  };

  let bubble = null; const hideBubble = () => { if (bubble) { bubble.remove(); bubble = null; } };
  function onSel() {
    const sel = window.getSelection(); const txt = sel ? sel.toString().trim() : '';
    if (!txt || txt.length > 80 || !sel.rangeCount) return hideBubble();
    const el = sel.anchorNode && (sel.anchorNode.nodeType === 3 ? sel.anchorNode.parentElement : sel.anchorNode);
    if (!el || !el.closest || !el.closest('#view') || el.closest('textarea,input,.modal,.fillin')) return hideBubble();
    if (/^#\/mock\/run/.test(location.hash)) return hideBubble();
    const r = sel.getRangeAt(0).getBoundingClientRect(); hideBubble();
    bubble = document.createElement('button'); bubble.className = 'btn sm pri'; bubble.id = 'wbub'; bubble.textContent = '📖 Dịch & lưu';
    bubble.style.cssText = 'position:fixed;z-index:80;left:' + Math.max(8, Math.min(innerWidth - 130, r.left + r.width / 2 - 55)) + 'px;top:' + Math.max(8, r.top - 42) + 'px';
    bubble.onmousedown = (e) => e.preventDefault();
    const ctx = sentenceOf(sel.anchorNode, txt);
    bubble.onclick = () => { hideBubble(); openPanel(txt, ctx); };
    document.body.appendChild(bubble);
  }
  document.addEventListener('mouseup', (e) => { if (e.target.id === 'wbub') return; setTimeout(onSel, 10); });
  document.addEventListener('touchend', () => setTimeout(onSel, 300));
  document.addEventListener('keyup', (e) => { if (e.key === 'Shift') setTimeout(onSel, 10); });
  addEventListener('scroll', hideBubble, { passive: true });

  async function openPanel(txt, ctx) {
    const exists = (S().myWords || []).find((x) => x.w.toLowerCase() === txt.toLowerCase());
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal"><div class="row between"><h2>📖 Dịch & lưu từ</h2><button class="btn sm" id="wclose">✕</button></div><div class="row mt"><input type="text" id="ww" style="flex:1;min-width:160px;font-size:1.1rem;font-weight:700" value="' + esc(txt) + '"><button class="btn sm" id="wsay">🔊 Nghe</button></div><p class="muted small" id="wsrc">' + (exists ? '⭐ Đã lưu trước đó – bạn có thể sửa nghĩa.' : 'Đang tra nghĩa…') + '</p><label class="small muted">Nghĩa tiếng Việt (có thể sửa)</label><input type="text" id="wb" style="width:100%" value="' + esc(exists ? exists.b : '') + '" placeholder="Nghĩa…">' + (LM.cfg.jp ? '<label class="small muted mt">Cách đọc (hiragana)</label><input type="text" id="wr" class="jp-text" style="width:100%" value="' + esc(exists ? exists.r || '' : '') + '">' : '') + '<label class="small muted mt">Câu chứa từ (để nhớ ngữ cảnh)</label><textarea id="wex" style="width:100%;min-height:60px;padding:8px;border:1.5px solid var(--line);border-radius:10px;background:var(--card)">' + esc(exists ? exists.ex || '' : ctx) + '</textarea><div class="row mt"><button class="btn pri" id="wsave">⭐ Lưu vào “Từ của tôi”</button><a class="btn" href="#/mywords" id="wgo">Xem danh sách</a></div><p class="muted small mt">Nghĩa tự động có thể chưa chính xác – hãy sửa nếu cần. Chỉ từ bạn chọn được gửi đi tra (không gửi dữ liệu cá nhân).</p></div>';
    document.body.appendChild(bg); const close = () => bg.remove();
    $('#wclose', bg).onclick = close; bg.onclick = (e) => { if (e.target === bg) close(); }; $('#wgo', bg).onclick = close;
    $('#wsay', bg).onclick = () => LM.tts.speak($('#ww', bg).value);
    $('#wsave', bg).onclick = () => {
      const w = $('#ww', bg).value.trim(); const b = $('#wb', bg).value.trim(); if (!w) return; if (!b) { LM.toast('Hãy nhập nghĩa của từ'); return; }
      LM.saveWord({ w, b, r: $('#wr', bg) ? $('#wr', bg).value.trim() : '', ex: $('#wex', bg).value.trim() }); LM.toast('⭐ Đã lưu “' + w + '” – ôn ở mục Từ của tôi'); close(); window.getSelection().removeAllRanges();
    };
    if (!exists) { const r = await lookup(txt); if (!document.body.contains(bg)) return; if (r.b) { $('#wb', bg).value = r.b; if ($('#wr', bg) && r.r) $('#wr', bg).value = r.r; $('#wsrc', bg).textContent = 'Nguồn: ' + r.src; } else $('#wsrc', bg).textContent = 'Không tra được tự động (kiểm tra mạng) – hãy tự nhập nghĩa.'; }
  }

  /* ---------- trang Từ của tôi ---------- */
  LM.views.mywords = (p, root) => {
    const list = S().myWords || []; const n = list.length;
    root.innerHTML = '<h1>⭐ Từ của tôi</h1><p class="muted">Gặp từ lạ ở bất kỳ bài nào (đọc, nghe – transcript, ngữ pháp, đề…): <b>bôi đen từ đó → bấm “📖 Dịch & lưu”</b>. Từ sẽ vào đây và được ôn bằng thẻ SRS. (Khi đang làm đề thi thử, chức năng này tạm tắt cho giống thi thật.)</p>' +
      '<div class="card mb"><div class="row"><b>Thêm thủ công:</b><input type="text" id="mw" placeholder="Từ" style="width:170px"><input type="text" id="mr" placeholder="' + (LM.cfg.jp ? 'Cách đọc (tuỳ chọn)' : 'Loại từ (tuỳ chọn)') + '" style="width:150px"><input type="text" id="mb" placeholder="Nghĩa" style="flex:1;min-width:160px"><button class="btn pri" data-act="mw-add">+ Thêm</button></div></div>' +
      '<div class="row mb"><a class="btn pri" href="#/cards/mine/study">🃏 Ôn tập ' + n + ' từ</a><a class="btn" href="#/cards/mine/quiz">📝 Trắc nghiệm</a><a class="btn" href="#/cards/mine/listen">🎧 Nghe & chọn</a></div>' +
      (n ? '<div class="card"><table class="tbl"><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ / ngữ cảnh</th><th></th></tr>' + list.map((w, i) => '<tr><td>' + LM.spk(w.w) + '<b class="' + (LM.cfg.jp ? 'jp-text' : '') + '">' + esc(w.w) + '</b>' + (w.r ? '<div class="muted small jp-text">' + esc(w.r) + '</div>' : '') + '</td><td>' + esc(w.b) + '</td><td class="muted small ' + (LM.cfg.jp ? 'jp-text' : '') + '">' + esc(w.ex || '') + '</td><td><button class="btn sm" data-act="mw-del" data-i="' + i + '">🗑</button></td></tr>').join('') + '</table></div>' : '<div class="card center"><h3>Chưa có từ nào</h3><p class="muted">Thử bôi đen một từ trong bài đọc để lưu nhé.</p></div>');
    LM.actions['mw-add'] = () => { const w = $('#mw').value.trim(), b = $('#mb').value.trim(); if (!w || !b) { LM.toast('Nhập từ và nghĩa'); return; } LM.saveWord({ w, b, r: $('#mr').value.trim(), ex: '' }); LM.route(); };
    LM.actions['mw-del'] = (el) => { const x = S().myWords.splice(+el.dataset.i, 1)[0]; if (x) { const id = 'mine:m:' + x.w.toLowerCase(); delete S().srs[id]; } LM.syncMine(); LM.Store.save(); LM.route(); };
  };
})();
