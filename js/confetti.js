(function () {
  var SM = (window.SM = window.SM || {});
  var COLORS = ['#FFC83D', '#58B8F0', '#6FD9B4', '#FF8266', '#FFB48A', '#B79CF2'];
  var canvas = null;
  var paint = null;
  var bits = [];
  var running = false;

  function size() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    paint.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function frame() {
    paint.clearRect(0, 0, window.innerWidth, window.innerHeight);
    bits = bits.filter(function (bit) {
      return bit.life > 0 && bit.y < window.innerHeight + 40;
    });
    bits.forEach(function (bit) {
      bit.vy += 0.22;
      bit.vx *= 0.99;
      bit.x += bit.vx;
      bit.y += bit.vy;
      bit.spin += bit.turn;
      bit.life -= 1;
      paint.save();
      paint.translate(bit.x, bit.y);
      paint.rotate(bit.spin);
      paint.globalAlpha = Math.min(1, bit.life / 30);
      paint.fillStyle = bit.color;
      if (bit.round) {
        paint.beginPath();
        paint.arc(0, 0, bit.size / 2, 0, Math.PI * 2);
        paint.fill();
      } else {
        paint.fillRect(-bit.size / 2, -bit.size / 4, bit.size, bit.size / 2);
      }
      paint.restore();
    });
    if (bits.length) {
      window.requestAnimationFrame(frame);
    } else {
      running = false;
      paint.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function burst() {
    if (!canvas) {
      canvas = document.getElementById('confetti');
      if (!canvas || !canvas.getContext) return;
      paint = canvas.getContext('2d');
      window.addEventListener('resize', size);
    }
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var count = calm ? 24 : 140;
    size();
    for (var i = 0; i < count; i += 1) {
      var fromLeft = i % 2 === 0;
      var angle = (fromLeft ? -Math.PI / 3 : (-2 * Math.PI) / 3) + (Math.random() - 0.5) * 0.9;
      var speed = 9 + Math.random() * 9;
      bits.push({
        x: fromLeft ? window.innerWidth * 0.12 : window.innerWidth * 0.88,
        y: window.innerHeight * 0.72,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 8 + Math.random() * 9,
        spin: Math.random() * Math.PI,
        turn: (Math.random() - 0.5) * 0.4,
        color: COLORS[i % COLORS.length],
        round: i % 5 === 0,
        life: 110 + Math.random() * 60
      });
    }
    if (!running) {
      running = true;
      window.requestAnimationFrame(frame);
    }
  }

  SM.confetti = { burst: burst };
})();
