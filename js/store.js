(function () {
  var SM = (window.SM = window.SM || {});
  var KEY = 'storymagic.v1';
  var memoryOnly = false;

  function blank() {
    return { v: 1, sound: true, voiceURI: '', slow: false, stickers: {}, runs: {} };
  }

  var state = blank();

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.v === 1) {
        state = Object.assign(blank(), parsed);
        state.stickers = state.stickers || {};
        state.runs = state.runs || {};
      }
    } catch (error) {
      memoryOnly = true;
    }
  }

  function save() {
    if (memoryOnly) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      memoryOnly = true;
    }
  }

  function run(storyId) {
    if (!state.runs[storyId]) {
      state.runs[storyId] = { at: '', trail: [], cleared: [], finished: 0 };
    }
    var current = state.runs[storyId];
    current.trail = current.trail || [];
    current.cleared = current.cleared || [];
    current.finished = current.finished || 0;
    return current;
  }

  function addStickers(words) {
    var fresh = [];
    words.forEach(function (word) {
      if (!state.stickers[word]) {
        state.stickers[word] = Date.now();
        fresh.push(word);
      }
    });
    if (fresh.length) save();
    return fresh;
  }

  load();

  SM.store = {
    state: function () {
      return state;
    },
    set: function (patch) {
      Object.assign(state, patch);
      save();
    },
    save: save,
    run: run,
    addStickers: addStickers,
    has: function (word) {
      return !!state.stickers[word];
    },
    stickerCount: function () {
      return Object.keys(state.stickers).length;
    }
  };
})();
