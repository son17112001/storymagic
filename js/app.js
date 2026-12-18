(function () {
  var SM = window.SM;
  var app = document.getElementById('app');
  var sheetEl = document.getElementById('sheet');
  var toastsEl = document.getElementById('toasts');

  var scene = null;
  var ear = null;
  var reading = false;
  var touched = false;
  var micTrouble = '';
  var chestFilter = 'all';
  var sheetKind = '';
  var sheetWord = '';
  var lastFocus = null;

  var PERFECT = ['Perfect!', 'Wonderful!', 'Super speaking!', 'Amazing!'];
  var GOOD = ['Great job!', 'Well done!', 'You did it!', 'Nice talking!'];
  var NUDGES = ['Nice try! Listen and say it again.', 'So close! One more time?', 'Good trying! Let’s say it together.'];

  var STROKE = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var ICON = {
    mic: '<svg viewBox="0 0 24 24" ' + STROKE + '><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>',
    sound: '<svg viewBox="0 0 24 24" ' + STROKE + '><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" ' + STROKE + '><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 24 24" ' + STROKE + '><path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M6 10v9.5h12V10"/><path d="M10 19.5v-5h4v5"/></svg>',
    voice: '<svg viewBox="0 0 24 24" ' + STROKE + '><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M17 6.5a4 4 0 0 1 0 5M19.5 4.5a7 7 0 0 1 0 9"/></svg>',
    chest: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14c0-6 4-9 12-9s12 3 12 9z" fill="#A86B25" stroke="#3A2E5C" stroke-width="2.4" stroke-linejoin="round"/><rect x="4" y="14" width="24" height="13" rx="2" fill="#C98A3C" stroke="#3A2E5C" stroke-width="2.4"/><rect x="13" y="11" width="6" height="9" rx="2" fill="#FFC83D" stroke="#3A2E5C" stroke-width="2.4"/></svg>',
    brand: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#58B8F0" stroke="#3A2E5C" stroke-width="3"/><path d="M32 12l6 13.4 14.6 1.6-10.9 9.8 3 14.4L32 43.8 19.3 51.2l3-14.4L11.4 27l14.6-1.6z" fill="#FFC83D" stroke="#3A2E5C" stroke-width="3" stroke-linejoin="round"/></svg>'
  };

  function esc(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function plain(text) {
    return text.replace(/\{([^}|]+)(?:\|[^}]+)?\}/g, '$1');
  }

  function toast(text) {
    var node = document.createElement('div');
    node.className = 'toast';
    node.textContent = text;
    toastsEl.appendChild(node);
    window.setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 3300);
  }

  function shuffled(options, seed) {
    var total = 0;
    for (var i = 0; i < seed.length; i += 1) total += seed.charCodeAt(i);
    var list = options.map(function (text, index) {
      return { text: text, right: index === 0 };
    });
    var turns = total % list.length;
    for (var t = 0; t < turns; t += 1) list.push(list.shift());
    if (total % 2) list.reverse();
    return list;
  }

  function soundButton() {
    var on = SM.store.state().sound;
    return (
      '<button class="btn btn--paper btn--icon" data-action="sound" aria-pressed="' + on + '" aria-label="' +
      (on ? 'Turn sound effects off' : 'Turn sound effects on') + '">' + (on ? ICON.sound : ICON.mute) + '</button>'
    );
  }

  function countLabel(count) {
    return count + (count === 1 ? ' Sticker' : ' Stickers');
  }

  function chestButton(mini) {
    var count = SM.store.stickerCount();
    return (
      '<button class="btn chest-btn" data-action="go" data-to="#/chest" aria-label="My Word Treasure Chest, ' + countLabel(count) + '">' +
      ICON.chest + (mini ? '' : '<span class="chest-name">My Word Treasure Chest</span>') +
      '<span class="chest-count" data-count>' + countLabel(count) + '</span></button>'
    );
  }

  function refreshCount() {
    var nodes = document.querySelectorAll('[data-count]');
    for (var i = 0; i < nodes.length; i += 1) nodes[i].textContent = countLabel(SM.store.stickerCount());
  }

  function hush() {
    SM.voice.stop();
    setReading(false);
  }

  function stopAll() {
    if (ear) {
      ear.cancel();
      ear = null;
    }
    SM.voice.stop();
    reading = false;
  }

  function renderHome() {
    scene = null;
    var cards = SM.STORIES.map(function (story) {
      var run = SM.store.run(story.id);
      var words = SM.wordsOf(story);
      var found = words.filter(SM.store.has).length;
      var going = !!(run.at && story.scenes[run.at]);
      var cleared = going ? run.cleared.length : 0;
      var cta = cleared ? 'Continue' : run.finished ? 'Play again' : 'Start';
      var pips = story.stages
        .map(function (stage, index) {
          return '<span class="pip' + (index < cleared ? ' is-done' : '') + '"></span>';
        })
        .join('');
      return (
        '<button class="book" data-action="open-story" data-story="' + story.id + '" aria-label="' + esc(story.title + '. ' + story.topic + ', ' + story.level + '. ' + cta) + '">' +
        '<span class="book-cover art--still">' + SM.art.scene(story.start) + '</span>' +
        '<span class="book-body">' +
        '<span class="book-title">' + esc(story.title) + '</span>' +
        '<span class="tags"><span class="tag tag--' + story.tone + '">' + esc(story.topic) + '</span><span class="tag">' + (story.level === 'Easy' ? '⭐ ' : '⭐⭐ ') + esc(story.level) + '</span></span>' +
        '<span class="pips" aria-hidden="true">' + pips + '<span class="pips-note">' + found + ' of ' + words.length + ' stickers</span></span>' +
        '<span class="book-foot"><span class="btn btn--coral book-cta">' + ICON.play + '<span>' + cta + '</span></span></span>' +
        '</span>' +
        (run.finished ? '<span class="book-medal" title="Finished">🏅</span>' : '') +
        '</button>'
      );
    }).join('');

    app.innerHTML =
      '<div class="page">' +
      '<header class="topbar">' +
      '<div class="brand">' + ICON.brand + '<span>StoryMagic</span></div>' +
      '<div class="tools">' +
      '<button class="btn btn--paper btn--icon" data-action="voice" aria-label="Choose a reading voice">' + ICON.voice + '</button>' +
      soundButton() + chestButton(false) +
      '</div></header>' +
      '<section class="hello"><div class="hello-lumi">' + SM.art.lumi('cheer') + '</div>' +
      '<div class="bubble"><h1>Hi! Which story today?</h1><p>Hôm nay mình đọc truyện nào nhỉ?</p></div></section>' +
      '<section class="shelf" aria-label="Stories">' + cards + '</section>' +
      '</div>';
  }

  function openStory(id) {
    var story = SM.storyById(id);
    if (!story) {
      window.location.hash = '#/';
      return;
    }
    var run = SM.store.run(id);
    if (!run.at || !story.scenes[run.at]) {
      run.at = story.start;
      run.trail = [story.start];
      run.cleared = [];
      SM.store.save();
    }
    enterScene(story, run.at, false);
  }

  function enterScene(story, sceneId, turned) {
    stopAll();
    var data = story.scenes[sceneId];
    var run = SM.store.run(story.id);
    var canHear = SM.ears.supported();
    scene = {
      story: story,
      id: sceneId,
      data: data,
      quest: data.quest,
      phase: run.cleared.indexOf(sceneId) >= 0 ? 'passed' : 'ask',
      misses: 0,
      quiets: 0,
      listening: false,
      heard: '',
      note: '',
      showHint: false,
      showTap: !canHear || !!micTrouble,
      micOff: !canHear || !!micTrouble,
      canRetry: canHear && !!micTrouble,
      micNote: !canHear ? 'This browser can’t listen. Tap your answer below!' : micTrouble,
      options: shuffled(data.quest.options, sceneId),
      nope: {},
      fresh: [],
      cheer: '',
      justWon: false
    };
    renderStory(turned);
    if (turned) SM.sfx.play('page');
    if (touched && SM.store.state().sound && scene.phase === 'ask') readTale(true);
  }

  function stageScene(story, run, index) {
    for (var i = 0; i < run.trail.length; i += 1) {
      var visited = story.scenes[run.trail[i]];
      if (visited && visited.stage === index) return run.trail[i];
    }
    return '';
  }

  function trailHTML() {
    var story = scene.story;
    var run = SM.store.run(story.id);
    var here = scene.data.stage;
    var count = story.stages.length;
    var points = story.stages.map(function (stage, index) {
      return [50 + index * 100, index % 2 ? 45 : 27];
    });
    function pathTo(last) {
      var d = 'M' + points[0][0] + ' ' + points[0][1];
      for (var i = 1; i <= last; i += 1) {
        d += 'C' + (points[i - 1][0] + 50) + ' ' + points[i - 1][1] + ' ' + (points[i][0] - 50) + ' ' + points[i][1] + ' ' + points[i][0] + ' ' + points[i][1];
      }
      return d;
    }
    var stones = story.stages
      .map(function (stage, index) {
        var visitedId = stageScene(story, run, index);
        var visited = visitedId ? story.scenes[visitedId] : null;
        var icon = (visited && visited.icon) || stage.icon;
        var name = (visited && visited.name) || stage.name;
        var done = index < here || (index === here && scene.phase === 'passed');
        var state = index === here ? 'is-here' + (done ? ' is-done' : '') : index < here ? 'is-done' : 'is-next';
        var status = index === here ? 'you are here' : index < here ? 'done' : 'coming up';
        return (
          '<li class="stone ' + state + '" aria-label="' + esc(name + ', ' + status) + '"' + (index === here ? ' aria-current="step"' : '') + '>' +
          '<span class="stone-slot"><span class="stone-dot">' + icon + '</span>' +
          (index === here ? '<span class="stone-buddy">' + SM.art.lumiHead() + '</span>' : '') +
          '</span><span class="stone-name">' + esc(name) + '</span></li>'
        );
      })
      .join('');
    return (
      '<svg class="trail-path" viewBox="0 0 ' + count * 100 + ' 72" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + pathTo(count - 1) + '" fill="none" stroke="#BDB5D8" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12" vector-effect="non-scaling-stroke"/>' +
      (here > 0 ? '<path d="' + pathTo(here) + '" fill="none" stroke="#3A2E5C" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' : '') +
      '</svg><ol class="stones" style="--n:' + count + '">' + stones + '</ol>'
    );
  }

  function taleHTML() {
    var tone = 0;
    var lines = scene.data.lines
      .map(function (line, index) {
        var html = esc(line.t).replace(/\{([^}|]+)(?:\|([^}]+))?\}/g, function (match, shown, key) {
          var word = (key || shown).toLowerCase();
          var chip = '<button class="chip" data-action="word" data-word="' + word + '" data-say="' + shown + '" data-tone="' + tone + '">' + shown + '</button>';
          tone = (tone + 1) % 3;
          return chip;
        });
        if (line.who) {
          return '<p class="line line--says" data-line="' + index + '"><span class="who">' + esc(line.who) + '</span><span class="said">“' + html + '”</span></p>';
        }
        return '<p class="line" data-line="' + index + '">' + html + '</p>';
      })
      .join('');
    var slow = SM.store.state().slow;
    return (
      '<div class="tale-tools">' +
      '<button class="btn btn--sky" data-action="read" aria-pressed="false">' + ICON.play + '<span>Listen</span></button>' +
      '<button class="btn btn--paper' + (slow ? ' is-on' : '') + '" data-action="slow" aria-pressed="' + slow + '">🐢 <span>Slow</span></button>' +
      '<button class="btn btn--paper btn--icon" data-action="voice" aria-label="Choose a reading voice">' + ICON.voice + '</button>' +
      '</div>' +
      '<div class="tale-lines">' + lines + '</div>'
    );
  }

  function guideHTML(mood, title, sub) {
    return (
      '<div class="guide guide--' + mood + '"><div class="guide-lumi">' + SM.art.lumi(mood === 'cheer' ? 'cheer' : 'idle') + '</div>' +
      '<div class="bubble"><p class="ask">' + esc(title) + '</p>' + (sub ? '<p class="ask-vi">' + esc(sub) + '</p>' : '') + '</div></div>'
    );
  }

  function phraseOf(quest) {
    return quest.kind === 'say' ? quest.say : quest.question;
  }

  function modelOf(quest) {
    return quest.kind === 'say' ? quest.say : quest.model;
  }

  function questHTML() {
    var quest = scene.quest;
    if (scene.phase === 'passed') return passedHTML();
    var phrase = phraseOf(quest);
    var html = guideHTML(scene.listening ? 'listen' : 'idle', scene.note || quest.ask, scene.note ? '' : quest.vi);
    html +=
      '<button class="phrase" data-action="hear-phrase" aria-label="' + esc('Hear it: ' + phrase) + '"><span>' +
      esc(quest.kind === 'say' ? '“' + phrase + '”' : phrase) + '</span>' + ICON.sound + '</button>';

    if (scene.micOff) {
      html += '<p class="heard">' + esc(scene.micNote) + '</p>';
    } else {
      html +=
        '<div class="mic-zone"><button class="mic' + (scene.listening ? ' is-listening' : '') + '" data-action="mic" aria-pressed="' + scene.listening + '" aria-label="' +
        (scene.listening ? 'Stop listening' : 'Start talking') + '">' + (scene.listening ? ICON.stop : ICON.mic) + '</button>' +
        '<p class="mic-label">' + (scene.listening ? 'I’m listening… tap to stop' : 'Tap and talk') + '</p></div>' +
        '<p class="heard' + (scene.heard ? ' has-words' : '') + '" id="heard" aria-live="polite">' +
        esc(scene.heard || (scene.listening ? '…' : 'Your words show up here')) + '</p>';
    }

    html +=
      '<div class="helpers">' +
      '<button class="btn btn--paper' + (scene.showHint ? ' is-on' : '') + '" data-action="hint" aria-expanded="' + scene.showHint + '">💡 Hint</button>' +
      (scene.micOff && scene.canRetry
        ? '<button class="btn btn--paper" data-action="mic-retry">🎤 Try the mic</button>'
        : '<button class="btn btn--paper' + (scene.showTap ? ' is-on' : '') + '" data-action="tap-open" aria-expanded="' + scene.showTap + '">👆 Tap to answer</button>') +
      '</div>';

    if (scene.showHint) {
      html +=
        '<div class="hint"><div class="hint-text"><small>Say it like this</small>“' + esc(modelOf(quest)) + '”</div>' +
        '<button class="btn btn--sky btn--icon" data-action="hear-hint" aria-label="Hear the hint">' + ICON.sound + '</button></div>';
    }

    if (scene.showTap) {
      html +=
        '<div class="tap-panel"><p class="tap-title">Tap the right one</p>' +
        scene.options
          .map(function (option, index) {
            return '<button class="option' + (scene.nope[index] ? ' is-nope' : '') + '" data-action="option" data-index="' + index + '">' + esc(option.text) + '</button>';
          })
          .join('') +
        '<form class="type-row" data-form="type"><input name="typed" aria-label="Or type your answer" placeholder="Or type it here" autocomplete="off" autocapitalize="off" spellcheck="false">' +
        '<button class="btn btn--mint" type="submit">OK</button></form></div>';
    }
    return html;
  }

  function passedHTML() {
    var data = scene.data;
    var html = guideHTML(scene.justWon ? 'cheer' : 'idle', scene.cheer || 'You did this one!', scene.quest.praise);
    var stickers = data.words
      .map(function (word) {
        return (
          '<div class="sticker' + (scene.fresh.indexOf(word) >= 0 ? ' is-new' : '') + '"><span class="sticker-art">' + SM.WORDS[word].emoji +
          '</span><span class="sticker-word">' + word + '</span></div>'
        );
      })
      .join('');
    html +=
      '<div class="reward"><p class="reward-title">' + (scene.fresh.length ? 'New stickers for your chest!' : 'Your stickers from here') +
      '</p><div class="reward-row">' + stickers + '</div></div>';

    if (data.ways) {
      html +=
        '<p class="fork-ask">Which way?</p><div class="fork">' +
        data.ways
          .map(function (way) {
            return (
              '<button class="way" data-action="next" data-to="' + way.to + '"><span class="way-pic art--still">' + SM.art.scene(way.to) +
              '</span><span class="way-name">' + esc(way.name) + '</span><span class="way-vi">' + esc(way.vi) + '</span></button>'
            );
          })
          .join('') +
        '</div>';
    } else if (data.end) {
      html += '<button class="btn btn--coral btn--big" data-action="finish">Finish the story 🎉</button>';
    } else {
      html += '<button class="btn btn--coral btn--big" data-action="next" data-to="' + data.next + '"><span>Keep going</span>' + ICON.play + '</button>';
    }
    return html;
  }

  function renderStory(turned) {
    var enter = turned ? ' enter' : '';
    app.innerHTML =
      '<div class="page"><div class="stage">' +
      '<header class="stage-bar">' +
      '<button class="btn btn--paper" data-action="go" data-to="#/">' + ICON.home + '<span>Home</span></button>' +
      '<div class="trail" id="trail" role="group" aria-label="Adventure map">' + trailHTML() + '</div>' +
      '<div class="tools">' + soundButton() + chestButton(true) + '</div>' +
      '</header>' +
      '<h1 class="sr-only">' + esc(scene.story.title) + '</h1>' +
      '<div class="pic' + enter + '">' + SM.art.scene(scene.id) + '</div>' +
      '<section class="tale' + enter + '" aria-label="Story">' + taleHTML() + '</section>' +
      '<section class="quest" id="quest" aria-label="Speaking challenge">' + questHTML() + '</section>' +
      '</div></div>';
    window.scrollTo(0, 0);
  }

  function renderQuest() {
    var node = document.getElementById('quest');
    if (node && scene) node.innerHTML = questHTML();
  }

  function renderTrail() {
    var node = document.getElementById('trail');
    if (node && scene) node.innerHTML = trailHTML();
  }

  function markLine(index) {
    var lines = document.querySelectorAll('.tale .line');
    for (var i = 0; i < lines.length; i += 1) {
      lines[i].classList.toggle('is-speaking', Number(lines[i].getAttribute('data-line')) === index);
    }
  }

  function setReading(on) {
    reading = on;
    var button = document.querySelector('[data-action="read"]');
    if (button) {
      button.innerHTML = on ? ICON.stop + '<span>Stop</span>' : ICON.play + '<span>Listen</span>';
      button.setAttribute('aria-pressed', String(on));
    }
    if (!on) markLine(-1);
  }

  function speakAsk() {
    var quest = scene.quest;
    SM.voice.speak([{ text: quest.ask, pitch: 1.25 }, { text: phraseOf(quest), rate: 0.9 }]);
  }

  function readTale(thenAsk) {
    if (!scene) return;
    var token = scene;
    var cast = scene.story.cast || {};
    var parts = scene.data.lines.map(function (line) {
      return { text: plain(line.t), pitch: line.who ? cast[line.who] || 1.2 : 1 };
    });
    SM.voice.stop();
    setReading(true);
    SM.voice.speak(parts, {
      onPart: function (index) {
        if (scene === token) markLine(index);
      },
      onEnd: function (done) {
        if (scene !== token) return;
        setReading(false);
        if (done && thenAsk && scene.phase === 'ask' && !scene.listening) {
          var quest = document.getElementById('quest');
          if (quest && quest.scrollIntoView) quest.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          speakAsk();
        }
      }
    });
  }

  function celebrateBadge(before, after) {
    SM.BADGES.forEach(function (badge) {
      if (before < badge.need && after >= badge.need) {
        window.setTimeout(function () {
          SM.sfx.play('unlock');
          toast(badge.icon + ' New badge: ' + badge.name + '!');
        }, 1800);
      }
    });
  }

  function win(perfect) {
    var token = scene;
    var run = SM.store.run(scene.story.id);
    var before = SM.store.stickerCount();
    if (run.cleared.indexOf(scene.id) < 0) run.cleared.push(scene.id);
    scene.fresh = SM.store.addStickers(scene.data.words);
    SM.store.save();
    scene.phase = 'passed';
    scene.listening = false;
    scene.justWon = true;
    scene.cheer = pick(perfect ? PERFECT : GOOD);
    hush();
    renderQuest();
    renderTrail();
    refreshCount();
    SM.sfx.play('success');
    SM.confetti.burst();
    if (scene.fresh.length) {
      window.setTimeout(function () {
        SM.sfx.play('sticker');
      }, 700);
    }
    window.setTimeout(function () {
      if (scene !== token) return;
      var parts = [{ text: scene.cheer, pitch: 1.3 }, { text: scene.quest.praise, pitch: 1.3 }];
      if (scene.data.ways) parts.push({ text: 'Which way?', pitch: 1.3 });
      SM.voice.speak(parts);
    }, 950);
    celebrateBadge(before, SM.store.stickerCount());
  }

  function settle(result) {
    if (result.reason === 'error') {
      var blocked = result.error === 'not-allowed' || result.error === 'service-not-allowed';
      micTrouble = blocked
        ? 'The mic is switched off. Ask a grown-up to allow it, or tap your answer.'
        : 'The mic is taking a nap. Tap your answer below!';
      scene.micOff = true;
      scene.canRetry = result.error !== 'unsupported';
      scene.micNote = micTrouble;
      scene.showTap = true;
      scene.note = 'Let’s tap the answer!';
      renderQuest();
      return;
    }
    var verdict = SM.fuzzy.judge(result.heard, scene.quest);
    if (verdict.pass) {
      win(verdict.perfect);
      return;
    }
    if (verdict.empty) {
      scene.quiets += 1;
      scene.note = 'I can’t hear you yet. Tap the mic and try again!';
      if (scene.quiets >= 2) scene.showTap = true;
      SM.sfx.play('micOff');
      renderQuest();
      return;
    }
    scene.misses += 1;
    scene.note = pick(NUDGES);
    scene.showHint = true;
    if (scene.misses >= 2) scene.showTap = true;
    SM.sfx.play('nudge');
    renderQuest();
    SM.voice.speak([{ text: scene.note, pitch: 1.25 }, { text: modelOf(scene.quest), rate: 0.85 }]);
  }

  function toggleMic() {
    if (!scene || scene.phase !== 'ask') return;
    if (ear) {
      ear.stop();
      return;
    }
    hush();
    var token = scene;
    scene.listening = true;
    scene.heard = '';
    scene.note = '';
    SM.sfx.play('micOn');
    renderQuest();
    ear = SM.ears.listen({
      onHear: function (text) {
        if (scene !== token) return;
        scene.heard = text;
        var node = document.getElementById('heard');
        if (node) {
          node.textContent = text;
          node.classList.add('has-words');
        }
      },
      isEnough: function (heard) {
        return SM.fuzzy.judge(heard, token.quest).pass;
      },
      onDone: function (result) {
        ear = null;
        if (scene !== token) return;
        scene.listening = false;
        settle(result);
      }
    });
  }

  function goNext(to) {
    var story = scene.story;
    if (!story.scenes[to]) return;
    var run = SM.store.run(story.id);
    run.at = to;
    if (run.trail[run.trail.length - 1] !== to) run.trail.push(to);
    SM.store.save();
    enterScene(story, to, true);
  }

  function finishStory() {
    var story = scene.story;
    var run = SM.store.run(story.id);
    run.finished += 1;
    run.at = '';
    run.trail = [];
    run.cleared = [];
    SM.store.save();
    stopAll();
    var words = SM.wordsOf(story);
    var found = words.filter(SM.store.has).length;
    SM.sfx.play('badge');
    SM.confetti.burst();
    openSheet(
      'finale',
      'You finished the story',
      '<div class="finale-medal">🏅</div>' +
        '<h2 class="sheet-title">The End!</h2>' +
        '<p>You finished <b>' + esc(story.title) + '</b>.</p>' +
        '<p class="sheet-note">' + found + ' of ' + words.length + ' stickers found here.' +
        (found < words.length ? ' Take the other path next time to find more!' : ' You found them all!') + '</p>' +
        '<div class="finale-actions">' +
        '<button class="btn" data-action="go" data-to="#/chest">' + ICON.chest + '<span>See my stickers</span></button>' +
        '<button class="btn btn--sky" data-action="replay" data-story="' + story.id + '">' + ICON.play + '<span>Play again</span></button>' +
        '<button class="btn btn--paper" data-action="go" data-to="#/">' + ICON.home + '<span>Home</span></button>' +
        '</div>'
    );
    window.setTimeout(function () {
      if (sheetKind === 'finale') SM.voice.speak([{ text: 'The end! You finished the story.', pitch: 1.3 }]);
    }, 900);
  }

  function renderChest() {
    scene = null;
    var total = Object.keys(SM.WORDS).length;
    var count = SM.store.stickerCount();
    var next = null;
    SM.BADGES.forEach(function (badge) {
      if (!next && badge.need > count) next = badge;
    });
    var percent = next ? Math.round((count / next.need) * 100) : 100;
    var meterText = !count
      ? 'Read a story to find your first sticker!'
      : next
        ? '<b>' + count + '</b> of ' + next.need + ' stickers. ' + (next.need - count) + ' more for the <b>' + esc(next.name) + '</b> badge!'
        : 'You found every sticker. You are the Treasure Master!';

    var badges = SM.BADGES.map(function (badge) {
      var earned = count >= badge.need;
      return (
        '<li class="badge' + (earned ? '' : ' is-locked') + '"><span class="badge-coin">' + badge.icon + '</span><span class="badge-name">' + esc(badge.name) +
        '<span class="badge-need">' + (earned ? 'Got it!' : badge.need + ' stickers') + '</span></span></li>'
      );
    }).join('');

    var filters = [{ id: 'all', name: 'All', words: [] }];
    SM.STORIES.forEach(function (story) {
      var words = SM.wordsOf(story);
      filters[0].words = filters[0].words.concat(words);
      filters.push({ id: story.id, name: story.title, words: words });
    });
    var active = filters[0];
    filters.forEach(function (filter) {
      if (filter.id === chestFilter) active = filter;
    });
    var pills = filters
      .map(function (filter) {
        var found = filter.words.filter(SM.store.has).length;
        return (
          '<button class="pill' + (filter === active ? ' is-on' : '') + '" data-action="filter" data-filter="' + filter.id + '" aria-pressed="' + (filter === active) + '">' +
          esc(filter.name) + '<small>' + found + '/' + filter.words.length + '</small></button>'
        );
      })
      .join('');

    var homeOf = {};
    SM.STORIES.forEach(function (story) {
      SM.wordsOf(story).forEach(function (word) {
        homeOf[word] = story.title;
      });
    });

    var cards = active.words
      .map(function (word) {
        var info = SM.WORDS[word];
        if (!SM.store.has(word)) {
          return (
            '<button class="sticker-card is-locked" data-action="locked" data-story="' + esc(homeOf[word]) + '" aria-label="Hidden sticker from ' + esc(homeOf[word]) + '">' +
            '<span class="sticker-art">?</span><span class="sticker-word">???</span><span class="sticker-type">not found yet</span></button>'
          );
        }
        return (
          '<button class="sticker-card" data-action="sticker" data-word="' + word + '"><span class="sticker-art">' + info.emoji +
          '</span><span class="sticker-word">' + word + '</span><span class="sticker-type">' + info.type + '</span></button>'
        );
      })
      .join('');

    app.innerHTML =
      '<div class="page">' +
      '<header class="chest-head">' +
      '<button class="btn btn--paper" data-action="go" data-to="#/">' + ICON.home + '<span>Home</span></button>' +
      '<h1 class="chest-title">My Word Treasure Chest</h1>' +
      '<div class="tools"><span class="chest-count">' + count + ' of ' + total + '</span>' + soundButton() + '</div>' +
      '</header>' +
      '<section class="badge-card" aria-label="Badges"><div><p class="meter-text">' + meterText + '</p>' +
      '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + (next ? next.need : total) + '" aria-valuenow="' + count + '"><span class="meter-fill" style="width:' + percent + '%"></span></div></div>' +
      '<ul class="badges">' + badges + '</ul></section>' +
      '<nav class="filters" aria-label="Sticker filters">' + pills + '</nav>' +
      '<section class="stickers" aria-label="Stickers">' + cards + '</section>' +
      '</div>';
  }

  function openSheet(kind, label, html) {
    lastFocus = document.activeElement;
    sheetKind = kind;
    sheetEl.innerHTML =
      '<div class="sheet-card" role="dialog" aria-modal="true" aria-label="' + esc(label) + '">' +
      (kind === 'finale' ? '' : '<button class="sheet-close" data-action="close-sheet" aria-label="Close">✕</button>') + html + '</div>';
    sheetEl.hidden = false;
    var first = sheetEl.querySelector('button:not(.sheet-close)') || sheetEl.querySelector('button');
    if (first) first.focus();
  }

  function closeSheet(silent) {
    if (sheetEl.hidden) return;
    sheetEl.hidden = true;
    sheetEl.innerHTML = '';
    sheetKind = '';
    sheetWord = '';
    if (!silent) {
      SM.voice.stop();
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus();
    }
    lastFocus = null;
  }

  function voiceSheetHTML() {
    var list = SM.voice.list();
    var current = SM.voice.current();
    var slow = SM.store.state().slow;
    var body = list.length
      ? '<div class="voices">' +
        list
          .map(function (voice) {
            var label = SM.voice.label(voice);
            var on = !!current && current.voiceURI === voice.voiceURI;
            return (
              '<button class="voice' + (on ? ' is-on' : '') + '" data-action="pick-voice" data-uri="' + esc(voice.voiceURI) + '" aria-pressed="' + on + '">' +
              '<span class="voice-flag">' + label.flag + '</span><span>' + esc(label.name) + '</span></button>'
            );
          })
          .join('') +
        '</div>'
      : '<p class="sheet-note">This browser has no reading voice yet. Try Chrome, Edge or Safari.</p>';
    return (
      '<h2 class="sheet-title">Pick a reading voice</h2>' + body +
      '<p class="sheet-sub">Reading speed</p><div class="speeds">' +
      '<button class="pill' + (slow ? '' : ' is-on') + '" data-action="speed" data-slow="0" aria-pressed="' + !slow + '">🐇 Normal</button>' +
      '<button class="pill' + (slow ? ' is-on' : '') + '" data-action="speed" data-slow="1" aria-pressed="' + slow + '">🐢 Slow</button></div>'
    );
  }

  function openVoiceSheet() {
    hush();
    openSheet('voice', 'Reading voice', voiceSheetHTML());
  }

  function refreshVoiceSheet() {
    if (sheetKind !== 'voice') return;
    var card = sheetEl.querySelector('.sheet-card');
    if (card) card.innerHTML = '<button class="sheet-close" data-action="close-sheet" aria-label="Close">✕</button>' + voiceSheetHTML();
  }

  function openWordSheet(word) {
    var info = SM.WORDS[word];
    if (!info) return;
    sheetWord = word;
    openSheet(
      'word',
      word,
      '<div class="word-art">' + info.emoji + '</div>' +
        '<h2 class="word-big">' + word + '</h2>' +
        '<div class="tags"><span class="tag">' + info.type + '</span><span class="word-vi">' + esc(info.vi) + '</span></div>' +
        '<button class="btn btn--sky" data-action="say-word">' + ICON.sound + '<span>Hear the word</span></button>' +
        '<div class="example"><span>' + esc(info.example) + '</span>' +
        '<button class="btn btn--paper btn--icon" data-action="say-example" aria-label="Hear the sentence">' + ICON.sound + '</button></div>'
    );
    SM.sfx.play('pop');
    SM.voice.speak([{ text: word, rate: 0.85 }, { text: info.example }]);
  }

  function showTip(chip, word) {
    var old = document.querySelector('.chip-tip');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var info = SM.WORDS[word];
    if (!info) return;
    var tip = document.createElement('span');
    tip.className = 'chip-tip';
    tip.textContent = info.emoji + ' ' + info.vi;
    chip.appendChild(tip);
    window.setTimeout(function () {
      if (tip.parentNode) tip.parentNode.removeChild(tip);
    }, 2600);
  }

  function go(to) {
    if (window.location.hash === to || (to === '#/' && !window.location.hash)) route();
    else window.location.hash = to;
  }

  var actions = {
    go: function (target) {
      SM.sfx.play('tap');
      go(target.getAttribute('data-to'));
    },
    'open-story': function (target) {
      SM.sfx.play('tap');
      go('#/story/' + target.getAttribute('data-story'));
    },
    replay: function (target) {
      go('#/story/' + target.getAttribute('data-story'));
    },
    sound: function () {
      var on = !SM.store.state().sound;
      SM.store.set({ sound: on });
      if (on) SM.sfx.play('pop');
      var buttons = document.querySelectorAll('[data-action="sound"]');
      for (var i = 0; i < buttons.length; i += 1) buttons[i].outerHTML = soundButton();
      toast(on ? 'Sound effects on' : 'Sound effects off');
    },
    voice: function () {
      SM.sfx.play('tap');
      openVoiceSheet();
    },
    'pick-voice': function (target) {
      SM.store.set({ voiceURI: target.getAttribute('data-uri') });
      refreshVoiceSheet();
      SM.voice.say('Hello! I will read the story for you.');
    },
    speed: function (target) {
      SM.store.set({ slow: target.getAttribute('data-slow') === '1' });
      refreshVoiceSheet();
      var slowButton = document.querySelector('[data-action="slow"]');
      if (slowButton) {
        slowButton.classList.toggle('is-on', SM.store.state().slow);
        slowButton.setAttribute('aria-pressed', String(SM.store.state().slow));
      }
      SM.voice.say('I will read like this.');
    },
    'close-sheet': function () {
      closeSheet(false);
    },
    word: function (target) {
      if (ear) return;
      hush();
      SM.sfx.play('pop');
      showTip(target, target.getAttribute('data-word'));
      SM.voice.speak([{ text: target.getAttribute('data-say'), rate: 0.85 }]);
    },
    read: function () {
      if (ear) return;
      if (reading) hush();
      else readTale(false);
    },
    slow: function (target) {
      var slow = !SM.store.state().slow;
      SM.store.set({ slow: slow });
      target.classList.toggle('is-on', slow);
      target.setAttribute('aria-pressed', String(slow));
      if (!ear) readTale(false);
    },
    'hear-phrase': function () {
      if (ear) return;
      hush();
      SM.voice.speak([{ text: phraseOf(scene.quest), rate: 0.85 }]);
    },
    mic: toggleMic,
    'mic-retry': function () {
      micTrouble = '';
      scene.micOff = false;
      scene.canRetry = false;
      scene.micNote = '';
      scene.note = '';
      renderQuest();
      toggleMic();
    },
    hint: function () {
      scene.showHint = !scene.showHint;
      SM.sfx.play('tap');
      renderQuest();
      if (scene.showHint && !ear) {
        hush();
        SM.voice.speak([{ text: modelOf(scene.quest), rate: 0.8 }]);
      }
    },
    'hear-hint': function () {
      if (ear) return;
      hush();
      SM.voice.speak([{ text: modelOf(scene.quest), rate: 0.8 }]);
    },
    'tap-open': function () {
      scene.showTap = !scene.showTap;
      SM.sfx.play('tap');
      renderQuest();
    },
    option: function (target) {
      var index = Number(target.getAttribute('data-index'));
      var option = scene.options[index];
      if (!option) return;
      if (ear) {
        ear.cancel();
        ear = null;
        scene.listening = false;
      }
      if (option.right) {
        win(true);
        return;
      }
      scene.nope[index] = true;
      scene.note = 'Not that one. Try another!';
      SM.sfx.play('nudge');
      renderQuest();
    },
    next: function (target) {
      goNext(target.getAttribute('data-to'));
    },
    finish: finishStory,
    filter: function (target) {
      chestFilter = target.getAttribute('data-filter');
      SM.sfx.play('tap');
      renderChest();
    },
    sticker: function (target) {
      openWordSheet(target.getAttribute('data-word'));
    },
    locked: function (target) {
      SM.sfx.play('nudge');
      target.classList.remove('is-nope');
      void target.offsetWidth;
      target.classList.add('is-nope');
      toast('Find me in ' + target.getAttribute('data-story') + '!');
    },
    'say-word': function () {
      SM.voice.speak([{ text: sheetWord, rate: 0.8 }]);
    },
    'say-example': function () {
      var info = SM.WORDS[sheetWord];
      if (info) SM.voice.speak([{ text: info.example }]);
    }
  };

  function route() {
    stopAll();
    closeSheet(true);
    var hash = window.location.hash || '#/';
    var match = hash.match(/^#\/story\/([\w-]+)/);
    if (match) openStory(match[1]);
    else if (hash.indexOf('#/chest') === 0) renderChest();
    else renderHome();
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (event) {
    touched = true;
    SM.voice.prime();
    var target = event.target.closest ? event.target.closest('[data-action]') : null;
    if (!target) {
      if (event.target === sheetEl && sheetKind !== 'finale') closeSheet(false);
      return;
    }
    var action = actions[target.getAttribute('data-action')];
    if (action) action(target, event);
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form.getAttribute || form.getAttribute('data-form') !== 'type') return;
    event.preventDefault();
    if (!scene || scene.phase !== 'ask') return;
    var typed = form.elements.typed.value;
    var verdict = SM.fuzzy.judge([typed], scene.quest);
    if (verdict.pass) {
      if (ear) {
        ear.cancel();
        ear = null;
      }
      win(verdict.perfect);
      return;
    }
    scene.note = verdict.empty ? 'Type the words, then press OK.' : 'Not yet. Look at the hint!';
    scene.showHint = !verdict.empty || scene.showHint;
    SM.sfx.play('nudge');
    renderQuest();
  });

  document.addEventListener('keydown', function (event) {
    touched = true;
    if (event.key !== 'Escape' || sheetEl.hidden) return;
    if (sheetKind === 'finale') go('#/');
    else closeSheet(false);
  });

  window.addEventListener('hashchange', route);
  SM.voice.onVoices(refreshVoiceSheet);
  route();
})();
