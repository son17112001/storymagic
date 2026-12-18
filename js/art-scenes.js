(function () {
  var SM = window.SM;
  var K = SM.kit;
  var C = K.C;
  var S = K.S;
  var THIN = K.THIN;
  var at = K.at;
  var scenes = {};

  function rainbow(cx, cy, r, w) {
    var out = '';
    [C.coral, C.peach, C.sun, C.mint, C.sky, C.lilac].forEach(function (color, i) {
      var rr = r - i * w;
      out += '<path d="M' + (cx - rr) + ' ' + cy + 'A' + rr + ' ' + rr + ' 0 0 1 ' + (cx + rr) + ' ' + cy + '" fill="none" stroke="' + color + '" stroke-width="' + (w + 1) + '"/>';
    });
    return out;
  }

  function starfield(seed, count, maxY) {
    var value = seed;
    function next() {
      value = (value * 9301 + 49297) % 233280;
      return value / 233280;
    }
    var small = [];
    var bright = [];
    for (var i = 0; i < count; i += 1) {
      var point = [Math.round(next() * 800), Math.round(next() * maxY), 1.5 + next() * 2.2];
      if (i % 5 === 0) bright.push([point[0], point[1], 7 + next() * 5]);
      else small.push(point);
    }
    return K.dots(small, '#fff') + K.twinkles(bright, C.sun);
  }

  function bunny() {
    return (
      '<ellipse cx="-11" cy="-56" rx="8" ry="25" transform="rotate(-10 -11 -56)" fill="#fff" ' + S + '/>' +
      '<ellipse cx="11" cy="-56" rx="8" ry="25" transform="rotate(10 11 -56)" fill="#fff" ' + S + '/>' +
      '<ellipse cx="0" cy="18" rx="27" ry="29" fill="#fff" ' + S + '/>' +
      '<circle cx="0" cy="-20" r="25" fill="#fff" ' + S + '/>' +
      '<circle cx="-9" cy="-24" r="3.6" fill="' + C.ink + '"/><circle cx="9" cy="-24" r="3.6" fill="' + C.ink + '"/>' +
      '<circle cx="-15" cy="-13" r="5" fill="' + C.pink + '" opacity=".7"/><circle cx="15" cy="-13" r="5" fill="' + C.pink + '" opacity=".7"/>' +
      '<path d="M-3 -16L3 -16L0 -12Z" fill="' + C.coral + '"/><path d="M-6 -8Q0 -3 6 -8" fill="none" ' + THIN + '/>'
    );
  }

  function chick() {
    return (
      '<path d="M-8 22L-10 36M8 22L10 36" ' + THIN + '/>' +
      '<circle r="25" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M-27 -3L-41 3L-27 9Z" fill="' + C.coral + '" ' + THIN + '/>' +
      '<circle cx="-11" cy="-7" r="3.6" fill="' + C.ink + '"/>' +
      '<path d="M4 2C16 -4 22 8 12 14Z" fill="' + C.sunDeep + '" ' + THIN + '/>'
    );
  }

  function starFlower(x, top, color, delay) {
    return (
      '<path d="M' + x + ' ' + (top + 14) + 'L' + x + ' 430" stroke="' + C.mintDeep + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M' + x + ' ' + (top + 70) + 'q22 -6 26 -24q-22 2 -26 24Z" fill="' + C.mintDeep + '"/>' +
      K.star(x, top, 26, color, 'a-sway', delay, true)
    );
  }

  function ringPlanet() {
    return (
      '<g transform="rotate(-18)"><ellipse rx="94" ry="26" fill="none" stroke="' + C.ink + '" stroke-width="18"/><ellipse rx="94" ry="26" fill="none" stroke="' + C.sun + '" stroke-width="10"/></g>' +
      '<circle r="54" fill="' + C.peach + '" ' + S + '/>' +
      '<path d="M-50 -14C-20 -4 20 -6 52 -18M-52 12C-18 24 24 22 50 8" fill="none" stroke="#F59B6B" stroke-width="9" stroke-linecap="round"/>' +
      '<g transform="rotate(-18)"><path d="M-94 0A94 26 0 0 0 94 0" fill="none" stroke="' + C.ink + '" stroke-width="18" stroke-linecap="round"/><path d="M-94 0A94 26 0 0 0 94 0" fill="none" stroke="' + C.sun + '" stroke-width="10" stroke-linecap="round"/></g>'
    );
  }

  function comet(face) {
    var looks = face
      ? '<circle cx="-12" cy="-6" r="5.5" fill="' + C.ink + '"/><circle cx="18" cy="2" r="5.5" fill="' + C.ink + '"/>' +
        '<circle cx="-24" cy="10" r="7" fill="' + C.pink + '" opacity=".7"/><circle cx="22" cy="22" r="7" fill="' + C.pink + '" opacity=".7"/>' +
        '<path d="M-8 14Q2 28 14 20" fill="none" ' + S + '/>'
      : '';
    return (
      '<path d="M-22 -46C-150 -74 -270 -116 -390 -176C-286 -84 -184 -22 -42 40Z" fill="' + C.sun + '"/>' +
      '<path d="M-26 -28C-124 -46 -214 -78 -304 -124C-224 -54 -134 -8 -38 24Z" fill="' + C.cream + '"/>' +
      '<circle r="50" fill="#BFEAFF" ' + S + '/>' +
      '<path d="M-30 -26L-12 -36M12 -34L30 -20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
      looks
    );
  }

  function countBubble(x, y, digit, color, delay) {
    return at(
      x,
      y,
      1,
      '<circle r="27" fill="' + color + '" ' + S + '/><text y="12" text-anchor="middle" font-size="34" font-weight="700" font-family="Fredoka, ui-rounded, sans-serif" fill="' + C.ink + '">' + digit + '</text>',
      'a-twinkle',
      delay
    );
  }

  scenes.meadow = function () {
    return (
      K.sky('meadow', '#BDE6FF', '#FFF6DA') +
      K.sun(672, 92, 44) +
      K.cloud(150, 96, 1) +
      K.cloud(430, 62, 0.7, false, -5) +
      '<path d="M0 318C140 250 330 262 470 316C600 276 720 268 800 296L800 450L0 450Z" fill="' + C.mintSoft + '"/>' +
      '<path d="M0 372C200 322 430 338 800 384L800 450L0 450Z" fill="' + C.mint + '"/>' +
      K.flower(90, 380, C.coral) +
      K.flower(152, 404, C.white, 0.6) +
      K.flower(470, 384, C.pink, 1.1) +
      K.flower(650, 396, C.coral, 0.3) +
      K.flower(730, 380, C.white, 0.9) +
      K.flower(560, 410, C.sky, 1.4) +
      '<path d="M614 16L560 146" stroke="' + C.sunDeep + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 18"/>' +
      at(540, 200, 1, '<circle r="68" fill="' + C.sun + '" opacity=".4"/>', 'a-glow') +
      at(540, 200, 1.1, K.key(), 'a-float') +
      K.twinkles([[468, 150, 12], [616, 180, 9], [590, 264, 8], [484, 254, 7]], C.sunDeep) +
      at(250, 306, 1.2, K.lumi('idle'), 'a-bob')
    );
  };

  scenes.paths = function () {
    return (
      K.sky('paths', '#CDEBFF', '#FFF3D6') +
      K.cloud(410, 70, 0.9) +
      rainbow(150, 306, 104, 13) +
      '<path d="M540 314C548 196 744 188 772 314Z" fill="#8C7BC8"/>' +
      '<path d="M616 312C616 244 694 244 694 312Z" fill="' + C.night + '"/>' +
      K.twinkles([[640, 288, 7], [670, 296, 5], [654, 270, 5]], C.lilac) +
      '<path d="M0 304C200 276 600 276 800 304L800 450L0 450Z" fill="' + C.mint + '"/>' +
      '<path d="M352 450C340 384 256 334 150 300L206 296C306 326 414 376 452 450Z" fill="#FFE9B8"/>' +
      '<path d="M352 450C388 384 520 336 624 308L684 310C586 338 476 384 452 450Z" fill="#FFE9B8"/>' +
      at(74, 252, 0.55, K.lollipop(C.pink), 'a-sway') +
      at(232, 262, 0.45, K.lollipop(C.sun), 'a-sway', 0.7) +
      at(402, 338, 1, '<rect x="-7" y="-78" width="14" height="118" rx="5" fill="#C98A3C" ' + S + '/><path d="M-8 -74L-72 -74L-92 -57L-72 -40L-8 -40Z" fill="' + C.coral + '" ' + S + '/><path d="M8 -34L72 -34L92 -17L72 0L8 0Z" fill="' + C.sky + '" ' + S + '/>') +
      at(402, 178, 1, '<circle r="58" fill="' + C.sun + '" opacity=".4"/>', 'a-glow') +
      at(402, 178, 0.95, K.key(), 'a-float') +
      at(214, 372, 0.95, K.lumi('idle'), 'a-bob')
    );
  };

  scenes.candy = function () {
    return (
      K.sky('candy', '#FFDDEA', '#FFF6DA') +
      K.sun(118, 104, 50, true) +
      rainbow(430, 470, 340, 24) +
      K.cloud(628, 122, 1.1, true, -3) +
      '<path d="M0 360C160 320 320 350 470 372C600 340 720 340 800 360L800 450L0 450Z" fill="#FFC4DA"/>' +
      '<path d="M0 404C220 372 520 392 800 410L800 450L0 450Z" fill="#FFAECB"/>' +
      at(664, 300, 1, K.lollipop(C.sky), 'a-sway') +
      at(738, 332, 0.8, K.lollipop(C.sun), 'a-sway', 0.8) +
      at(84, 330, 0.9, K.lollipop(C.mint), 'a-sway', 0.4) +
      at(180, 416, 1, K.candyDrop(C.sky)) +
      at(540, 422, 1, K.candyDrop(C.sun)) +
      at(440, 402, 0.8, K.candyDrop(C.mint)) +
      K.twinkles([[250, 150, 9], [500, 96, 8], [384, 212, 7], [566, 244, 9]], '#fff') +
      at(304, 318, 1.15, K.lumi('idle'), 'a-bob')
    );
  };

  scenes.cave = function () {
    return (
      '<rect width="800" height="450" fill="#2A1F55"/>' +
      '<path d="M70 450C40 250 180 70 400 70C620 70 760 250 730 450Z" fill="#3A2C72"/>' +
      '<path d="M0 0L800 0L800 60L760 30L720 96L680 28L630 74L590 24L540 110L500 30L450 64L410 20L360 90L320 28L270 70L230 24L180 100L140 30L90 66L50 22L0 70Z" fill="#1B1340"/>' +
      '<path d="M0 392C200 362 600 368 800 396L800 450L0 450Z" fill="#1B1340"/>' +
      at(596, 318, 1, '<circle r="136" fill="' + C.lilac + '" opacity=".3"/>', 'a-glow') +
      at(520, 374, 0.8, K.crystal(C.plum, '#C9B6FF')) +
      at(592, 352, 1.35, K.crystal()) +
      at(666, 374, 1, K.crystal('#9F86EE')) +
      at(714, 394, 0.6, K.crystal(C.plum, '#C9B6FF')) +
      at(118, 400, 0.7, K.crystal('#9F86EE')) +
      at(164, 410, 0.45, K.crystal()) +
      K.twinkles([[540, 250, 10], [644, 232, 12], [704, 300, 8], [470, 322, 7], [150, 332, 8], [598, 188, 6]], '#fff') +
      at(650, 138, 1, K.bat(), 'a-float') +
      at(272, 312, 1, '<circle r="124" fill="' + C.cream + '" opacity=".13"/>') +
      at(272, 316, 1.15, K.lumi('idle'), 'a-bob')
    );
  };

  scenes.door = function () {
    return (
      K.sky('door', '#FFD3BE', '#FFF3D6') +
      K.cloud(130, 70, 0.8) +
      '<path d="M0 214C60 170 120 196 180 176C250 150 300 190 360 166C420 132 480 120 540 112C620 120 700 150 800 196L800 450L0 450Z" fill="' + C.mintDeep + '"/>' +
      '<circle cx="90" cy="252" r="28" fill="' + C.mint + '" opacity=".45"/><circle cx="330" cy="236" r="34" fill="' + C.mint + '" opacity=".45"/><circle cx="716" cy="236" r="30" fill="' + C.mint + '" opacity=".45"/><circle cx="210" cy="300" r="22" fill="' + C.mint + '" opacity=".45"/>' +
      '<path d="M0 372C200 350 600 350 800 372L800 450L0 450Z" fill="' + C.mint + '"/>' +
      '<path d="M300 450C380 410 450 384 478 364L602 364C640 392 680 420 740 450Z" fill="#FFE9B8"/>' +
      at(
        540,
        366,
        1,
        '<path d="M-86 0L-86 -150A86 86 0 0 1 86 -150L86 0Z" fill="#EADBB4" ' + S + '/>' +
          '<path d="M-66 0L-66 -148A66 66 0 0 1 66 -148L66 0Z" fill="' + C.sky + '" ' + S + '/>' +
          '<path d="M0 -214L0 0" ' + THIN + '/>' +
          K.star(-34, -150, 14, C.sun, 'a-twinkle', 0, true) +
          K.star(34, -150, 14, C.sun, 'a-twinkle', 0.8, true) +
          K.star(-34, -56, 11, C.cream, 'a-twinkle', 1.3, true) +
          '<g class="a-glow"><circle cx="34" cy="-84" r="26" fill="' + C.sun + '" opacity=".7"/></g>' +
          '<circle cx="34" cy="-84" r="13" fill="' + C.sun + '" ' + S + '/><circle cx="34" cy="-87" r="3.6" fill="' + C.ink + '"/><rect x="32" y="-86" width="4" height="9" rx="2" fill="' + C.ink + '"/>'
      ) +
      at(366, 214, 1, '<circle r="56" fill="' + C.sun + '" opacity=".4"/>', 'a-glow') +
      at(366, 214, 1, K.key(), 'a-dance') +
      K.twinkles([[420, 160, 9], [310, 168, 8], [426, 262, 7]], '#fff') +
      at(214, 342, 1.15, K.lumi('idle'), 'a-bob')
    );
  };

  scenes.garden = function () {
    return (
      K.sky('garden', '#CFEBFF', '#FFFDF7') +
      K.bunting(20) +
      '<path d="M0 352C220 316 560 320 800 356L800 450L0 450Z" fill="' + C.mintSoft + '"/>' +
      starFlower(150, 250, C.coral, 0.5) +
      starFlower(600, 232, C.lilac, 1.2) +
      starFlower(712, 284, C.sun, 0.9) +
      '<path d="M0 400C240 374 560 378 800 404L800 450L0 450Z" fill="' + C.mint + '"/>' +
      starFlower(70, 310, C.sun, 0) +
      starFlower(244, 330, C.sky, 1.5) +
      K.twinkles([[300, 150, 11], [470, 120, 9], [520, 220, 8], [220, 190, 7], [680, 160, 9], [400, 190, 6]], C.sunDeep) +
      at(546, 368, 1, bunny(), 'a-bob', 0.3) +
      at(652, 392, 1, chick(), 'a-bob', 0.7) +
      at(372, 322, 1.2, K.lumi('cheer'), 'a-bob')
    );
  };

  scenes.beach = function () {
    var gull = '<path d="M-22 0Q-11 -14 0 0Q11 -14 22 0" fill="none" ' + THIN + '/>';
    return (
      K.sky('beach', '#BDE6FF', '#FFF6DA') +
      K.sun(120, 92, 42) +
      K.cloud(410, 70, 0.9) +
      K.cloud(690, 112, 0.6, false, -6) +
      at(566, 74, 1, gull, 'a-float') +
      at(628, 108, 0.7, gull, 'a-float', 1.2) +
      '<rect y="222" width="800" height="150" fill="' + C.sea + '"/>' +
      K.waves(232, '#6CC0F5') +
      K.waves(268, C.sea, -2) +
      at(566, 284, 1.15, K.boat(), 'a-bob') +
      K.waves(306, C.seaDeep, -1) +
      '<path d="M0 340C200 308 520 314 800 346L800 450L0 450Z" fill="' + C.sand + '"/>' +
      at(110, 410, 1, K.shell(C.peach)) +
      at(646, 408, 0.9, K.shell(C.pink)) +
      K.star(474, 416, 18, C.coral, '', 0, true) +
      at(262, 354, 1.2, K.coco(), 'a-bob')
    );
  };

  scenes.waves = function () {
    var ring = function (x, y) {
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="28" ry="7" fill="none" stroke="#fff" stroke-width="4" opacity=".85"/>';
    };
    return (
      K.sky('waves', '#CFEBFF', '#FFF6DA') +
      K.cloud(170, 72, 0.9) +
      K.cloud(610, 56, 0.7, false, -4) +
      '<rect y="206" width="800" height="244" fill="' + C.sea + '"/>' +
      K.waves(214, '#6CC0F5') +
      at(124, 226, 0.4, '<g transform="translate(-60 -86)" class="a-glow">' + K.spout() + '</g>' + K.whale(true), 'a-bob') +
      K.note(196, 170, '♪', C.ink) +
      K.note(236, 142, '♫', C.plum, 1) +
      at(690, 232, 0.5, K.turtle(), 'a-bob', 0.6) +
      K.waves(250, C.sea, -2) +
      ring(330, 292) +
      ring(440, 292) +
      ring(550, 292) +
      at(330, 252, 1.15, K.fish(C.coral), 'a-hop') +
      at(440, 240, 1.25, K.fish(C.sun), 'a-hop', 0.5) +
      at(550, 252, 1.15, K.fish(C.pink), 'a-hop', 1) +
      K.waves(306, C.seaDeep, -1) +
      at(180, 384, 1.15, K.cocoBoat(), 'a-bob') +
      K.waves(398, '#2F7CC0', -3)
    );
  };

  scenes.whale = function () {
    return (
      K.sky('whale', '#CFEBFF', '#FFF6DA') +
      K.sun(694, 86, 38) +
      K.cloud(170, 80, 1) +
      '<rect y="250" width="800" height="200" fill="' + C.sea + '"/>' +
      K.waves(258, '#6CC0F5') +
      at(360, 270, 1.25, '<g transform="translate(-60 -88)" class="a-glow">' + K.spout() + '</g>' + K.whale(), 'a-bob') +
      K.waves(322, C.sea, -2) +
      at(672, 356, 0.85, K.cocoBoat(), 'a-bob', 0.5) +
      K.waves(388, C.seaDeep, -1)
    );
  };

  scenes.turtle = function () {
    var weed = function (x, color) {
      return '<path d="M' + x + ' 456C' + x + ' 420 ' + (x - 22) + ' 410 ' + (x - 16) + ' 380M' + x + ' 456C' + (x + 4) + ' 414 ' + (x + 30) + ' 408 ' + (x + 24) + ' 376M' + x + ' 456L' + x + ' 392" fill="none" stroke="' + color + '" stroke-width="13" stroke-linecap="round"/>';
    };
    return (
      K.sky('turtle', '#CFEBFF', '#FFF6DA') +
      K.cloud(620, 74, 1) +
      K.cloud(250, 56, 0.6, false, -5) +
      '<rect y="236" width="800" height="214" fill="' + C.sea + '"/>' +
      K.waves(244, '#6CC0F5') +
      at(166, 318, 0.85, K.cocoBoat(), 'a-bob', 0.4) +
      at(498, 292, 1.5, K.turtle(), 'a-bob') +
      K.waves(346, C.sea, -2) +
      K.dots([[700, 326, 7], [726, 300, 5], [690, 362, 4]], '#fff') +
      K.waves(402, C.seaDeep, -1) +
      weed(64, C.coral) +
      weed(740, C.pink)
    );
  };

  scenes.island = function () {
    return (
      K.sky('island', '#BDE6FF', '#FFF1C9') +
      K.sun(664, 96, 42) +
      K.cloud(180, 80, 0.9) +
      '<rect y="250" width="800" height="200" fill="' + C.sea + '"/>' +
      K.waves(258, '#6CC0F5') +
      at(112, 332, 0.8, K.cocoBoat(), 'a-bob', 0.3) +
      K.waves(340, C.sea, -2) +
      '<path d="M214 398C270 286 566 280 640 398Z" fill="' + C.sand + '" ' + S + '/>' +
      at(492, 320, 1, K.palm()) +
      at(372, 340, 1, K.chest(false)) +
      K.twinkles([[318, 292, 9], [430, 280, 8], [372, 252, 7]], '#fff') +
      K.waves(388, C.seaDeep, -1)
    );
  };

  scenes.party = function () {
    return (
      K.sky('party', '#FFC4A0', '#FFF1C9') +
      '<circle cx="400" cy="238" r="80" fill="' + C.sun + '"/>' +
      '<rect y="238" width="800" height="100" fill="' + C.sea + '"/>' +
      K.waves(246, '#6CC0F5') +
      at(680, 262, 0.28, K.whale(true), 'a-bob') +
      K.waves(286, C.sea, -2) +
      '<path d="M0 324C220 298 560 300 800 328L800 450L0 450Z" fill="' + C.sand + '"/>' +
      K.bunting(16) +
      at(408, 360, 1.15, K.chest(true)) +
      at(236, 352, 1.15, K.coco(), 'a-dance') +
      at(596, 376, 0.62, K.turtle(), 'a-dance', 0.4) +
      at(118, 412, 0.9, K.shell(C.pink)) +
      at(508, 424, 0.8, K.shell(C.peach)) +
      at(712, 416, 1, K.shell('#fff')) +
      K.note(140, 236, '♪', C.ink) +
      K.note(318, 206, '♫', C.plum, 0.8) +
      K.note(528, 226, '♪', C.red, 1.4)
    );
  };

  scenes.night = function () {
    return (
      K.sky('night', '#1B1446', '#42348A') +
      starfield(7, 46, 300) +
      at(624, 126, 1, '<circle r="100" fill="' + C.cream + '" opacity=".14"/>') +
      at(624, 126, 1, K.moonFace(66, 'sad'), 'a-float') +
      '<path d="M0 372C180 292 440 300 800 384L800 450L0 450Z" fill="#2F7D70"/>' +
      '<path d="M0 422C240 390 560 398 800 426L800 450L0 450Z" fill="#256659"/>' +
      at(118, 338, 1, '<rect x="-46" y="-30" width="92" height="66" fill="#5A4AA0" ' + S + '/><path d="M-62 -30L0 -80L62 -30Z" fill="' + C.coral + '" ' + S + '/><g class="a-glow"><rect x="-26" y="-22" width="52" height="50" rx="8" fill="' + C.sun + '" opacity=".5"/></g><rect x="-16" y="-12" width="32" height="30" rx="4" fill="' + C.sun + '" ' + S + '/><path d="M0 -12L0 18M-16 3L16 3" ' + THIN + '/>') +
      at(368, 284, 1.15, K.zuzu('idle'), 'a-bob')
    );
  };

  scenes.launch = function () {
    var puff = function (x, y, r, delay) {
      return at(x, y, 1, '<circle r="' + r + '" fill="#fff"/>', 'a-puff', delay);
    };
    return (
      K.sky('launch', '#1B1446', '#4A3A8C') +
      starfield(21, 40, 280) +
      at(700, 78, 1, K.moonFace(32, 'sad')) +
      '<path d="M0 392C240 376 560 376 800 392L800 450L0 450Z" fill="#2F7D70"/>' +
      '<path d="M508 390L508 126M548 390L548 126M508 126L548 126M508 150L548 196M548 150L508 196M508 220L548 266M548 220L508 266M508 290L548 336M548 290L508 336" fill="none" stroke="#8C7BC8" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M508 214L446 214" stroke="#8C7BC8" stroke-width="8" stroke-linecap="round"/>' +
      at(400, 296, 1.2, K.rocket(false, false), 'a-rumble') +
      '<rect x="276" y="378" width="290" height="22" rx="9" fill="#8C7BC8" ' + S + '/>' +
      puff(330, 384, 30, 0) +
      puff(474, 386, 28, 0.5) +
      puff(402, 396, 36, 0.9) +
      puff(286, 398, 22, 1.3) +
      puff(524, 400, 24, 0.3) +
      countBubble(222, 176, '3', C.sun, 0) +
      countBubble(270, 116, '2', C.mint, 0.6) +
      countBubble(322, 60, '1', C.coral, 1.2) +
      at(150, 322, 1, K.zuzu('idle'), 'a-bob')
    );
  };

  scenes.space = function () {
    return (
      '<rect width="800" height="450" fill="#17103D"/>' +
      '<circle cx="640" cy="340" r="180" fill="' + C.plum + '" opacity=".28"/><circle cx="170" cy="120" r="150" fill="' + C.sky + '" opacity=".14"/>' +
      starfield(3, 70, 450) +
      at(150, 132, 0.66, ringPlanet(), 'a-bob', 0.5) +
      at(676, 150, 0.5, comet(false), 'a-bob', 1) +
      at(90, 430, 1, '<circle r="74" fill="' + C.sky + '" ' + S + '/><path d="M-40 -30C-20 -56 14 -50 10 -26C6 -6 -22 0 -40 -30Z" fill="' + C.mint + '"/><path d="M18 -8C34 -22 58 -10 52 12C40 26 20 16 18 -8Z" fill="' + C.mint + '"/>') +
      at(404, 236, 1.2, K.turn(24, K.rocket(true, true)), 'a-float')
    );
  };

  scenes.planet = function () {
    return (
      '<rect width="800" height="450" fill="#17103D"/>' +
      starfield(11, 50, 280) +
      '<path d="M-40 262C200 96 600 96 840 262" fill="none" stroke="' + C.sunDeep + '" stroke-width="26" opacity=".95"/>' +
      '<path d="M-40 300C200 150 600 150 840 300" fill="none" stroke="' + C.sun + '" stroke-width="12" opacity=".9"/>' +
      '<circle cx="400" cy="1100" r="800" fill="' + C.peach + '" ' + S + '/>' +
      '<ellipse cx="220" cy="388" rx="46" ry="12" fill="#F59B6B"/><ellipse cx="640" cy="402" rx="60" ry="14" fill="#F59B6B"/><ellipse cx="430" cy="420" rx="34" ry="9" fill="#F59B6B"/>' +
      at(130, 296, 0.75, K.turn(-8, K.rocket(false, false))) +
      at(304, 240, 1, K.zuzu('idle'), 'a-bob') +
      at(532, 268, 1.05, K.alien(), 'a-bob', 0.5) +
      K.twinkles([[600, 200, 8], [470, 196, 7]], '#fff')
    );
  };

  scenes.comet = function () {
    var streak = function (x, y, len, delay) {
      return at(x, y, 1, '<path d="M0 0L' + len + ' 0" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>', 'a-streak', delay);
    };
    return (
      '<rect width="800" height="450" fill="#17103D"/>' +
      '<circle cx="180" cy="340" r="170" fill="' + C.plum + '" opacity=".25"/>' +
      starfield(17, 44, 450) +
      '<g transform="rotate(24 400 225)">' +
      streak(620, 60, 70, 0) +
      streak(560, 150, 50, 0.4) +
      streak(660, 330, 80, 0.8) +
      streak(420, 400, 60, 0.2) +
      streak(240, 380, 46, 0.6) +
      '</g>' +
      at(480, 292, 1.1, comet(true) + '<g transform="translate(6 -104) scale(.85)">' + K.zuzu('idle') + '</g>', 'a-bob')
    );
  };

  scenes.moonland = function () {
    return (
      K.sky('moonland', '#17103D', '#3A2C72') +
      starfield(29, 46, 330) +
      at(112, 96, 1, '<circle r="44" fill="' + C.sky + '" ' + S + '/><path d="M-30 -10C-20 -32 6 -28 4 -10C2 4 -16 8 -30 -10Z" fill="' + C.mint + '"/><path d="M8 10C18 2 34 8 30 22C22 32 8 26 8 10Z" fill="' + C.mint + '"/>') +
      '<path d="M0 396C220 372 580 372 800 396L800 450L0 450Z" fill="#F1DC9E"/>' +
      '<ellipse cx="230" cy="424" rx="44" ry="10" fill="#E2C878"/><ellipse cx="690" cy="416" rx="54" ry="11" fill="#E2C878"/>' +
      at(118, 344, 0.6, K.turn(-6, K.rocket(false, false))) +
      at(548, 250, 1, '<circle r="176" fill="' + C.cream + '" opacity=".14"/>') +
      at(548, 250, 1, K.moonFace(140, 'happy'), 'a-bob', 0.4) +
      at(356, 312, 1.1, K.zuzu('hug'), 'a-bob') +
      at(404, 150, 1, K.heart(C.coral), 'a-float') +
      at(330, 110, 0.7, K.heart(C.pink), 'a-float', 1) +
      at(446, 92, 0.55, K.heart(C.coral), 'a-float', 1.8)
    );
  };

  var LABELS = {
    meadow: 'Lumi the dragon in a sunny meadow with a golden key',
    paths: 'A path that splits toward a candy rainbow and a crystal cave',
    candy: 'A candy rainbow under a yellow sun',
    cave: 'A dark cave full of glowing purple crystals',
    door: 'A big blue door in a green hedge',
    garden: 'A garden of stars with Lumi and new friends',
    beach: 'Coco the crab on the beach beside a red boat',
    waves: 'Three fish jumping near Coco’s boat',
    whale: 'A big blue whale blowing water',
    turtle: 'An old turtle with a green shell',
    island: 'A tiny island with a tall tree and a treasure box',
    party: 'Friends dancing on the sand around an open treasure box',
    night: 'Zuzu the robot looking at a sad moon',
    launch: 'A tall red rocket ready to launch',
    space: 'A rocket flying through bright stars',
    planet: 'A planet with orange rings and a little green alien',
    comet: 'Zuzu riding a fast comet',
    moonland: 'Zuzu hugging the happy moon'
  };

  SM.art = {
    scene: function (id) {
      var draw = scenes[id];
      return K.wrap(draw ? draw() : '', LABELS[id] || '');
    },
    lumi: function (mood) {
      return K.portrait(K.lumi(mood), '-86 -92 172 168', 'Lumi the dragon');
    },
    lumiHead: function () {
      return '<svg viewBox="-44 -88 88 96" aria-hidden="true">' + K.lumi('idle') + '</svg>';
    },
    ids: function () {
      return Object.keys(scenes);
    }
  };
})();
