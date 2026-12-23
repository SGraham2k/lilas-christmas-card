/* Lila's Christmas card pop-up for lilas.co.uk (Christmas 2026).
   Loaded from the Instant Site "Header meta tags" box. Shows once per visit:
   the card appears, opens by itself, stays open long enough to read, then closes.
   Add ?xmascard=1 to any page address to see it again for testing. */
(function () {
  if (window.__lilasXmasCard) return;
  window.__lilasXmasCard = true;

  var force = /[?&]xmascard=1/.test(location.search);
  try {
    if (!force && sessionStorage.getItem('lilasXmasCard')) return;
    sessionStorage.setItem('lilasXmasCard', '1');
  } catch (e) {}

  var me = document.currentScript && document.currentScript.src;
  var base = me ? me.slice(0, me.lastIndexOf('/') + 1) : 'https://cdn.jsdelivr.net/gh/SGraham2k/lilas-christmas-card@main/';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fonts live in the main document so the shadow DOM can use them.
  var f = document.createElement('link');
  f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Jost:wght@400;500&display=swap';
  document.head.appendChild(f);

  var css = [
    ':host{all:initial}',
    '*{box-sizing:border-box}',
    '.ov{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(9,14,24,.78);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .5s ease;font:16px/1.5 Jost,system-ui,sans-serif}',
    '.ov.show{opacity:1}',
    '.stage{position:relative;perspective:2200px;width:min(88vw,620px,54vh);aspect-ratio:1200/916;transition:transform 1.1s cubic-bezier(.6,.05,.25,1);container-type:inline-size}',
    '.open .stage{transform:translateY(50%)}',
    '.panel{position:absolute;inset:0;border-radius:6px;overflow:hidden}',
    '.inside{background:#fbf7ee;color:#1d2433;box-shadow:0 30px 60px -20px rgba(0,0,0,.7);display:grid;place-items:center;text-align:center;padding:5cqw 8cqw}',
    '.inside::before{content:"";position:absolute;inset:2.2cqw;border:1px solid #d6b25e;border-radius:3px;pointer-events:none}',
    '.script{font-family:"Great Vibes",cursive;font-weight:400;line-height:1.05}',
    '.to{font-size:6.4cqw;color:#a8122b;margin:0 0 1.2cqw}',
    '.inside p{margin:0 0 1.6cqw;font-size:2.75cqw;line-height:1.5}',
    '.wish{font-size:3.1cqw!important;font-weight:500;color:#17233a}',
    '.sign{font-size:5.6cqw;color:#a8122b;margin:1cqw 0 .6cqw}',
    '.url{color:#17233a;font-size:2.3cqw;letter-spacing:.04em;border-bottom:1px solid #d6b25e}',
    '.cover{transform-origin:50% 0;transform-style:preserve-3d;transition:transform 1.1s cubic-bezier(.6,.05,.25,1);overflow:visible;cursor:pointer}',
    '.open .cover{transform:rotateX(180deg)}',
    '.face{position:absolute;inset:0;border-radius:6px;overflow:hidden;-webkit-backface-visibility:hidden;backface-visibility:hidden}',
    '.front{background:#1b2333 center/cover no-repeat;box-shadow:0 30px 60px -20px rgba(0,0,0,.8)}',
    '.front::before{content:"";position:absolute;inset:1.6cqw;border:1.5px solid #f1dc9c;border-radius:3px;opacity:.85}',
    '.band{position:absolute;left:0;right:0;bottom:0;padding:9cqw 4cqw 3.4cqw;background:linear-gradient(to top,rgba(12,18,30,.92) 30%,rgba(12,18,30,0));text-align:center}',
    '.mc{font-size:9.5cqw;color:#f1dc9c;text-shadow:0 2px 10px rgba(0,0,0,.6)}',
    '.yr{font-size:3.4cqw;letter-spacing:.35em;padding-left:.35em;color:#fff;font-weight:500;text-shadow:0 2px 8px rgba(0,0,0,.6)}',
    '.back{transform:rotateX(180deg);background:radial-gradient(90% 120% at 50% 100%,#24375a,#17233a 70%);display:grid;place-items:center;text-align:center}',
    '.back::before{content:"";position:absolute;inset:2.2cqw;border:1px solid #d6b25e;border-radius:3px}',
    '.ty{font-size:15cqw;color:#f1dc9c}',
    '.sub{font-size:2.6cqw;letter-spacing:.08em;color:#e9e2cf;margin-top:1cqw}',
    '.back svg{width:16cqw;margin-top:2cqw}',
    '.btn{position:fixed;top:14px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(214,178,94,.7);background:rgba(15,23,36,.75);color:#f1dc9c;display:grid;place-items:center;cursor:pointer;padding:0;font:22px/1 Jost,sans-serif}',
    '.btn:focus-visible{outline:2px solid #f1dc9c;outline-offset:3px}',
    '.x{right:14px}',
    '.snd{right:68px}',
    '.snd svg{width:20px;height:20px}',
    '.snd .off{display:none}.snd.muted .on{display:none}.snd.muted .off{display:block}',
    '.snd.ask{animation:pulse 1.4s ease-in-out infinite}',
    '@keyframes pulse{50%{box-shadow:0 0 0 8px rgba(241,220,156,.25)}}',
    '.bar{position:absolute;left:0;bottom:-16px;height:3px;width:100%;border-radius:2px;background:rgba(241,220,156,.25);overflow:hidden;opacity:0;transition:opacity .4s}',
    '.bar i{display:block;height:100%;width:100%;background:#f1dc9c;transform-origin:left;transform:scaleX(0)}',
    '.open .bar{opacity:1}',
    '.hold .bar{opacity:0}',
    'canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}'
  ].join('');

  var holly = '<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M60 30 C40 10 18 14 6 22 C16 22 20 30 14 36 C26 30 34 36 36 44 C42 34 52 32 60 30Z" fill="#2f6b3e"/><path d="M60 30 C80 10 102 14 114 22 C104 22 100 30 106 36 C94 30 86 36 84 44 C78 34 68 32 60 30Z" fill="#2f6b3e"/><circle cx="54" cy="32" r="5" fill="#c4162f"/><circle cx="65" cy="33" r="5" fill="#c4162f"/><circle cx="60" cy="24" r="5" fill="#d61f3a"/></svg>';
  var spkOn = '<svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  var spkOff = '<svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';

  var html =
    '<div class="ov" role="dialog" aria-modal="true" aria-label="Christmas card from Lila\'s">' +
      '<canvas></canvas>' +
      '<button class="btn snd muted ask" aria-label="Play music">' + spkOn + spkOff + '</button>' +
      '<button class="btn x" aria-label="Close">&times;</button>' +
      '<div class="stage">' +
        '<div class="panel inside"><div>' +
          '<div class="script to">To all our wonderful customers,</div>' +
          '<p>Thank you for every visit, every chat and every smile through our door this year. Your support means the world to our little shop.</p>' +
          '<p class="wish">Wishing you and your loved ones a very Merry Christmas and a happy, healthy New Year.</p>' +
          '<div class="script sign">With love from all at Lila\'s</div>' +
          '<span class="url">lilas.co.uk</span>' +
        '</div></div>' +
        '<div class="panel cover">' +
          '<div class="face front"><div class="band"><div class="script mc">Merry Christmas</div><div class="yr">2026</div></div></div>' +
          '<div class="face back"><div><div class="script ty">Thank You</div><div class="sub">for a wonderful year</div>' + holly + '</div></div>' +
        '</div>' +
        '<div class="bar"><i></i></div>' +
      '</div>' +
    '</div>';

  function start() {
    var host = document.createElement('div');
    host.id = 'lilas-xmas-card';
    document.body.appendChild(host);
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML = '<style>' + css + '</style>' + html;

    var ov = root.querySelector('.ov'), cover = root.querySelector('.cover'),
        snd = root.querySelector('.snd'), x = root.querySelector('.x'),
        bar = root.querySelector('.bar i'), cv = root.querySelector('canvas');
    root.querySelector('.front').style.backgroundImage = 'url(' + base + 'painting.jpg)';

    var audio = new Audio(base + 'carol.mp3');
    audio.preload = 'auto';
    var muted = true, timers = [], closed = false, fadeT;

    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearAll() { timers.forEach(clearTimeout); timers = []; }
    function setMuted(m) {
      muted = m; snd.classList.toggle('muted', m); snd.classList.remove('ask');
      snd.setAttribute('aria-label', m ? 'Play music' : 'Turn music off');
    }
    function play() {
      clearInterval(fadeT); audio.volume = 1;
      var p = audio.play();
      if (p && p.then) p.then(function () { setMuted(false); }, function () {});
    }
    function fade() {
      clearInterval(fadeT);
      fadeT = setInterval(function () {
        audio.volume = Math.max(0, audio.volume - .08);
        if (audio.volume <= 0) { clearInterval(fadeT); audio.pause(); }
      }, 50);
    }
    function close() {
      if (closed) return; closed = true; clearAll(); fade();
      ov.classList.remove('open');
      setTimeout(function () { ov.classList.remove('show'); }, still ? 0 : 900);
      setTimeout(function () { host.remove(); document.removeEventListener('keydown', onKey); }, still ? 300 : 1500);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    // Any tap on the card stops the automatic close, so slow readers keep it open.
    function hold() { clearAll(); ov.classList.add('hold'); }

    x.addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target === cv) close(); });
    cover.addEventListener('click', function () { hold(); ov.classList.toggle('open'); });
    root.querySelector('.inside').addEventListener('click', hold);
    snd.addEventListener('click', function () {
      hold();
      if (muted) { audio.currentTime = 0; play(); setMuted(false); } else { fade(); setMuted(true); }
    });
    document.addEventListener('keydown', onKey);

    // Snow
    var ctx = cv.getContext('2d'), W, H, flakes = [];
    function size() { var d = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    size(); addEventListener('resize', size);
    for (var i = 0; i < Math.min(120, W * H / 9000); i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + .6, s: Math.random() * .6 + .3, d: Math.random() * 6 });
    (function draw() {
      if (closed && !host.isConnected) return;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#fff';
      flakes.forEach(function (f) {
        ctx.globalAlpha = .35 + f.r / 4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
        if (!still) { f.d += .01; f.y += f.s; f.x += Math.sin(f.d) * .4; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } }
      });
      if (!still) requestAnimationFrame(draw);
    })();

    // Sequence: show → open → read → close
    var READ = 10000;
    requestAnimationFrame(function () { ov.classList.add('show'); });
    later(function () {
      ov.classList.add('open');
      play(); // plays if the browser allows; otherwise the speaker button pulses
      bar.style.transition = 'transform ' + (READ / 1000) + 's linear';
      requestAnimationFrame(function () { bar.style.transform = 'scaleX(1)'; });
    }, 1800);
    later(close, 1800 + 1100 + READ);
  }

  if (document.body) setTimeout(start, 900);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 900); });
})();
