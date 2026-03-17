/* COSMIC EFFECTS - SPARKLES, HEBREW LETTERS, TREE OF LIFE, SHOOTING STARS, NEBULA */

(function () {
  'use strict';

  // CREATE SPARKLE EFFECT ON CLICK - MORE INTENSE
  document.addEventListener('click', function (e) {
    createSparkles(e.clientX, e.clientY);
  });

  function createSparkles(x, y) {
    var sparkleCount = 14;
    for (var i = 0; i < sparkleCount; i++) {
      var sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = x + 'px';
      sparkle.style.top = y + 'px';

      var angle = (i / sparkleCount) * Math.PI * 2;
      var velocity = 4 + Math.random() * 8;
      var tx = Math.cos(angle) * velocity * 100;
      var ty = Math.sin(angle) * velocity * 100;

      sparkle.style.setProperty('--tx', tx + 'px');
      sparkle.style.setProperty('--ty', ty + 'px');

      document.body.appendChild(sparkle);

      setTimeout(function (el) { return function () { el.remove(); }; }(sparkle), 1200);
    }
  }

  // CREATE FLOATING HEBREW LETTERS - MORE FREQUENT
  function createFloatingHebrew() {
    var hebrewLetters = ['ש', 'י', 'ת', 'ה', 'ל', 'ב', 'כ', 'ד', 'ו', 'ה', 'א', 'מ', 'נ', 'ע', 'צ'];
    var letter = hebrewLetters[Math.floor(Math.random() * hebrewLetters.length)];

    var floatingLetter = document.createElement('div');
    floatingLetter.className = 'floating-hebrew';
    floatingLetter.textContent = letter;
    floatingLetter.style.left = Math.random() * 100 + '%';
    floatingLetter.style.top = (20 + Math.random() * 70) + '%';
    floatingLetter.style.animationDelay = Math.random() * 1.5 + 's';
    floatingLetter.style.fontSize = (20 + Math.random() * 28) + 'px';

    document.body.appendChild(floatingLetter);
    setTimeout(function () { floatingLetter.remove(); }, 6000);
  }

  // CREATE FLOATING LETTERS MORE OFTEN
  setInterval(createFloatingHebrew, 1800);

  // SHOOTING STARS
  function createShootingStar() {
    var star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = Math.random() * 80 + '%';
    star.style.top = Math.random() * 40 + '%';
    var duration = 0.8 + Math.random() * 1.2;
    star.style.animationDuration = duration + 's';
    document.body.appendChild(star);
    setTimeout(function () { star.remove(); }, duration * 1000 + 200);
  }

  setInterval(createShootingStar, 3000 + Math.random() * 4000);
  // Fire a few on load
  setTimeout(createShootingStar, 1000);
  setTimeout(createShootingStar, 2500);

  // FLOATING NEBULA BLOBS
  function createNebulaPulse() {
    var nebula = document.createElement('div');
    nebula.className = 'nebula-pulse';
    nebula.style.left = (10 + Math.random() * 80) + '%';
    nebula.style.top = (10 + Math.random() * 80) + '%';
    var size = 200 + Math.random() * 400;
    nebula.style.width = size + 'px';
    nebula.style.height = size + 'px';
    var colors = [
      'rgba(90, 60, 180, 0.06)',
      'rgba(0, 188, 212, 0.05)',
      'rgba(139, 92, 246, 0.06)',
      'rgba(200, 80, 140, 0.04)'
    ];
    nebula.style.background = 'radial-gradient(circle, ' + colors[Math.floor(Math.random() * colors.length)] + ', transparent 70%)';
    document.body.appendChild(nebula);
    setTimeout(function () { nebula.remove(); }, 8000);
  }

  setInterval(createNebulaPulse, 5000);
  createNebulaPulse();

  // CREATE TREE OF LIFE OVERLAY - BRIGHTER
  function createTreeOfLife() {
    var treeOfLife = document.createElement('div');
    treeOfLife.className = 'tree-of-life';
    treeOfLife.innerHTML = '\
      <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" class="tree-svg">\
        <!-- SEPHIROT (10 SPHERES) -->\
        <circle cx="150" cy="30" r="20" class="sephira kether" />\
        <circle cx="80" cy="80" r="18" class="sephira chokmah" />\
        <circle cx="220" cy="80" r="18" class="sephira binah" />\
        <circle cx="60" cy="150" r="16" class="sephira chesed" />\
        <circle cx="240" cy="150" r="16" class="sephira gevurah" />\
        <circle cx="150" cy="200" r="20" class="sephira tiphareth" />\
        <circle cx="80" cy="270" r="15" class="sephira netzach" />\
        <circle cx="220" cy="270" r="15" class="sephira hod" />\
        <circle cx="150" cy="330" r="18" class="sephira yesod" />\
        <circle cx="150" cy="380" r="12" class="sephira malkuth" />\
        <!-- PATHS -->\
        <line x1="150" y1="50" x2="80" y2="62" class="path" />\
        <line x1="150" y1="50" x2="220" y2="62" class="path" />\
        <line x1="80" y1="98" x2="220" y2="98" class="path" />\
        <line x1="80" y1="98" x2="60" y2="134" class="path" />\
        <line x1="220" y1="98" x2="240" y2="134" class="path" />\
        <line x1="60" y1="166" x2="150" y2="180" class="path" />\
        <line x1="240" y1="166" x2="150" y2="180" class="path" />\
        <line x1="150" y1="220" x2="80" y2="255" class="path" />\
        <line x1="150" y1="220" x2="220" y2="255" class="path" />\
        <line x1="80" y1="285" x2="150" y2="312" class="path" />\
        <line x1="220" y1="285" x2="150" y2="312" class="path" />\
        <line x1="150" y1="348" x2="150" y2="368" class="path" />\
      </svg>';

    document.body.appendChild(treeOfLife);
  }

  // SECOND STAR LAYER (canvas-based for density)
  function createStarCanvas() {
    var canvas = document.createElement('canvas');
    canvas.id = 'star-field';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    canvas.style.opacity = '0.8';
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var stars = [];
    var numStars = 350;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.3 + Math.random() * 1.8,
        brightness: 0.3 + Math.random() * 0.7,
        speed: 0.002 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.85 ? (Math.random() > 0.5 ? '#87CEFA' : '#FFD700') : '#ffffff'
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var t = Date.now() * 0.001;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var flicker = 0.5 + 0.5 * Math.sin(t * s.speed * 100 + s.phase);
        var alpha = s.brightness * (0.4 + 0.6 * flicker);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        // Glow for bright stars
        if (s.r > 1.2) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.1;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    draw();
  }

  // CREATE EFFECTS ON PAGE LOAD
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      createTreeOfLife();
      createStarCanvas();
    });
  } else {
    createTreeOfLife();
    createStarCanvas();
  }

  console.log('✓ 🌌 Metanoia Unlimited Cosmic Effects Loaded');
})();

