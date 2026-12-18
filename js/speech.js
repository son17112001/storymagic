(function () {
  var SM = (window.SM = window.SM || {});
  var synth = window.speechSynthesis || null;
  var NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|zarvox|trinoids|whisper|jester|organ|superstar|good news|deranged|hysterical|pipe|fred|junior|ralph|kathy|princess|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
  var FAVOURITES = [/samantha/i, /google us english/i, /ava/i, /aria/i, /jenny/i, /allison/i, /google uk english female/i, /karen/i, /zira/i, /daniel/i, /moira/i, /tessa/i];
  var FLAGS = { us: '🇺🇸', gb: '🇬🇧', au: '🇦🇺', ie: '🇮🇪', za: '🇿🇦', in: '🇮🇳', ca: '🇨🇦', nz: '🇳🇿' };
  var keep = [];
  var runId = 0;
  var primed = false;

  function rank(voice) {
    var score = 60;
    FAVOURITES.forEach(function (pattern, index) {
      if (pattern.test(voice.name) && index < score) score = index;
    });
    var lang = voice.lang.toLowerCase().replace('_', '-');
    if (lang === 'en-us') score += 0;
    else if (lang === 'en-gb') score += 0.4;
    else score += 0.8;
    return score;
  }

  function voices() {
    if (!synth) return [];
    var seen = {};
    return synth
      .getVoices()
      .filter(function (voice) {
        if (!/^en[-_]/i.test(voice.lang) || NOVELTY.test(voice.name) || seen[voice.name]) return false;
        seen[voice.name] = true;
        return true;
      })
      .sort(function (a, b) {
        return rank(a) - rank(b);
      })
      .slice(0, 6);
  }

  function label(voice) {
    var region = (voice.lang.split(/[-_]/)[1] || '').toLowerCase();
    var name = voice.name
      .replace(/\(.*?\)/g, '')
      .replace(/Microsoft|Online|Natural|English|-.*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return { flag: FLAGS[region] || '🗣️', name: name || voice.name };
  }

  function current() {
    var list = voices();
    var wanted = SM.store.state().voiceURI;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].voiceURI === wanted) return list[i];
    }
    return list[0] || null;
  }

  function stop() {
    runId += 1;
    keep = [];
    if (synth) synth.cancel();
  }

  function speak(parts, opts) {
    opts = opts || {};
    stop();
    if (!synth) {
      if (opts.onEnd) opts.onEnd(false);
      return;
    }
    var id = runId;
    var slow = opts.slow != null ? opts.slow : SM.store.state().slow;
    var rate = slow ? 0.7 : 0.95;
    var gap = slow ? 520 : 300;
    var voice = current();
    var index = 0;

    function next() {
      if (id !== runId) return;
      if (index >= parts.length) {
        if (opts.onPart) opts.onPart(-1);
        if (opts.onEnd) opts.onEnd(true);
        return;
      }
      var part = parts[index];
      var here = index;
      var moved = false;
      index += 1;
      var utterance = new window.SpeechSynthesisUtterance(part.text);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = 'en-US';
      }
      utterance.rate = rate * (part.rate || 1);
      utterance.pitch = part.pitch || 1;
      function advance() {
        if (moved || id !== runId) return;
        moved = true;
        window.setTimeout(next, gap);
      }
      utterance.onend = advance;
      utterance.onerror = advance;
      keep.push(utterance);
      if (opts.onPart) opts.onPart(here);
      synth.speak(utterance);
    }

    window.setTimeout(next, 70);
  }

  function say(text, opts) {
    speak([{ text: text }], opts);
  }

  function prime() {
    if (primed || !synth) return;
    primed = true;
    try {
      var quiet = new window.SpeechSynthesisUtterance(' ');
      quiet.volume = 0;
      synth.speak(quiet);
    } catch (error) {
      return;
    }
  }

  SM.voice = {
    supported: function () {
      return !!synth;
    },
    list: voices,
    label: label,
    current: current,
    speak: speak,
    say: say,
    prime: prime,
    stop: stop,
    onVoices: function (callback) {
      if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', callback);
    }
  };

  function recognizer() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function listen(opts) {
    var Ctor = recognizer();
    var firstMs = opts.firstSpeechMs || 10000;
    var quietMs = opts.silenceMs || 3800;
    var capMs = opts.maxMs || 45000;
    var active = true;
    var rec = null;
    var committed = [];
    var live = '';
    var variants = [];
    var heardAny = false;
    var firstTimer = 0;
    var quietTimer = 0;
    var capTimer = 0;
    var startedAt = Date.now();
    var bornAt = 0;
    var quickEnds = 0;

    function fullText() {
      return committed
        .concat(live ? [live] : [])
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function heardList() {
      var text = fullText();
      return (text ? [text] : []).concat(variants);
    }

    function release() {
      if (!rec) return;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.onspeechstart = null;
      try {
        rec.abort();
      } catch (error) {
        rec = null;
      }
      rec = null;
    }

    function finish(reason, code) {
      if (!active) return;
      active = false;
      window.clearTimeout(firstTimer);
      window.clearTimeout(quietTimer);
      window.clearTimeout(capTimer);
      var text = fullText();
      var heard = heardList();
      release();
      opts.onDone({ reason: reason, error: code || '', text: text, heard: heard });
    }

    function armQuiet() {
      window.clearTimeout(quietTimer);
      quietTimer = window.setTimeout(function () {
        finish('silence');
      }, quietMs);
    }

    function onResult(event) {
      if (!active) return;
      var text = '';
      for (var i = 0; i < event.results.length; i += 1) {
        var result = event.results[i];
        if (!result || !result[0]) continue;
        text += ' ' + result[0].transcript;
        for (var k = 0; k < result.length; k += 1) {
          var variant = String(result[k].transcript || '').trim();
          if (variant && variants.indexOf(variant) < 0 && variants.length < 60) variants.push(variant);
        }
      }
      text = text.replace(/\s+/g, ' ').trim();
      if (!text) return;
      live = text;
      if (!heardAny) {
        heardAny = true;
        window.clearTimeout(firstTimer);
      }
      armQuiet();
      if (opts.onHear) opts.onHear(fullText());
      if (opts.isEnough && opts.isEnough(heardList())) {
        window.clearTimeout(quietTimer);
        quietTimer = window.setTimeout(function () {
          finish('matched');
        }, 450);
      }
    }

    function onSpeechStart() {
      if (!active) return;
      if (opts.onVoice) opts.onVoice();
      if (heardAny) return;
      var left = firstMs - (Date.now() - startedAt);
      window.clearTimeout(firstTimer);
      firstTimer = window.setTimeout(function () {
        finish('no-speech');
      }, Math.max(left, 5000));
    }

    function onError(event) {
      if (!active) return;
      var code = (event && event.error) || '';
      if (code === 'no-speech' || code === 'aborted') return;
      finish('error', code || 'unknown');
    }

    function onEnd() {
      if (!active) return;
      if (live) {
        committed.push(live);
        live = '';
      }
      quickEnds = Date.now() - bornAt < 400 ? quickEnds + 1 : 0;
      if (quickEnds >= 3) {
        finish('error', 'restart');
        return;
      }
      window.setTimeout(function () {
        if (active) boot();
      }, 200);
    }

    function boot() {
      try {
        rec = new Ctor();
        rec.lang = opts.lang || 'en-US';
        rec.continuous = true;
        rec.interimResults = true;
        rec.maxAlternatives = 4;
        rec.onresult = onResult;
        rec.onerror = onError;
        rec.onend = onEnd;
        rec.onspeechstart = onSpeechStart;
        bornAt = Date.now();
        rec.start();
      } catch (error) {
        finish('error', 'start');
      }
    }

    if (!Ctor) {
      window.setTimeout(function () {
        finish('error', 'unsupported');
      }, 0);
    } else {
      firstTimer = window.setTimeout(function () {
        finish('no-speech');
      }, firstMs);
      capTimer = window.setTimeout(function () {
        finish(heardAny ? 'silence' : 'no-speech');
      }, capMs);
      boot();
    }

    return {
      stop: function () {
        finish('manual');
      },
      cancel: function () {
        if (!active) return;
        active = false;
        window.clearTimeout(firstTimer);
        window.clearTimeout(quietTimer);
        window.clearTimeout(capTimer);
        release();
      }
    };
  }

  SM.ears = {
    supported: function () {
      return !!recognizer();
    },
    listen: listen
  };
})();
