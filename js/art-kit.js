(function () {
  var SM = (window.SM = window.SM || {});

  var C = {
    ink: '#3A2E5C',
    paper: '#FFFDF7',
    cream: '#FFF1C9',
    sand: '#FFE2A8',
    sun: '#FFC83D',
    sunDeep: '#F2A300',
    sky: '#58B8F0',
    skySoft: '#CFEBFF',
    sea: '#4FA9E8',
    seaDeep: '#3B8FD0',
    mint: '#6FD9B4',
    mintSoft: '#A9E8C8',
    mintDeep: '#3FB98F',
    coral: '#FF8266',
    red: '#F0553A',
    peach: '#FFB48A',
    pink: '#FF9EC0',
    lilac: '#B79CF2',
    plum: '#7E5BD0',
    night: '#1E1648',
    dusk: '#3A2C72',
    white: '#FFFFFF'
  };

  var S = 'stroke="' + C.ink + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  var THIN = 'stroke="' + C.ink + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

  function at(x, y, scale, inner, cls, delay, flip) {
    var s = scale == null ? 1 : scale;
    var body = cls
      ? '<g class="' + cls + '"' + (delay ? ' style="animation-delay:' + delay + 's"' : '') + '>' + inner + '</g>'
      : inner;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + body + '</g>';
  }

  function turn(deg, inner) {
    return '<g transform="rotate(' + deg + ')">' + inner + '</g>';
  }

  function sky(id, top, bottom) {
    return (
      '<defs><linearGradient id="sky-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + top +
      '"/><stop offset="1" stop-color="' + bottom + '"/></linearGradient></defs><rect width="800" height="450" fill="url(#sky-' + id + ')"/>'
    );
  }

  function starPath(r) {
    var d = '';
    for (var i = 0; i < 10; i += 1) {
      var radius = i % 2 ? r * 0.46 : r;
      var a = (Math.PI / 5) * i - Math.PI / 2;
      d += (i ? 'L' : 'M') + (Math.cos(a) * radius).toFixed(1) + ' ' + (Math.sin(a) * radius).toFixed(1);
    }
    return d + 'Z';
  }

  function star(x, y, r, fill, cls, delay, outlined) {
    return at(x, y, 1, '<path d="' + starPath(r) + '" fill="' + (fill || C.sun) + '"' + (outlined ? ' ' + THIN : '') + '/>', cls, delay);
  }

  function sparkle(x, y, r, fill, delay) {
    var d = 'M0 ' + -r + 'Q0 0 ' + r + ' 0Q0 0 0 ' + r + 'Q0 0 ' + -r + ' 0Q0 0 0 ' + -r + 'Z';
    return at(x, y, 1, '<path d="' + d + '" fill="' + (fill || C.white) + '"/>', 'a-twinkle', delay);
  }

  function twinkles(points, fill) {
    return points
      .map(function (p, i) {
        return sparkle(p[0], p[1], p[2], fill, ((i * 0.37) % 2).toFixed(2));
      })
      .join('');
  }

  function dots(points, fill) {
    return points
      .map(function (p, i) {
        return at(p[0], p[1], 1, '<circle r="' + p[2] + '" fill="' + (fill || C.white) + '"/>', 'a-twinkle', ((i * 0.53) % 2.2).toFixed(2));
      })
      .join('');
  }

  function sun(x, y, r, face) {
    var rays = '';
    for (var i = 0; i < 12; i += 1) {
      rays += '<rect x="-6" y="' + (-r - 34) + '" width="12" height="22" rx="6" fill="' + C.sun + '" transform="rotate(' + i * 30 + ')"/>';
    }
    var looks = face
      ? '<circle cx="' + -r * 0.34 + '" cy="' + -r * 0.1 + '" r="4.5" fill="' + C.ink + '"/><circle cx="' + r * 0.34 + '" cy="' + -r * 0.1 +
        '" r="4.5" fill="' + C.ink + '"/><path d="M' + -r * 0.3 + ' ' + r * 0.24 + 'Q0 ' + r * 0.56 + ' ' + r * 0.3 + ' ' + r * 0.24 +
        '" fill="none" ' + THIN + '/><circle cx="' + -r * 0.56 + '" cy="' + r * 0.2 + '" r="6" fill="' + C.coral + '" opacity=".5"/><circle cx="' +
        r * 0.56 + '" cy="' + r * 0.2 + '" r="6" fill="' + C.coral + '" opacity=".5"/>'
      : '';
    return at(x, y, 1, '<g class="a-spin">' + rays + '</g><circle r="' + r + '" fill="' + C.sun + '" ' + S + '/>' + looks);
  }

  function cloud(x, y, s, face, delay) {
    var looks = face
      ? '<circle cx="-12" cy="-2" r="4" fill="' + C.ink + '"/><circle cx="20" cy="-2" r="4" fill="' + C.ink +
        '"/><path d="M-4 8Q4 17 12 8" fill="none" ' + THIN + '/><circle cx="-24" cy="8" r="6" fill="' + C.pink +
        '" opacity=".6"/><circle cx="32" cy="8" r="6" fill="' + C.pink + '" opacity=".6"/>'
      : '';
    return at(
      x,
      y,
      s,
      '<g fill="#fff"><ellipse cx="2" cy="12" rx="64" ry="22"/><circle cx="-28" cy="-2" r="26"/><circle cx="8" cy="-16" r="32"/><circle cx="40" cy="2" r="22"/></g>' + looks,
      'a-drift',
      delay
    );
  }

  function flower(x, y, color, delay) {
    var petals = '';
    for (var i = 0; i < 5; i += 1) petals += '<circle cx="0" cy="-9" r="7" fill="' + color + '" transform="rotate(' + i * 72 + ')"/>';
    return at(
      x,
      y,
      1,
      '<path d="M0 0L0 30" stroke="' + C.mintDeep + '" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 -4)">' + petals + '<circle r="5" fill="' + C.sun + '"/></g>',
      'a-sway',
      delay
    );
  }

  function lumi(mood) {
    var cheer = mood === 'cheer';
    var arms = cheer
      ? '<ellipse cx="-40" cy="-2" rx="8" ry="16" transform="rotate(-38 -40 -2)" fill="' + C.mint + '" ' + S + '/><ellipse cx="40" cy="-2" rx="8" ry="16" transform="rotate(38 40 -2)" fill="' + C.mint + '" ' + S + '/>'
      : '<ellipse cx="-35" cy="20" rx="8" ry="15" transform="rotate(22 -35 20)" fill="' + C.mint + '" ' + S + '/><ellipse cx="35" cy="20" rx="8" ry="15" transform="rotate(-22 35 20)" fill="' + C.mint + '" ' + S + '/>';
    var mouth = cheer
      ? '<path d="M-10 -22Q0 -6 10 -22Z" fill="' + C.red + '" ' + THIN + '/>'
      : '<path d="M-9 -20Q0 -11 9 -20" fill="none" stroke="' + C.ink + '" stroke-width="3.5" stroke-linecap="round"/>';
    return (
      '<path d="M26 46C62 56 78 26 60 6" fill="none" stroke="' + C.ink + '" stroke-width="19" stroke-linecap="round"/>' +
      '<path d="M26 46C62 56 78 26 60 6" fill="none" stroke="' + C.mint + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M52 4L60 -16L72 6Z" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M-30 4C-64 -22 -70 16 -34 26Z" fill="' + C.coral + '" ' + S + '/>' +
      '<path d="M30 4C64 -22 70 16 34 26Z" fill="' + C.coral + '" ' + S + '/>' +
      '<ellipse cx="-17" cy="61" rx="15" ry="8" fill="' + C.mintDeep + '" ' + S + '/>' +
      '<ellipse cx="17" cy="61" rx="15" ry="8" fill="' + C.mintDeep + '" ' + S + '/>' +
      '<ellipse cx="0" cy="22" rx="36" ry="40" fill="' + C.mint + '" ' + S + '/>' +
      '<ellipse cx="0" cy="31" rx="21" ry="25" fill="' + C.cream + '"/>' +
      arms +
      '<path d="M-27 -60L-32 -82L-12 -70Z" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M27 -60L32 -82L12 -70Z" fill="' + C.sun + '" ' + S + '/>' +
      '<circle cx="0" cy="-36" r="37" fill="' + C.mint + '" ' + S + '/>' +
      '<ellipse cx="0" cy="-23" rx="21" ry="13" fill="#A6EBD2"/>' +
      '<ellipse cx="-15" cy="-43" rx="6" ry="8.5" fill="' + C.ink + '"/><circle cx="-13" cy="-46" r="2.6" fill="#fff"/>' +
      '<ellipse cx="15" cy="-43" rx="6" ry="8.5" fill="' + C.ink + '"/><circle cx="17" cy="-46" r="2.6" fill="#fff"/>' +
      '<circle cx="-27" cy="-27" r="6.5" fill="' + C.coral + '" opacity=".6"/><circle cx="27" cy="-27" r="6.5" fill="' + C.coral + '" opacity=".6"/>' +
      '<circle cx="-5" cy="-28" r="1.8" fill="' + C.ink + '"/><circle cx="5" cy="-28" r="1.8" fill="' + C.ink + '"/>' +
      mouth
    );
  }

  function coco() {
    var legs = '';
    [-1, 1].forEach(function (side) {
      [0, 1, 2].forEach(function (i) {
        legs += '<path d="M' + side * (34 + i * 6) + ' ' + (24 + i * 4) + 'L' + side * (58 + i * 5) + ' ' + (44 + i * 2) +
          '" stroke="' + C.ink + '" stroke-width="7" stroke-linecap="round"/>';
      });
    });
    function claw(side) {
      return (
        '<path d="M' + side * 44 + ' 0C' + side * 62 + ' -6 ' + side * 68 + ' -18 ' + side * 66 + ' -30" fill="none" stroke="' + C.ink + '" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M' + side * 44 + ' 0C' + side * 62 + ' -6 ' + side * 68 + ' -18 ' + side * 66 + ' -30" fill="none" stroke="' + C.coral + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="' + side * 68 + '" cy="-44" r="19" fill="' + C.coral + '" ' + S + '/>' +
        '<path d="M' + side * 68 + ' -44L' + side * 62 + ' -66L' + side * 80 + ' -60Z" fill="' + C.ink + '"/>'
      );
    }
    return (
      legs +
      claw(-1) +
      claw(1) +
      '<path d="M-16 -18L-19 -44" stroke="' + C.ink + '" stroke-width="6" stroke-linecap="round"/><path d="M16 -18L19 -44" stroke="' + C.ink + '" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="12" rx="52" ry="36" fill="' + C.coral + '" ' + S + '/>' +
      '<ellipse cx="0" cy="26" rx="34" ry="15" fill="#FFA890"/>' +
      '<circle cx="-19" cy="-50" r="12" fill="#fff" ' + S + '/><circle cx="-17" cy="-50" r="5.5" fill="' + C.ink + '"/>' +
      '<circle cx="19" cy="-50" r="12" fill="#fff" ' + S + '/><circle cx="21" cy="-50" r="5.5" fill="' + C.ink + '"/>' +
      '<circle cx="-30" cy="8" r="7" fill="' + C.red + '" opacity=".45"/><circle cx="30" cy="8" r="7" fill="' + C.red + '" opacity=".45"/>' +
      '<path d="M-12 8Q0 22 12 8" fill="none" stroke="' + C.ink + '" stroke-width="4" stroke-linecap="round"/>'
    );
  }

  function zuzu(mood) {
    var hug = mood === 'hug';
    var arms = hug
      ? '<path d="M30 -2C48 -8 58 -4 66 6" fill="none" stroke="' + C.ink + '" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="8" r="8" fill="' + C.sun + '" ' + S + '/>' +
        '<path d="M-30 -2C-46 2 -50 14 -50 26" fill="none" stroke="' + C.ink + '" stroke-width="10" stroke-linecap="round"/><circle cx="-50" cy="30" r="8" fill="' + C.sun + '" ' + S + '/>'
      : '<path d="M30 -2C46 2 50 14 50 26" fill="none" stroke="' + C.ink + '" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="30" r="8" fill="' + C.sun + '" ' + S + '/>' +
        '<path d="M-30 -2C-48 -8 -56 -22 -56 -34" fill="none" stroke="' + C.ink + '" stroke-width="10" stroke-linecap="round"/><circle cx="-56" cy="-38" r="8" fill="' + C.sun + '" ' + S + '/>';
    return (
      '<path d="M0 -78L0 -96" stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="a-glow"><circle cx="0" cy="-102" r="14" fill="' + C.sun + '" opacity=".45"/></g><circle cx="0" cy="-102" r="8" fill="' + C.sun + '" ' + S + '/>' +
      '<rect x="-23" y="44" width="16" height="20" rx="6" fill="' + C.sky + '" ' + S + '/><rect x="7" y="44" width="16" height="20" rx="6" fill="' + C.sky + '" ' + S + '/>' +
      '<ellipse cx="-17" cy="66" rx="15" ry="7" fill="' + C.ink + '"/><ellipse cx="17" cy="66" rx="15" ry="7" fill="' + C.ink + '"/>' +
      arms +
      '<rect x="-9" y="-24" width="18" height="12" fill="' + C.ink + '"/>' +
      '<rect x="-33" y="-14" width="66" height="60" rx="17" fill="#EAF6FF" ' + S + '/>' +
      '<g class="a-glow"><circle cx="0" cy="14" r="16" fill="' + C.coral + '" opacity=".35"/></g>' +
      '<path d="M0 22C-14 12 -10 2 0 8C10 2 14 12 0 22Z" fill="' + C.coral + '" ' + THIN + '/>' +
      '<rect x="-49" y="-60" width="12" height="22" rx="5" fill="' + C.coral + '" ' + S + '/><rect x="37" y="-60" width="12" height="22" rx="5" fill="' + C.coral + '" ' + S + '/>' +
      '<rect x="-40" y="-80" width="80" height="60" rx="20" fill="' + C.sky + '" ' + S + '/>' +
      '<rect x="-29" y="-70" width="58" height="38" rx="13" fill="' + C.night + '"/>' +
      '<circle cx="-12" cy="-54" r="6.5" fill="' + C.mint + '"/><circle cx="12" cy="-54" r="6.5" fill="' + C.mint + '"/>' +
      '<path d="M-9 -43Q0 -36 9 -43" fill="none" stroke="' + C.mint + '" stroke-width="3.5" stroke-linecap="round"/>'
    );
  }

  function key() {
    return (
      '<g transform="rotate(-35)">' +
      '<rect x="14" y="-6" width="52" height="12" rx="4" fill="' + C.sun + '" ' + S + '/>' +
      '<rect x="44" y="4" width="9" height="15" rx="2" fill="' + C.sun + '" ' + S + '/><rect x="58" y="4" width="8" height="11" rx="2" fill="' + C.sun + '" ' + S + '/>' +
      '<circle cx="0" cy="0" r="22" fill="' + C.sun + '" ' + S + '/><circle cx="0" cy="0" r="9" fill="' + C.paper + '" ' + THIN + '/>' +
      '</g>'
    );
  }

  function fish(fill) {
    return (
      '<path d="M18 0L38 -13L34 0L38 13Z" fill="' + (fill || C.coral) + '" ' + THIN + '/>' +
      '<ellipse cx="0" cy="0" rx="22" ry="13" fill="' + (fill || C.coral) + '" ' + THIN + '/>' +
      '<circle cx="-10" cy="-3" r="3" fill="' + C.ink + '"/><path d="M0 -6Q6 0 0 6" fill="none" stroke="' + C.ink + '" stroke-width="2.5" stroke-linecap="round"/>'
    );
  }

  function whale(far) {
    var body = far ? '#3E78C2' : '#5FB4EC';
    var fin = far ? '#2F62A8' : '#4C9FDD';
    return (
      '<path d="M138 -40C132 -78 170 -96 184 -80C172 -70 166 -56 168 -40C182 -52 204 -50 206 -34C190 -30 172 -22 160 -8Z" fill="' + fin + '" ' + S + '/>' +
      '<path d="M-156 14C-156 -74 -40 -98 56 -66C104 -50 128 -28 160 -22C166 8 150 40 112 54C40 82 -156 92 -156 14Z" fill="' + body + '" ' + S + '/>' +
      '<path d="M-150 34C-96 78 36 76 118 46C40 64 -86 64 -150 34Z" fill="' + C.skySoft + '"/>' +
      '<path d="M-20 46C-10 74 20 82 40 70C24 62 14 54 10 44Z" fill="' + fin + '" ' + S + '/>' +
      '<circle cx="-100" cy="-4" r="8" fill="' + C.ink + '"/><circle cx="-97" cy="-7" r="3" fill="#fff"/>' +
      '<circle cx="-118" cy="16" r="9" fill="' + C.pink + '" opacity=".6"/>' +
      '<path d="M-142 20Q-116 40 -88 26" fill="none" stroke="' + C.ink + '" stroke-width="4" stroke-linecap="round"/>'
    );
  }

  function spout() {
    return (
      '<path d="M0 0C-4 -30 -28 -40 -34 -22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M0 0C4 -30 28 -40 34 -22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M0 0L0 -44" stroke="#fff" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="-40" cy="-6" r="5" fill="#fff"/><circle cx="40" cy="-6" r="5" fill="#fff"/><circle cx="0" cy="-58" r="6" fill="#fff"/>'
    );
  }

  function turtle() {
    return (
      '<path d="M-74 22L-96 34L-70 34Z" fill="#9BE08C" ' + S + '/>' +
      '<ellipse cx="-44" cy="34" rx="18" ry="11" fill="#9BE08C" ' + S + '/><ellipse cx="38" cy="34" rx="18" ry="11" fill="#9BE08C" ' + S + '/>' +
      '<ellipse cx="92" cy="4" rx="27" ry="23" fill="#9BE08C" ' + S + '/>' +
      '<circle cx="100" cy="-2" r="5" fill="' + C.ink + '"/><circle cx="102" cy="-4" r="1.8" fill="#fff"/>' +
      '<circle cx="86" cy="12" r="6" fill="' + C.pink + '" opacity=".7"/>' +
      '<path d="M98 12Q106 18 112 10" fill="none" stroke="' + C.ink + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M-76 26C-76 -66 72 -66 72 26Z" fill="' + C.mintDeep + '" ' + S + '/>' +
      '<path d="M-22 -38L18 -38L34 -8L0 14L-36 -8Z" fill="' + C.mint + '" ' + THIN + '/>' +
      '<path d="M-22 -38L-40 -30M18 -38L38 -28M34 -8L66 0M-36 -8L-70 0M0 14L0 26" fill="none" ' + THIN + '/>'
    );
  }

  function bat() {
    return (
      '<path d="M-14 -4C-40 -30 -70 -22 -78 4C-64 -4 -56 0 -50 12C-42 2 -32 4 -26 14Z" fill="' + C.plum + '" ' + S + '/>' +
      '<path d="M14 -4C40 -30 70 -22 78 4C64 -4 56 0 50 12C42 2 32 4 26 14Z" fill="' + C.plum + '" ' + S + '/>' +
      '<path d="M-16 -22L-20 -44L-4 -30Z" fill="' + C.plum + '" ' + S + '/><path d="M16 -22L20 -44L4 -30Z" fill="' + C.plum + '" ' + S + '/>' +
      '<ellipse cx="0" cy="0" rx="22" ry="26" fill="' + C.lilac + '" ' + S + '/>' +
      '<path d="M-13 -6Q-8 -1 -3 -6" fill="none" ' + THIN + '/><path d="M3 -6Q8 -1 13 -6" fill="none" ' + THIN + '/>' +
      '<path d="M-6 8Q0 13 6 8" fill="none" ' + THIN + '/>' +
      '<circle cx="-13" cy="5" r="4" fill="' + C.pink + '" opacity=".7"/><circle cx="13" cy="5" r="4" fill="' + C.pink + '" opacity=".7"/>'
    );
  }

  function alien() {
    return (
      '<path d="M0 -44L0 -64" stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-68" r="7" fill="' + C.pink + '" ' + S + '/>' +
      '<path d="M26 4C44 -6 50 -22 46 -36" fill="none" stroke="' + C.ink + '" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M26 4C44 -6 50 -22 46 -36" fill="none" stroke="#8BE07A" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="-12" cy="40" rx="11" ry="7" fill="#5FC251" ' + S + '/><ellipse cx="12" cy="40" rx="11" ry="7" fill="#5FC251" ' + S + '/>' +
      '<path d="M-30 6C-30 -56 30 -56 30 6C30 34 18 40 0 40C-18 40 -30 34 -30 6Z" fill="#8BE07A" ' + S + '/>' +
      '<ellipse cx="-11" cy="-12" rx="9" ry="12" fill="#fff" ' + THIN + '/><ellipse cx="11" cy="-12" rx="9" ry="12" fill="#fff" ' + THIN + '/>' +
      '<circle cx="-9" cy="-10" r="4.5" fill="' + C.ink + '"/><circle cx="13" cy="-10" r="4.5" fill="' + C.ink + '"/>' +
      '<path d="M-8 12Q0 21 8 12" fill="none" ' + THIN + '/>'
    );
  }

  function moonFace(r, mood) {
    var sad = mood === 'sad';
    var eyes = sad
      ? '<circle cx="' + -r * 0.3 + '" cy="' + -r * 0.1 + '" r="' + r * 0.07 + '" fill="' + C.ink + '"/><circle cx="' + r * 0.3 + '" cy="' + -r * 0.1 + '" r="' + r * 0.07 + '" fill="' + C.ink + '"/>' +
        '<path d="M' + -r * 0.46 + ' ' + -r * 0.3 + 'L' + -r * 0.2 + ' ' + -r * 0.36 + 'M' + r * 0.46 + ' ' + -r * 0.3 + 'L' + r * 0.2 + ' ' + -r * 0.36 + '" ' + THIN + '/>'
      : '<path d="M' + -r * 0.42 + ' ' + -r * 0.1 + 'Q' + -r * 0.3 + ' ' + -r * 0.26 + ' ' + -r * 0.18 + ' ' + -r * 0.1 + '" fill="none" ' + S + '/>' +
        '<path d="M' + r * 0.18 + ' ' + -r * 0.1 + 'Q' + r * 0.3 + ' ' + -r * 0.26 + ' ' + r * 0.42 + ' ' + -r * 0.1 + '" fill="none" ' + S + '/>';
    var mouth = sad
      ? '<path d="M' + -r * 0.2 + ' ' + r * 0.36 + 'Q0 ' + r * 0.2 + ' ' + r * 0.2 + ' ' + r * 0.36 + '" fill="none" ' + S + '/>'
      : '<path d="M' + -r * 0.26 + ' ' + r * 0.16 + 'Q0 ' + r * 0.5 + ' ' + r * 0.26 + ' ' + r * 0.16 + 'Z" fill="' + C.coral + '" ' + S + '/>';
    var tear = sad
      ? '<g class="a-glow"><path d="M' + -r * 0.3 + ' ' + r * 0.06 + 'q' + -r * 0.08 + ' ' + r * 0.16 + ' 0 ' + r * 0.2 + 'q' + r * 0.08 + ' ' + -r * 0.04 + ' 0 ' + -r * 0.2 + 'Z" fill="' + C.sky + '"/></g>'
      : '';
    return (
      '<circle r="' + r + '" fill="' + C.cream + '" ' + S + '/>' +
      '<circle cx="' + r * 0.52 + '" cy="' + -r * 0.5 + '" r="' + r * 0.14 + '" fill="#F1DC9E"/>' +
      '<circle cx="' + -r * 0.6 + '" cy="' + r * 0.42 + '" r="' + r * 0.11 + '" fill="#F1DC9E"/>' +
      '<circle cx="' + r * 0.62 + '" cy="' + r * 0.3 + '" r="' + r * 0.08 + '" fill="#F1DC9E"/>' +
      '<circle cx="' + -r * 0.5 + '" cy="' + r * 0.14 + '" r="' + r * 0.1 + '" fill="' + C.pink + '" opacity=".55"/>' +
      '<circle cx="' + r * 0.5 + '" cy="' + r * 0.14 + '" r="' + r * 0.1 + '" fill="' + C.pink + '" opacity=".55"/>' +
      eyes +
      mouth +
      tear
    );
  }

  function rocket(flame, pilot) {
    var fire = flame
      ? '<g class="a-flame"><path d="M-16 62C-20 92 -6 104 0 124C6 104 20 92 16 62Z" fill="' + C.sun + '" ' + S + '/><path d="M-7 64C-9 80 -3 88 0 98C3 88 9 80 7 64Z" fill="' + C.red + '"/></g>'
      : '';
    var seat = pilot
      ? '<rect x="-9" y="-34" width="18" height="15" rx="5" fill="' + C.sky + '"/><circle cx="-4" cy="-27" r="2" fill="' + C.night + '"/><circle cx="4" cy="-27" r="2" fill="' + C.night + '"/>'
      : '';
    return (
      fire +
      '<path d="M-28 22L-56 66L-26 54Z" fill="' + C.sun + '" ' + S + '/><path d="M28 22L56 66L26 54Z" fill="' + C.sun + '" ' + S + '/>' +
      '<rect x="-18" y="50" width="36" height="14" rx="4" fill="' + C.ink + '"/>' +
      '<path d="M0 -96C36 -64 38 -4 28 54L-28 54C-38 -4 -36 -64 0 -96Z" fill="' + C.red + '" ' + S + '/>' +
      '<path d="M-21 -66C-10 -72 10 -72 21 -66C14 -82 6 -90 0 -96C-6 -90 -14 -82 -21 -66Z" fill="#fff" opacity=".9"/>' +
      '<circle cx="0" cy="-26" r="17" fill="' + C.skySoft + '" ' + S + '/>' +
      seat +
      '<path d="M-29 26L29 26" stroke="' + C.ink + '" stroke-width="4"/>'
    );
  }

  function boat(passenger) {
    return (
      '<path d="M2 -6L2 -92" stroke="' + C.ink + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M8 -88L8 -14L62 -14Z" fill="#fff" ' + S + '/>' +
      '<path d="M-4 -80L-4 -14L-40 -14Z" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M2 -92L24 -100L2 -106Z" fill="' + C.coral + '" ' + S + '/>' +
      (passenger || '') +
      '<path d="M-70 -6L70 -6L52 30L-52 30Z" fill="' + C.red + '" ' + S + '/>' +
      '<path d="M-64 6L64 6" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>'
    );
  }

  function cocoBoat() {
    return boat('<g transform="translate(-34 -22) scale(.46)">' + coco() + '</g>');
  }

  function palm() {
    var leaves = '';
    [-150, -110, -70, -30, 10].forEach(function (deg, i) {
      leaves += '<path d="M0 0C30 -26 74 -22 96 4C66 -4 34 2 0 0Z" fill="' + (i % 2 ? C.mint : C.mintDeep) + '" ' + S + ' transform="rotate(' + deg + ')"/>';
    });
    return (
      '<path d="M0 0C-10 -50 -4 -110 14 -160" fill="none" stroke="' + C.ink + '" stroke-width="24" stroke-linecap="round"/>' +
      '<path d="M0 0C-10 -50 -4 -110 14 -160" fill="none" stroke="#C98A3C" stroke-width="16" stroke-linecap="round"/>' +
      '<g transform="translate(14 -164)"><g class="a-sway">' + leaves + '<circle cx="-8" cy="8" r="9" fill="#8A5A22" ' + THIN + '/><circle cx="10" cy="10" r="9" fill="#8A5A22" ' + THIN + '/></g></g>'
    );
  }

  function chest(open) {
    var lid = open
      ? '<path d="M-52 -18C-60 -58 -30 -76 4 -66L44 -52L52 -18Z" fill="#A86B25" ' + S + ' transform="rotate(-28 -52 -18)"/>' +
        '<g class="a-glow"><ellipse cx="0" cy="-22" rx="62" ry="26" fill="' + C.sun + '" opacity=".55"/></g>' +
        '<path d="M-30 -18a12 12 0 0 1 24 0Z" fill="' + C.peach + '" ' + THIN + '/><path d="M-4 -18a14 14 0 0 1 28 0Z" fill="#fff" ' + THIN + '/><path d="M22 -18a10 10 0 0 1 20 0Z" fill="' + C.pink + '" ' + THIN + '/>'
      : '<path d="M-52 -18C-52 -58 52 -58 52 -18Z" fill="#A86B25" ' + S + '/><path d="M-10 -47L10 -47L10 -18L-10 -18Z" fill="' + C.sun + '" ' + THIN + '/>';
    return (
      lid +
      '<rect x="-52" y="-18" width="104" height="54" rx="6" fill="#C98A3C" ' + S + '/>' +
      '<rect x="-10" y="-18" width="20" height="54" fill="' + C.sun + '" ' + THIN + '/>' +
      (open ? '' : '<g class="a-glow"><circle cx="0" cy="-12" r="22" fill="' + C.sun + '" opacity=".5"/></g><circle cx="0" cy="-12" r="11" fill="' + C.sun + '" ' + S + '/><rect x="-2" y="-14" width="4" height="8" rx="2" fill="' + C.ink + '"/>')
    );
  }

  function crystal(fill, light) {
    return (
      '<path d="M0 -64L24 -36L17 30L-17 30L-24 -36Z" fill="' + (fill || C.lilac) + '" ' + S + '/>' +
      '<path d="M0 -64L0 30M-24 -36L0 -22L24 -36" fill="none" ' + THIN + '/>' +
      '<path d="M-17 -34L-5 -27L-7 18L-13 18Z" fill="' + (light || '#E2D4FF') + '" opacity=".8"/>'
    );
  }

  function lollipop(color) {
    return (
      '<path d="M0 0L0 76" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M0 0L0 76" stroke="' + C.ink + '" stroke-width="3" stroke-linecap="round" opacity=".25"/>' +
      '<circle r="30" fill="' + (color || C.pink) + '" ' + S + '/>' +
      '<path d="M0 0C10 -4 16 6 8 14C-4 24 -22 12 -18 -6C-14 -24 12 -28 24 -10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
    );
  }

  function candyDrop(color) {
    return (
      '<path d="M-14 0L-30 -11L-30 11Z" fill="' + color + '" ' + THIN + '/><path d="M14 0L30 -11L30 11Z" fill="' + color + '" ' + THIN + '/>' +
      '<ellipse rx="17" ry="12" fill="' + color + '" ' + THIN + '/><path d="M-6 -11L-6 11M5 -11L5 11" stroke="#fff" stroke-width="4"/>'
    );
  }

  function shell(color) {
    return (
      '<path d="M0 14C-26 14 -30 -18 0 -22C30 -18 26 14 0 14Z" fill="' + (color || C.peach) + '" ' + THIN + '/>' +
      '<path d="M0 12L-14 -12M0 12L0 -20M0 12L14 -12" fill="none" ' + THIN + '/>'
    );
  }

  function heart(color) {
    return '<path d="M0 14C-26 -4 -16 -24 0 -10C16 -24 26 -4 0 14Z" fill="' + (color || C.coral) + '" ' + THIN + '/>';
  }

  function note(x, y, char, color, delay) {
    return at(x, y, 1, '<text font-size="38" font-weight="700" fill="' + color + '" text-anchor="middle">' + char + '</text>', 'a-float', delay);
  }

  function waves(y, fill, delay) {
    var d = 'M-80 ' + y;
    for (var x = -80; x < 880; x += 80) d += 'q20 -16 40 0t40 0';
    d += 'L880 470L-80 470Z';
    return '<g class="a-wave"' + (delay ? ' style="animation-delay:' + delay + 's"' : '') + '><path d="' + d + '" fill="' + fill + '"/></g>';
  }

  function bunting(y) {
    var colors = [C.coral, C.sun, C.mint, C.sky, C.lilac, C.peach];
    var flags = '';
    for (var i = 0; i < 12; i += 1) {
      var x = 30 + i * 66;
      var dip = y + 34 - Math.pow((x - 400) / 400, 2) * 34;
      flags += '<path d="M' + (x - 17) + ' ' + (dip - 2) + 'L' + (x + 17) + ' ' + (dip - 2) + 'L' + x + ' ' + (dip + 30) + 'Z" fill="' + colors[i % colors.length] + '" ' + THIN + '/>';
    }
    return '<path d="M0 ' + y + 'Q400 ' + (y + 68) + ' 800 ' + y + '" fill="none" ' + THIN + '/>' + flags;
  }

  function wrap(inner, labelText) {
    return (
      '<svg class="art-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + labelText + '">' + inner + '</svg>'
    );
  }

  function portrait(inner, box, labelText) {
    return '<svg class="art-svg" viewBox="' + box + '" role="img" aria-label="' + labelText + '">' + inner + '</svg>';
  }

  SM.kit = {
    C: C,
    S: S,
    THIN: THIN,
    at: at,
    turn: turn,
    sky: sky,
    star: star,
    sparkle: sparkle,
    twinkles: twinkles,
    dots: dots,
    sun: sun,
    cloud: cloud,
    flower: flower,
    lumi: lumi,
    coco: coco,
    zuzu: zuzu,
    key: key,
    fish: fish,
    whale: whale,
    spout: spout,
    turtle: turtle,
    bat: bat,
    alien: alien,
    moonFace: moonFace,
    rocket: rocket,
    boat: boat,
    cocoBoat: cocoBoat,
    palm: palm,
    chest: chest,
    crystal: crystal,
    lollipop: lollipop,
    candyDrop: candyDrop,
    shell: shell,
    heart: heart,
    note: note,
    waves: waves,
    bunting: bunting,
    wrap: wrap,
    portrait: portrait
  };
})();
