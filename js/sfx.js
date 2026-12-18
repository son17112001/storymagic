(function () {
  var SM = (window.SM = window.SM || {});
  var ctx = null;

  function audio() {
    var Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!ctx) ctx = new Ctor();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(ac, freq, start, length, type, volume, endFreq) {
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    var t0 = ac.currentTime + start;
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + length);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume || 0.16, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + length + 0.03);
  }

  function whoosh(ac, start, length) {
    var frames = Math.floor(ac.sampleRate * length);
    var buffer = ac.createBuffer(1, frames, ac.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
    var source = ac.createBufferSource();
    var filter = ac.createBiquadFilter();
    var gain = ac.createGain();
    var t0 = ac.currentTime + start;
    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(500, t0);
    filter.frequency.exponentialRampToValueAtTime(2600, t0 + length);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.12, t0 + length * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    source.start(t0);
  }

  var sounds = {
    tap: function (ac) {
      tone(ac, 540, 0, 0.07, 'triangle', 0.14);
    },
    pop: function (ac) {
      tone(ac, 420, 0, 0.1, 'sine', 0.18, 860);
    },
    page: function (ac) {
      whoosh(ac, 0, 0.28);
      tone(ac, 392, 0.12, 0.12, 'triangle', 0.08, 587);
    },
    micOn: function (ac) {
      tone(ac, 660, 0, 0.08, 'sine', 0.14);
      tone(ac, 880, 0.09, 0.1, 'sine', 0.14);
    },
    micOff: function (ac) {
      tone(ac, 880, 0, 0.08, 'sine', 0.1);
      tone(ac, 660, 0.09, 0.1, 'sine', 0.1);
    },
    success: function (ac) {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, i) {
        tone(ac, freq, i * 0.11, 0.2, 'triangle', 0.17);
      });
      tone(ac, 1318.5, 0.46, 0.5, 'sine', 0.13);
      tone(ac, 1568, 0.52, 0.55, 'sine', 0.09);
    },
    sticker: function (ac) {
      tone(ac, 360, 0, 0.1, 'sine', 0.18, 900);
      tone(ac, 1568, 0.1, 0.16, 'sine', 0.1);
      tone(ac, 2093, 0.18, 0.22, 'sine', 0.08);
    },
    unlock: function (ac) {
      tone(ac, 392, 0, 0.1, 'triangle', 0.14);
      tone(ac, 523.25, 0.1, 0.1, 'triangle', 0.14);
      tone(ac, 783.99, 0.2, 0.3, 'triangle', 0.16);
    },
    nudge: function (ac) {
      tone(ac, 494, 0, 0.16, 'sine', 0.09);
      tone(ac, 440, 0.17, 0.22, 'sine', 0.09);
    },
    badge: function (ac) {
      [523.25, 523.25, 523.25, 698.46, 880, 1046.5].forEach(function (freq, i) {
        tone(ac, freq, i * 0.13, i === 5 ? 0.6 : 0.14, 'triangle', 0.16);
      });
      tone(ac, 1318.5, 0.66, 0.6, 'sine', 0.1);
    }
  };

  SM.sfx = {
    play: function (name) {
      if (!SM.store.state().sound || !sounds[name]) return;
      try {
        var ac = audio();
        if (ac) sounds[name](ac);
      } catch (error) {
        return;
      }
    }
  };
})();
