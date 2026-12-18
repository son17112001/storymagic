(function () {
  var SM = (window.SM = window.SM || {});
  var DIGITS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  var TWINS = {
    one: ['won', 'on', 'wan'],
    two: ['to', 'too', 'tu'],
    three: ['tree', 'free', 'thee'],
    see: ['sea', 'c', 'si'],
    go: ['goal', 'gold', 'goes', 'gone', 'gou'],
    yes: ['yeah', 'yep', 'yas', 'yea'],
    off: ['of', 'oft'],
    big: ['pig', 'bic'],
    hello: ['hallo', 'halo', 'hullo', 'helo']
  };

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’']/g, '')
      .replace(/\d/g, function (digit) {
        return ' ' + DIGITS[Number(digit)] + ' ';
      })
      .replace(/[^a-z\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function distance(a, b) {
    var prev = [];
    var i;
    var j;
    for (j = 0; j <= b.length; j += 1) prev[j] = j;
    for (i = 1; i <= a.length; i += 1) {
      var row = [i];
      for (j = 1; j <= b.length; j += 1) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = row;
    }
    return prev[b.length];
  }

  function soundKey(word) {
    var s = word
      .replace(/ph/g, 'f')
      .replace(/th/g, 't')
      .replace(/ck/g, 'k')
      .replace(/wh/g, 'w')
      .replace(/[cq]/g, 'k')
      .replace(/z/g, 's')
      .replace(/v/g, 'f')
      .replace(/x/g, 'ks');
    var body = s.charAt(0) + s.slice(1).replace(/[aeiouyhw]/g, '');
    return body.replace(/(.)\1+/g, '$1');
  }

  function similar(heard, want) {
    if (!heard || !want) return false;
    if (heard === want) return true;
    if (want.length <= 2) return false;
    var longer = heard.length >= want.length ? heard : want;
    var shorter = heard.length >= want.length ? want : heard;
    if (shorter.length >= 3 && longer.length - shorter.length <= 3 && longer.indexOf(shorter) === 0) return true;
    var gap = distance(heard, want);
    if (want.length === 3) return gap <= 1 && heard.length >= 2;
    if (1 - gap / Math.max(heard.length, want.length) >= 0.7) return true;
    var key = soundKey(want);
    return heard.length >= 3 && key.length >= 2 && soundKey(heard) === key;
  }

  function spellings(key, quest) {
    var extra = (quest.alts && quest.alts[key]) || [];
    return [key].concat(TWINS[key] || [], extra);
  }

  function judge(heardList, quest) {
    var pool = {};
    var glued = [];
    (heardList || []).forEach(function (heard) {
      var clean = normalize(heard);
      if (!clean) return;
      glued.push(clean.replace(/\s/g, ''));
      clean.split(' ').forEach(function (token) {
        pool[token] = true;
      });
    });
    var tokens = Object.keys(pool);
    if (!tokens.length) return { pass: false, empty: true, perfect: false, score: 0 };

    function heardKey(key) {
      var hit = spellings(key, quest).some(function (option, index) {
        return tokens.some(function (token) {
          return index === 0 ? similar(token, option) : token === option;
        });
      });
      if (hit || key.length < 4) return hit;
      return glued.some(function (text) {
        return text.indexOf(key) >= 0;
      });
    }

    var keys = quest.keys || [];
    var found = keys.filter(heardKey).length;
    var telling = !quest.must || quest.must.some(heardKey);
    var score = keys.length ? found / keys.length : 0;
    var needed = quest.kind === 'answer' ? 1 : Math.max(1, Math.ceil(keys.length * (quest.need || 0.5)));
    return {
      pass: telling && found >= needed,
      empty: false,
      perfect: telling && found === keys.length,
      score: score
    };
  }

  SM.fuzzy = { normalize: normalize, similar: similar, judge: judge };
})();
