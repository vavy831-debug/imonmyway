const NOIR = (function () {
  "use strict";
  var TAU = 6.2832;

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function G(v, a) { return "rgba(" + v + "," + v + "," + v + "," + (a === undefined ? 1 : a) + ")"; }
  function vgrad(c, y0, y1, top, bot) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, G(top)); g.addColorStop(1, G(bot)); return g;
  }
  function glow(c, x, y, rad, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, G(240, a)); g.addColorStop(1, G(240, 0));
    c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  function sky(c, top, bot, y1) { c.fillStyle = vgrad(c, 0, y1 || 540, top, bot); c.fillRect(0, 0, 960, 540); }
  function stars(c, r, n, ymax, a) {
    for (var i = 0; i < n; i++) {
      c.fillStyle = G(235, (a || 1) * (0.2 + r() * 0.7));
      var s = r() < 0.08 ? 2 : 1; c.fillRect(r() * 960, r() * ymax, s, s);
    }
  }
  function moon(c, r, x, y, rad) {
    glow(c, x, y, rad * 5, 0.28); glow(c, x, y, rad * 2.2, 0.35);
    c.fillStyle = G(240); c.beginPath(); c.arc(x, y, rad, 0, TAU); c.fill();
    for (var i = 0; i < 6; i++) {
      c.fillStyle = G(150, 0.28); c.beginPath();
      c.arc(x + (r() - 0.5) * rad * 1.2, y + (r() - 0.5) * rad * 1.2, rad * (0.08 + r() * 0.14), 0, TAU); c.fill();
    }
  }
  function fog(c, r, y, hh, a) {
    for (var i = 0; i < 5; i++) {
      var yy = y + (r() - 0.5) * hh * 0.5;
      var g = c.createLinearGradient(0, yy, 0, yy + hh);
      g.addColorStop(0, G(200, 0)); g.addColorStop(0.5, G(200, a * (0.5 + r() * 0.5))); g.addColorStop(1, G(200, 0));
      c.fillStyle = g; c.fillRect(0, yy, 960, hh);
    }
  }
  function rain(c, r, n, a) {
    c.strokeStyle = G(220, a); c.lineWidth = 1; c.beginPath();
    for (var i = 0; i < n; i++) { var x = r() * 1000 - 20, y = r() * 540, l = 10 + r() * 22; c.moveTo(x, y); c.lineTo(x - l * 0.25, y + l); }
    c.stroke();
  }
  function snow(c, r, n, a) {
    for (var i = 0; i < n; i++) {
      c.fillStyle = G(240, a * (0.3 + r() * 0.7)); c.beginPath();
      c.arc(r() * 960, r() * 540, 0.6 + r() * 1.8, 0, TAU); c.fill();
    }
  }
  function fig(c, x, b, h, o) {
    o = o || {}; var w = h * 0.34; c.save(); c.fillStyle = "#000"; c.strokeStyle = "#000";
    c.beginPath(); c.moveTo(x - w * 0.22, b); c.lineTo(x - w * 0.16, b - h * 0.42); c.lineTo(x + w * 0.16, b - h * 0.42);
    c.lineTo(x + w * 0.22, b); c.lineTo(x + w * 0.06, b); c.lineTo(x, b - h * 0.3); c.lineTo(x - w * 0.06, b); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - w * 0.52, b - h * 0.24); c.lineTo(x - w * 0.36, b - h * 0.76);
    c.quadraticCurveTo(x - w * 0.2, b - h * 0.84, x, b - h * 0.84); c.quadraticCurveTo(x + w * 0.2, b - h * 0.84, x + w * 0.36, b - h * 0.76);
    c.lineTo(x + w * 0.52, b - h * 0.24); c.closePath(); c.fill();
    c.beginPath(); c.arc(x, b - h * 0.895, h * 0.058, 0, TAU); c.fill();
    if (!o.nohat) {
      c.fillRect(x - h * 0.062, b - h * 0.985, h * 0.124, h * 0.045);
      c.beginPath(); c.ellipse(x, b - h * 0.94, h * 0.115, h * 0.016, 0, 0, TAU); c.fill();
    }
    if (o.arms) {
      c.lineWidth = h * 0.05; c.lineCap = "round"; c.beginPath();
      c.moveTo(x - w * 0.3, b - h * 0.74); c.lineTo(x - w * 0.8, b - h * 1.1);
      c.moveTo(x + w * 0.3, b - h * 0.74); c.lineTo(x + w * 0.8, b - h * 1.1); c.stroke();
    }
    c.restore();
  }
  function seat(c, x, b, h) {
    c.fillStyle = "#000";
    c.fillRect(x - h * 0.28, b - h * 0.32, h * 0.34, h * 0.06);
    c.beginPath(); c.moveTo(x - h * 0.22, b - h * 0.3); c.lineTo(x - h * 0.14, b - h * 0.78); c.lineTo(x + h * 0.08, b - h * 0.8); c.lineTo(x + h * 0.12, b - h * 0.3); c.closePath(); c.fill();
    c.beginPath(); c.arc(x - h * 0.02, b - h * 0.9, h * 0.07, 0, TAU); c.fill();
    c.fillRect(x + h * 0.04, b - h * 0.34, h * 0.3, h * 0.08); c.fillRect(x + h * 0.3, b - h * 0.34, h * 0.07, h * 0.34);
  }
  function wings(c, x, y, s) {
    c.fillStyle = "#000";
    [-1, 1].forEach(function (d) {
      c.beginPath(); c.moveTo(x, y);
      var p = [[0.5, -0.9], [1.5, -0.75], [1.45, -0.42], [1.28, -0.46], [1.25, -0.16], [1.05, -0.24], [0.95, 0.06], [0.55, 0]];
      p.forEach(function (q) { c.lineTo(x + d * s * q[0], y + s * q[1]); });
      c.closePath(); c.fill();
    });
  }
  function lamp(c, x, b, h, on) {
    c.fillStyle = "#000"; c.fillRect(x - 2, b - h, 4, h); c.fillRect(x - 12, b - h - 5, 24, 7);
    c.beginPath(); c.moveTo(x - 12, b - h + 2); c.lineTo(x, b - h - 14); c.lineTo(x + 12, b - h + 2); c.fill();
    if (on === false) return;
    var g = c.createLinearGradient(0, b - h, 0, b); g.addColorStop(0, G(245, 0.55)); g.addColorStop(1, G(245, 0));
    c.fillStyle = g; c.beginPath(); c.moveTo(x - 9, b - h + 3); c.lineTo(x + 9, b - h + 3); c.lineTo(x + h * 0.62, b); c.lineTo(x - h * 0.62, b); c.closePath(); c.fill();
    glow(c, x, b - h + 2, h * 0.55, 0.7); c.fillStyle = G(255); c.beginPath(); c.arc(x, b - h + 3, 4, 0, TAU); c.fill();
  }
  function city(c, r, y0, tone, wins, hmin, hmax) {
    var x = -20;
    while (x < 980) {
      var w = 50 + r() * 90, h = hmin + r() * (hmax - hmin);
      c.fillStyle = G(tone); c.fillRect(x, y0 - h, w, h);
      if (wins) for (var wy = y0 - h + 14; wy < y0 - 14; wy += 22) for (var wx = x + 8; wx < x + w - 12; wx += 16)
        if (r() < wins) { c.fillStyle = G(240, 0.55 + r() * 0.4); c.fillRect(wx, wy, 7, 10); }
      x += w + (r() < 0.4 ? 0 : 4 + r() * 10);
    }
  }
  function branch(c, r, x, y, ang, len, w, d) {
    if (d <= 0 || len < 4) return;
    var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
    branch(c, r, x2, y2, ang - 0.45 - r() * 0.3, len * 0.74, w * 0.68, d - 1);
    branch(c, r, x2, y2, ang + 0.4 + r() * 0.3, len * 0.74, w * 0.68, d - 1);
    if (r() < 0.4) branch(c, r, x2, y2, ang + (r() - 0.5) * 0.3, len * 0.6, w * 0.6, d - 1);
  }
  function tree(c, r, x, base, h) { c.save(); c.strokeStyle = "#000"; c.lineCap = "round"; branch(c, r, x, base, -Math.PI / 2, h * 0.28, 11, 7); c.restore(); }
  function crow(c, x, y, s) {
    c.fillStyle = "#000"; c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.4, y - s * 0.6, x, y);
    c.quadraticCurveTo(x + s * 0.4, y - s * 0.6, x + s, y); c.quadraticCurveTo(x + s * 0.4, y - s * 0.2, x, y + s * 0.1);
    c.quadraticCurveTo(x - s * 0.4, y - s * 0.2, x - s, y); c.fill();
  }
  function fir(c, x, b, h) {
    c.fillStyle = "#000";
    for (var i = 0; i < 4; i++) {
      var y = b - h * (i * 0.24), w = h * (0.34 - i * 0.07);
      c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - h * 0.4); c.lineTo(x + w, y); c.closePath(); c.fill();
    }
  }
  function house(c, r, x, b, w, h) {
    c.fillStyle = "#000"; c.fillRect(x, b - h, w, h);
    c.beginPath(); c.moveTo(x - 12, b - h + 2); c.lineTo(x + w / 2, b - h - w * 0.36); c.lineTo(x + w + 12, b - h + 2); c.closePath(); c.fill();
    c.strokeStyle = G(215); c.lineWidth = 3; c.beginPath(); c.moveTo(x - 12, b - h + 2); c.lineTo(x + w / 2, b - h - w * 0.36); c.lineTo(x + w + 12, b - h + 2); c.stroke();
    c.fillRect(x + w * 0.7, b - h - w * 0.3, 14, 34);
    for (var i = 0; i < 2; i++) {
      var wx = x + w * (0.16 + i * 0.5), wy = b - h * 0.7;
      glow(c, wx + 12, wy + 14, 70, 0.5); c.fillStyle = G(250); c.fillRect(wx, wy, 24, 28);
      c.fillStyle = "#000"; c.fillRect(wx + 11, wy, 2, 28); c.fillRect(wx, wy + 13, 24, 2);
    }
    c.strokeStyle = G(200, 0.22); c.lineWidth = 6; c.lineCap = "round"; c.beginPath();
    var sx = x + w * 0.7 + 7, sy = b - h - w * 0.3; c.moveTo(sx, sy);
    for (var k = 1; k < 7; k++) c.lineTo(sx + Math.sin(k * 1.3 + x) * 12 + k * 6, sy - k * 15);
    c.stroke();
  }

  var SCENES = {
    street: function (c, r, o) {
      sky(c, o.dawn ? 70 : 6, o.dawn ? 175 : 36, 380);
      city(c, r, 380, o.dawn ? 34 : 8, o.dawn ? 0 : 0.07, 120, 330);
      c.fillStyle = vgrad(c, 380, 540, o.dawn ? 70 : 26, 6); c.fillRect(0, 380, 960, 160);
      var lx = o.lx || 330;
      if (o.dawn) { fog(c, r, 200, 260, 0.18); lamp(c, lx, 420, 260, false); }
      else {
        lamp(c, lx, 420, 260, true);
        c.save(); c.translate(lx, 440); c.scale(1, 0.2); glow(c, 0, 0, 220, 0.55); c.restore();
      }
      fig(c, lx + (o.fx || 90), 475, 175);
      if (o.rain) rain(c, r, 520, 0.24);
      if (o.snow) snow(c, r, 420, 0.8);
      fog(c, r, 340, 120, 0.06);
    },
    room: function (c, r, o) {
      c.fillStyle = G(16); c.fillRect(0, 0, 960, 540);
      c.fillStyle = vgrad(c, 400, 540, 12, 4); c.fillRect(0, 400, 960, 140);
      c.fillStyle = G(30); c.fillRect(0, 396, 960, 4);
      var wx = o.wx || 560, ww = o.ww || 260, wy = 60, wh = 270;
      if (o.door) {
        c.fillStyle = G(228); c.fillRect(wx, wy + 20, ww * 0.6, wh + 50); glow(c, wx + ww * 0.3, wy + 160, 300, 0.35);
      } else {
        c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
        c.fillStyle = o.night ? vgrad(c, wy, wy + wh, 4, 34) : G(222); c.fillRect(wx, wy, ww, wh);
        if (o.night) {
          for (var i = 0; i < 70; i++) { c.fillStyle = G(240, 0.3 + r() * 0.6); c.fillRect(wx + r() * ww, wy + r() * wh * 0.85, 1.6, 1.6); }
          if (o.snow) snow(c, r, 260, 0.9);
        }
        c.restore();
        c.fillStyle = "#000";
        c.fillRect(wx - 6, wy - 6, ww + 12, 6); c.fillRect(wx - 6, wy + wh, ww + 12, 8);
        c.fillRect(wx - 6, wy - 6, 6, wh + 14); c.fillRect(wx + ww, wy - 6, 6, wh + 14);
        c.fillRect(wx + ww / 2 - 3, wy, 6, wh); c.fillRect(wx, wy + wh * 0.55, ww, 5);
        if (o.blinds) for (var k = 0; k < 14; k++) c.fillRect(wx, wy + k * 20 + 6, ww, 7);
      }
      if (!o.night || o.moonlight) {
        c.save(); c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx + ww, wy + wh); c.lineTo(wx + ww - 260, 540); c.lineTo(wx - 420, 540); c.closePath(); c.clip();
        var g = c.createLinearGradient(0, wy + wh, 0, 540); g.addColorStop(0, G(240, o.night ? 0.16 : 0.34)); g.addColorStop(1, G(240, o.night ? 0.05 : 0.12));
        c.fillStyle = g; c.fillRect(0, 0, 960, 540); c.fillStyle = G(0, 0.7);
        for (var s = -4; s < 28; s++) { c.beginPath(); c.moveTo(0, wy + wh + s * 26); c.lineTo(960, wy + wh + s * 26 + 120); c.lineTo(960, wy + wh + s * 26 + 140); c.lineTo(0, wy + wh + s * 26 + 20); c.fill(); }
        c.restore();
      }
      if (o.table) {
        c.fillStyle = "#000"; c.fillRect(110, 420, 340, 12); c.fillRect(130, 432, 10, 108); c.fillRect(420, 432, 10, 108);
        if (o.books) for (var b = 0; b < 5; b++) { var bh = 26 + (b % 2) * 8; c.fillStyle = G(26 + r() * 40); c.fillRect(150 + b * 19, 420 - bh, 17, bh); }
        if (o.candle) { glow(c, 333, 392, 110, 0.6); c.fillStyle = G(235); c.fillRect(330, 396, 6, 24); c.fillStyle = G(255); c.beginPath(); c.ellipse(333, 389, 3, 8, 0, 0, TAU); c.fill(); }
        if (o.wine) { c.fillStyle = G(24); c.fillRect(260, 380, 14, 40); c.fillRect(264, 362, 6, 20); c.strokeStyle = G(200, 0.7); c.lineWidth = 1.5; c.strokeRect(300, 398, 14, 22); }
      }
      if (o.seat) seat(c, 300, 470, 200);
      if (o.seat2) { c.save(); c.translate(960, 0); c.scale(-1, 1); seat(c, 560, 470, 190); c.restore(); }
      if (o.wings) wings(c, o.sx || 438, 470 - (o.sh || 300) * 0.8, (o.sh || 300) * 0.55);
      if (o.stand) fig(c, o.sx || 480, 470, o.sh || 260, { nohat: o.nohat });
      if (o.lamp) { glow(c, 760, 380, 160, 0.5); c.fillStyle = "#000"; c.fillRect(756, 390, 8, 80); c.beginPath(); c.moveTo(738, 392); c.lineTo(762, 360); c.lineTo(786, 392); c.fill(); }
      fog(c, r, 300, 160, 0.04);
    },
    field: function (c, r, o) {
      sky(c, 5, o.dawn ? 80 : 42, 360); stars(c, r, 120, 280, 0.8);
      moon(c, r, o.mx || 690, o.my || 150, o.mr || 56);
      c.fillStyle = G(14); c.beginPath(); c.moveTo(0, 380);
      for (var x = 0; x <= 960; x += 40) c.lineTo(x, 350 - Math.sin(x * 0.01 + o.seed) * 14 - r() * 8);
      c.lineTo(960, 380); c.closePath(); c.fill();
      c.fillStyle = vgrad(c, 355, 540, 12, 3); c.fillRect(0, 360, 960, 180);
      c.strokeStyle = G(95, 0.5);
      for (var i = 0; i < 900; i++) {
        var y = 362 + Math.pow(r(), 1.6) * 170, xx = r() * 960, hh = 6 + (y - 360) * 0.22;
        c.lineWidth = 0.8 + (y - 360) * 0.01; c.beginPath(); c.moveTo(xx, y); c.quadraticCurveTo(xx + 2, y - hh * 0.6, xx + 4 + (r() - 0.5) * 3, y - hh); c.stroke();
      }
      if (o.tree) {
        var tx = o.tx || 210; tree(c, r, tx, 410, 270);
        if (o.swing) {
          c.strokeStyle = "#000"; c.lineWidth = 7; c.beginPath(); c.moveTo(tx, 290); c.lineTo(tx + 150, 276); c.stroke();
          c.lineWidth = 1.6; c.beginPath(); c.moveTo(tx + 105, 280); c.lineTo(tx + 105, 392); c.moveTo(tx + 140, 277); c.lineTo(tx + 140, 392); c.stroke();
          c.fillStyle = "#000"; c.fillRect(tx + 98, 390, 50, 5);
        }
      }
      if (o.crosses) {
        c.fillStyle = "#000";
        for (var k = 0; k < 9; k++) { var cx = 90 + k * 100 + (k % 2) * 12, cy = 392 + (k % 3) * 14; c.fillRect(cx, cy - 78, 5, 78); c.fillRect(cx - 16, cy - 60, 37, 5); }
        c.strokeStyle = "#000"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 440);
        for (var z = 0; z < 48; z++) c.lineTo(z * 20, 440 + (z % 2 ? -8 : 8)); c.stroke();
      }
      if (o.crows) for (var q = 0; q < 6; q++) crow(c, 380 + r() * 420, 90 + r() * 140, 8 + r() * 8);
      if (o.fig) fig(c, o.fx || 470, o.fb || 445, o.fh || 120);
      fog(c, r, 330, 70, 0.09);
    },
    village: function (c, r, o) {
      sky(c, 4, 40, 340); stars(c, r, 90, 260, 0.7);
      glow(c, 780, 100, 120, 0.3); c.fillStyle = G(240); c.beginPath(); c.arc(780, 100, 32, 0, TAU); c.fill();
      c.fillStyle = G(14); c.beginPath(); c.arc(792, 94, 30, 0, TAU); c.fill();
      c.fillStyle = vgrad(c, 340, 540, 96, 24); c.fillRect(0, 340, 960, 200);
      [60, 150, 760, 880].forEach(function (x) { fir(c, x, 380 + (x % 3) * 6, 150 + (x % 5) * 8); });
      house(c, r, 250, 410, 150, 90); house(c, r, 500, 420, 170, 100);
      c.fillStyle = G(160, 0.5); c.beginPath(); c.moveTo(0, 470); c.quadraticCurveTo(240, 430, 480, 470); c.quadraticCurveTo(720, 500, 960, 450); c.lineTo(960, 540); c.lineTo(0, 540); c.fill();
      fig(c, 380, 495, 44, { nohat: true }); fig(c, 410, 498, 38, { nohat: true }); fig(c, 440, 496, 46, { nohat: true });
      snow(c, r, 460, 0.85);
    },
    peaks: function (c, r, o) {
      sky(c, 3, o.dawn ? 120 : 60, 400); stars(c, r, 160, 260, 0.9);
      moon(c, r, o.mx || 240, o.my || 120, 38);
      var tones = [46, 28, 14, 3], bases = [300, 350, 410, 470], amps = [110, 120, 130, 110], last = [];
      for (var L = 0; L < 4; L++) {
        var pts = []; c.fillStyle = G(tones[L]); c.beginPath(); c.moveTo(0, 540);
        for (var x = -20; x <= 980; x += 55 + r() * 40) { var y = bases[L] - r() * amps[L]; pts.push([x, y]); c.lineTo(x, y); }
        c.lineTo(980, 540); c.closePath(); c.fill(); last = pts;
        if (L < 3) fog(c, r, bases[L] - 20, 70, 0.1);
      }
      var best = last[1]; last.forEach(function (p) { if (p[0] > 160 && p[0] < 800 && p[1] < best[1]) best = p; });
      fig(c, best[0], best[1] + 6, o.fh || 90, { arms: o.arms });
    },
    columns: function (c, r, o) {
      sky(c, 150, 225, 330); var sx = o.sx || 640;
      glow(c, sx, 200, 260, 0.9); c.fillStyle = G(255); c.beginPath(); c.arc(sx, 200, 48, 0, TAU); c.fill();
      c.fillStyle = G(118); c.beginPath(); c.moveTo(0, 380); for (var x = 0; x <= 960; x += 60) c.lineTo(x, 330 + r() * 40); c.lineTo(960, 380); c.fill();
      c.fillStyle = vgrad(c, 380, 540, 150, 80); c.fillRect(0, 380, 960, 160);
      for (var i = 0; i < 7; i++) {
        var cx = 40 + i * 140, cw = 44;
        c.fillStyle = G(0, 0.5); c.beginPath(); c.moveTo(cx, 400); c.lineTo(cx + cw, 400); c.lineTo(cx + cw - 300, 540); c.lineTo(cx - 300, 540); c.closePath(); c.fill();
        c.fillStyle = G(5); c.fillRect(cx, 50, cw, 350); c.fillRect(cx - 8, 40, cw + 16, 14); c.fillRect(cx - 8, 396, cw + 16, 10);
        c.fillStyle = G(40); for (var k = 0; k < 5; k++) c.fillRect(cx + 7 + k * 8, 56, 1, 340);
      }
      c.fillStyle = G(3); c.fillRect(20, 8, 940, 36);
      fig(c, o.fx || 520, 480, 120);
    },
    church: function (c, r, o) {
      c.fillStyle = G(8); c.fillRect(0, 0, 960, 540);
      c.fillStyle = vgrad(c, 380, 540, 20, 6); c.fillRect(0, 380, 960, 160);
      var wx = 570, ww = 130;
      c.fillStyle = G(238); c.beginPath(); c.moveTo(wx, 300); c.lineTo(wx, 90); c.quadraticCurveTo(wx + ww / 2, 10, wx + ww, 90); c.lineTo(wx + ww, 300); c.closePath(); c.fill();
      c.fillStyle = "#000"; c.fillRect(wx + ww / 2 - 4, 40, 8, 260); c.fillRect(wx, 130, ww, 8);
      var g = c.createLinearGradient(0, 300, 0, 540); g.addColorStop(0, G(240, 0.42)); g.addColorStop(1, G(240, 0.1));
      c.fillStyle = g; c.beginPath(); c.moveTo(wx, 300); c.lineTo(wx + ww, 300); c.lineTo(520, 540); c.lineTo(130, 540); c.closePath(); c.fill();
      for (var i = 0; i < 70; i++) { var t = r(), px = (wx + ww / 2) + (330 - (wx + ww / 2)) * t + (r() - 0.5) * 140 * t, py = 300 + t * 240; c.fillStyle = G(250, 0.15 + r() * 0.5); c.fillRect(px, py, 1.6, 1.6); }
      c.save(); c.translate(0, 0); c.fillStyle = G(0, 0.75);
      c.fillRect(300, 468, 22, 62); c.fillRect(268, 486, 86, 16); c.restore();
      for (var p = 0; p < 4; p++) { c.fillStyle = G(2); c.fillRect(p * 260 - 40, 500, 200, 60); c.fillRect(p * 260 - 40, 470, 12, 40); }
      if (o.kneel) {
        c.fillStyle = "#000"; c.beginPath(); c.ellipse(330, 474, 34, 24, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(366, 452, 11, 0, TAU); c.fill();
      } else {
        fig(c, 380, 505, 230, { nohat: true }); glow(c, 410, 400, 90, 0.8); c.fillStyle = G(255); c.fillRect(404, 396, 12, 20);
      }
      for (var q = 0; q < 5; q++) { var cx = 70 + q * 30, cy = 430 - (q % 2) * 14; glow(c, cx, cy, 45, 0.5); c.fillStyle = G(235); c.fillRect(cx - 2, cy, 4, 18); }
    },
    sea: function (c, r, o) {
      var mx = o.mx || 690, my = o.my || 110;
      sky(c, 3, 50, 300); stars(c, r, 140, 220, 0.9); moon(c, r, mx, my, 44);
      c.fillStyle = vgrad(c, 300, 540, 40, 3); c.fillRect(0, 300, 960, 240);
      for (var i = 0; i < 70; i++) { var w = 6 + i * 1.6; c.fillStyle = G(240, 0.5 * (1 - i / 70)); c.fillRect(mx + (r() - 0.5) * (10 + i * 1.8) - w / 2, 300 + i * 3.4, w, 1.7); }
      c.fillStyle = G(150, 0.14); for (var k = 0; k < 90; k++) c.fillRect(r() * 960, 304 + Math.pow(r(), 1.5) * 230, 30 + r() * 80, 1);
      var sx = o.sx || 560, sy = 322;
      c.fillStyle = "#000"; c.beginPath(); c.moveTo(sx - 130, sy - 24); c.quadraticCurveTo(sx - 120, sy - 46, sx - 140, sy - 60);
      c.quadraticCurveTo(sx - 100, sy - 36, sx - 70, sy - 8); c.quadraticCurveTo(sx + 10, sy + 12, sx + 100, sy - 6);
      c.quadraticCurveTo(sx + 128, sy - 22, sx + 142, sy - 52); c.lineTo(sx + 150, sy - 74); c.quadraticCurveTo(sx + 140, sy - 80, sx + 128, sy - 70);
      c.quadraticCurveTo(sx + 128, sy - 40, sx + 100, sy - 22); c.quadraticCurveTo(sx, sy - 6, sx - 70, sy - 22); c.closePath(); c.fill();
      c.fillRect(sx - 4, sy - 170, 6, 160); c.beginPath(); c.moveTo(sx - 82, sy - 160); c.lineTo(sx + 84, sy - 160); c.lineTo(sx + 72, sy - 62); c.lineTo(sx - 70, sy - 62); c.closePath(); c.fill();
      c.fillRect(sx - 90, sy - 164, 182, 5);
      fog(c, r, 300, 50, 0.1);
    },
    aegean: function (c, r, o) {
      sky(c, 3, 50, 300); stars(c, r, 100, 220, 0.8); moon(c, r, 690, 110, 44);
      c.fillStyle = vgrad(c, 300, 540, 40, 3); c.fillRect(0, 300, 960, 240);
      for (var i = 0; i < 70; i++) { var w = 6 + i * 1.6; c.fillStyle = G(240, 0.5 * (1 - i / 70)); c.fillRect(690 + (r() - 0.5) * (10 + i * 1.8) - w / 2, 300 + i * 3.4, w, 1.7); }
      c.fillStyle = "#050505"; c.beginPath(); c.moveTo(0, 450); c.lineTo(170, 420); c.lineTo(270, 446); c.lineTo(420, 428); c.lineTo(525, 472); c.lineTo(630, 455); c.lineTo(760, 540); c.lineTo(0, 540); c.closePath(); c.fill();
      fig(c, 260, 449, 165, {nohat: true});
      fog(c, r, 320, 35, 0.1);
    },
    eclipse: function (c, r, o) {
      sky(c, 2, 34, 540); stars(c, r, 70, 200, 0.6);
      var ex = 480, ey = 200, R = 86;
      for (var i = 0; i < 110; i++) { var a = r() * TAU, l = R * (1.15 + r() * 1.3); c.strokeStyle = G(245, 0.06 + r() * 0.2); c.lineWidth = 1 + r() * 1.5; c.beginPath(); c.moveTo(ex + Math.cos(a) * R, ey + Math.sin(a) * R); c.lineTo(ex + Math.cos(a) * (R + l), ey + Math.sin(a) * (R + l)); c.stroke(); }
      glow(c, ex, ey, R * 3.2, 0.55); glow(c, ex, ey, R * 1.6, 0.8);
      c.strokeStyle = G(255, 0.95); c.lineWidth = 3; c.beginPath(); c.arc(ex, ey, R + 2, 0, TAU); c.stroke();
      c.fillStyle = "#000"; c.beginPath(); c.arc(ex, ey, R, 0, TAU); c.fill();
      c.fillStyle = G(2); c.beginPath(); c.moveTo(0, 440); for (var x = 0; x <= 960; x += 60) c.lineTo(x, 430 + Math.sin(x * 0.02) * 10); c.lineTo(960, 540); c.lineTo(0, 540); c.fill();
      fig(c, 300, 478, 110);
    },
    cave: function (c, r, o) {
      c.fillStyle = G(3); c.fillRect(0, 0, 960, 540);
      glow(c, 480, 470, 380, 0.55); glow(c, 480, 470, 170, 0.8);
      var fx = [-150, 170, 40];
      c.fillStyle = G(0, 0.55); c.beginPath(); c.moveTo(310, 500); c.lineTo(350, 500); c.lineTo(250, 40); c.lineTo(180, 40); c.fill();
      c.beginPath(); c.moveTo(640, 500); c.lineTo(690, 500); c.lineTo(790, 20); c.lineTo(700, 20); c.fill();
      fig(c, 330, 500, 150, { nohat: true }); fig(c, 665, 500, 190, { nohat: true, arms: true }); fig(c, 560, 506, 66, { nohat: true });
      c.fillStyle = "#000"; c.beginPath(); c.moveTo(430, 505); c.lineTo(530, 505); c.lineTo(520, 490); c.lineTo(440, 490); c.fill();
      for (var i = 0; i < 4; i++) { var h = 70 + r() * 60, bx = 458 + i * 16; c.fillStyle = G(255, 0.9 - i * 0.1); c.beginPath(); c.moveTo(bx - 10, 492); c.quadraticCurveTo(bx - 12, 492 - h * 0.6, bx + (r() - 0.5) * 14, 492 - h); c.quadraticCurveTo(bx + 14, 492 - h * 0.5, bx + 10, 492); c.fill(); }
      c.fillStyle = "#000"; c.beginPath(); c.rect(0, 0, 960, 540); c.ellipse(480, 330, 520, 330, 0, 0, TAU, true); c.fill("evenodd");
      for (var k = 0; k < 40; k++) { c.fillStyle = G(100, 0.2); c.fillRect(r() * 960, r() * 120, 1 + r() * 2, 20 + r() * 40); }
    },
    plain: function (c, r, o) {
      sky(c, 2, 78, 330); stars(c, r, 60, 200, 0.5);
      glow(c, 480, 330, 420, 0.55); c.fillStyle = G(238); c.beginPath(); c.arc(480, 330, 120, 0, TAU); c.fill();
      c.fillStyle = vgrad(c, 330, 540, 18, 2); c.fillRect(0, 330, 960, 210);
      c.fillStyle = "#000"; c.beginPath(); c.moveTo(454, 424); c.lineTo(458, 170); c.lineTo(508, 168); c.lineTo(512, 424); c.closePath(); c.fill();
      fig(c, 620, 470, 62); fog(c, r, 320, 90, 0.12);
    },
    stage: function (c, r, o) {
      c.fillStyle = G(4); c.fillRect(0, 0, 960, 540);
      c.fillStyle = vgrad(c, 380, 540, 16, 4); c.fillRect(0, 380, 960, 160);
      var g = c.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, G(245, 0.6)); g.addColorStop(1, G(245, 0.22));
      c.fillStyle = g; c.beginPath(); c.moveTo(470, 0); c.lineTo(490, 0); c.lineTo(670, 470); c.lineTo(290, 470); c.closePath(); c.fill();
      c.save(); c.translate(480, 475); c.scale(1, 0.2); glow(c, 0, 0, 250, 0.9); c.restore();
      for (var i = 0; i < 60; i++) { var t = r(); c.fillStyle = G(250, 0.1 + r() * 0.5); c.fillRect(480 + (r() - 0.5) * 380 * t, t * 460, 1.5, 1.5); }
      c.fillStyle = "#000"; c.fillRect(450, 436, 56, 8); c.fillRect(452, 444, 5, 32); c.fillRect(498, 444, 5, 32); c.fillRect(452, 392, 6, 46);
      for (var k = 0; k < 9; k++) { c.fillStyle = G(18 + (k % 2) * 16); c.fillRect(k * 16, 0, 16, 540); c.fillRect(960 - (k + 1) * 16, 0, 16, 540); }
      c.fillStyle = G(14); c.fillRect(0, 0, 960, 36);
      for (var f = 0; f < 9; f++) glow(c, 60 + f * 105, 532, 40, 0.22);
    }
  };

  function finish(c, W, H, r) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    var vg = c.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.92);
    vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.74)");
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
    var id = c.getImageData(0, 0, W, H), d = id.data;
    for (var i = 0; i < d.length; i += 4) {
      var v = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
      v = (v - 118) * 1.1 + 118 + (r() - 0.5) * 30;
      v = v < 0 ? 0 : v > 255 ? 255 : v; d[i] = d[i + 1] = d[i + 2] = v;
    }
    c.putImageData(id, 0, 0);
    c.fillStyle = "rgba(255,255,255,.08)";
    for (var s = 0; s < 4; s++) c.fillRect(r() * W, 0, 1, H);
  }

  function render(cv, scene, seed, opts, W) {
    W = W || 960; var H = Math.round(W * 9 / 16); cv.width = W; cv.height = H;
    var c = cv.getContext("2d"); c.setTransform(W / 960, 0, 0, W / 960, 0, 0);
    var r = rng(seed * 7919 + 13); opts = opts || {}; opts.seed = seed;
    (SCENES[scene] || SCENES.field)(c, r, opts); finish(c, W, H, r);
  }
  return { render: render };
})();

export const renderNoir = NOIR.render;