// ADD STYLES FOR COSMIC EFFECTS
var style = document.createElement('style');
style.textContent = '\
  .sparkle {\
    position: fixed;\
    pointer-events: none;\
    width: 12px;\
    height: 12px;\
    background: radial-gradient(circle, #ffd700, #00bcd4);\
    border-radius: 50%;\
    box-shadow: 0 0 15px #ffd700, 0 0 30px rgba(0,188,212,0.4);\
    animation: sparkle-burst 1.2s ease-out forwards;\
    z-index: 9999;\
  }\
  @keyframes sparkle-burst {\
    0% { opacity: 1; transform: translate(0, 0) scale(1) rotate(0deg); }\
    100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0) rotate(360deg); }\
  }\
  .floating-hebrew {\
    position: fixed;\
    font-size: 32px;\
    color: rgba(139, 92, 246, 0.7);\
    text-shadow: 0 0 12px rgba(139, 92, 246, 0.9), 0 0 25px rgba(139, 92, 246, 0.4);\
    pointer-events: none;\
    z-index: 100;\
    animation: float-hebrew 6s ease-in-out forwards;\
    font-weight: bold;\
  }\
  @keyframes float-hebrew {\
    0% { transform: translateY(0px) translateX(0px) rotate(0deg); opacity: 0.4; }\
    50% { opacity: 0.9; }\
    100% { transform: translateY(-250px) translateX(120px) rotate(360deg); opacity: 0; }\
  }\
  .shooting-star {\
    position: fixed;\
    width: 120px;\
    height: 2px;\
    background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.9), rgba(200,220,255,0.6), rgba(255,255,255,0));\
    border-radius: 50%;\
    pointer-events: none;\
    z-index: 100;\
    animation: shoot linear forwards;\
    transform: rotate(-35deg);\
    box-shadow: 0 0 6px rgba(255,255,255,0.5);\
  }\
  @keyframes shoot {\
    0% { transform: rotate(-35deg) translateX(0); opacity: 1; }\
    100% { transform: rotate(-35deg) translateX(600px); opacity: 0; }\
  }\
  .nebula-pulse {\
    position: fixed;\
    border-radius: 50%;\
    pointer-events: none;\
    z-index: 0;\
    animation: nebula-fade 8s ease-in-out forwards;\
    filter: blur(60px);\
  }\
  @keyframes nebula-fade {\
    0% { opacity: 0; transform: scale(0.8); }\
    40% { opacity: 1; transform: scale(1); }\
    100% { opacity: 0; transform: scale(1.2); }\
  }\
  .tree-of-life {\
    position: fixed;\
    top: 50%;\
    left: 50%;\
    transform: translate(-50%, -50%);\
    width: 350px;\
    height: 460px;\
    opacity: 0.25;\
    pointer-events: none;\
    z-index: 50;\
    animation: tree-glow 6s ease-in-out infinite;\
  }\
  @keyframes tree-glow {\
    0%, 100% { opacity: 0.2; }\
    50% { opacity: 0.35; }\
  }\
  .tree-svg {\
    width: 100%;\
    height: 100%;\
    filter: drop-shadow(0 0 15px rgba(0, 188, 212, 0.5));\
  }\
  .sephira {\
    fill: none;\
    stroke: #ffd700;\
    stroke-width: 2.5;\
    filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.7));\
    animation: sephira-pulse 4s ease-in-out infinite;\
  }\
  @keyframes sephira-pulse {\
    0%, 100% { stroke-opacity: 0.7; }\
    50% { stroke-opacity: 1; }\
  }\
  .sephira.tiphareth {\
    stroke: #00bcd4;\
    stroke-width: 3;\
    filter: drop-shadow(0 0 12px rgba(0, 188, 212, 0.9));\
  }\
  .sephira.kether {\
    stroke: #ffd700;\
    filter: drop-shadow(0 0 12px rgba(255, 215, 0, 0.9));\
  }\
  .path {\
    stroke: rgba(139, 92, 246, 0.6);\
    stroke-width: 1.5;\
    stroke-dasharray: 5, 5;\
    animation: path-flow 3s linear infinite;\
  }\
  @keyframes path-flow {\
    0% { stroke-dashoffset: 0; }\
    100% { stroke-dashoffset: -20; }\
  }\
  @media (max-width: 768px) {\
    .tree-of-life { width: 220px; height: 320px; }\
    .floating-hebrew { font-size: 22px; }\
    .sparkle { width: 8px; height: 8px; }\
    .shooting-star { width: 80px; }\
  }\
';
document.head.appendChild(style);
