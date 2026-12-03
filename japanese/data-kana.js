/* Bảng chữ cái: bộ thẻ + trang bảng kana */
(function () {
  const basic = [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o'], ['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko'], ['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so'], ['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to'], ['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no'], ['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho'], ['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo'], ['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo'], ['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro'], ['わ', 'wa'], ['を', 'wo (o)'], ['ん', 'n']];
  const dak = [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go'], ['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo'], ['だ', 'da'], ['ぢ', 'ji (di)'], ['づ', 'zu (du)'], ['で', 'de'], ['ど', 'do'], ['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo'], ['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']];
  const yoon = [['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo'], ['しゃ', 'sha'], ['しゅ', 'shu'], ['しょ', 'sho'], ['ちゃ', 'cha'], ['ちゅ', 'chu'], ['ちょ', 'cho'], ['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo'], ['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo'], ['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo'], ['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo'], ['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo'], ['じゃ', 'ja'], ['じゅ', 'ju'], ['じょ', 'jo'], ['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo'], ['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']];
  const kata = (s) => [...s].map((c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).join('');
  const toCards = (arr, k) => arr.map((x) => ({ f: k ? kata(x[0]) : x[0], r: '', b: x[1] }));
  LM.addDeck({ id: 'k1', level: 1, kind: 'kana', title: 'ひらがな (46 chữ cơ bản)', sub: 'Bảng chữ mềm', cards: toCards(basic, false) });
  LM.addDeck({ id: 'k2', level: 1, kind: 'kana', title: 'カタカナ (46 chữ cơ bản)', sub: 'Bảng chữ cứng – từ mượn', cards: toCards(basic, true) });
  LM.addDeck({ id: 'k3', level: 1, kind: 'kana', title: 'ひらがな: âm đục & âm ghép', sub: 'が・ぱ・きゃ…', cards: toCards(dak.concat(yoon), false) });
  LM.addDeck({ id: 'k4', level: 1, kind: 'kana', title: 'カタカナ: âm đục & âm ghép', sub: 'ガ・パ・キャ…', cards: toCards(dak.concat(yoon), true) });

  LM.views.kana = (p, root) => {
    const mode = p[0] === 'kata' ? 'kata' : 'hira'; const k = mode === 'kata';
    const grid = (arr, cols) => '<div class="kana-grid" style="grid-template-columns:repeat(' + (cols || 5) + ',1fr)">' + arr.map((x) => '<button data-act="say" data-t="' + (k ? kata(x[0]) : x[0]) + '" data-lang="ja-JP"><b class="jp-text">' + (k ? kata(x[0]) : x[0]) + '</b><span>' + x[1] + '</span></button>').join('') + '</div>';
    root.innerHTML = '<h1>あ Bảng chữ cái</h1><p class="muted">Bấm vào từng chữ để nghe phát âm. Sau khi xem bảng, học bằng thẻ SRS ở mục Từ vựng & Kanji để nhớ lâu.</p><div class="tabs"><button class="' + (!k ? 'on' : '') + '" data-act="go" data-h="#/kana">ひらがな</button><button class="' + (k ? 'on' : '') + '" data-act="go" data-h="#/kana/kata">カタカナ</button></div><div class="card"><h3>Chữ cơ bản (46)</h3>' + grid(basic) + '<h3 class="mt2">Âm đục・bán đục (25)</h3>' + grid(dak) + '<h3 class="mt2">Âm ghép 拗音 (33)</h3>' + grid(yoon, 6) + '<div class="callout mt2"><b>Mẹo:</b> っ (nhỏ) = ngắt âm: <i>かった</i> “katta”. Dấu ー = kéo dài: <i>コーヒー</i>. Trường âm hiragana: おう・おお = “ô”; えい = “ê”.</div></div><div class="row mt"><a class="btn pri" href="#/cards/' + (k ? 'k2' : 'k1') + '/study">🃏 Học thẻ ' + (k ? 'カタカナ' : 'ひらがな') + '</a><a class="btn" href="#/cards/' + (k ? 'k4' : 'k3') + '/study">Âm đục & ghép</a><a class="btn" href="#/cards/' + (k ? 'k2' : 'k1') + '/listen">🎧 Nghe & chọn</a></div>';
    LM.actions.go = (el) => LM.go(el.dataset.h);
  };
})();
