(function () {
  var K = 'arcadeHub.games.v1';
  var css = '.ad-v{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;background:rgba(10,10,16,.85);opacity:0;pointer-events:none;transition:.15s}.ad-v.on{opacity:1}.ad-v>div{border:3px dashed #f6821f;border-radius:18px;padding:48px 64px;color:#fff;font:700 20px system-ui,sans-serif;text-align:center}.ad-s{margin:40px auto;max-width:1200px;padding:0 20px;font-family:system-ui,sans-serif;color:#f2f2f7}.ad-h{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:16px}.ad-h h2{margin:0;font-size:20px}.ad-a{padding:8px 16px;border:1px solid #2c2c3a;border-radius:99px;background:#1b1b26;color:#f2f2f7;font:600 14px system-ui,sans-serif;cursor:pointer}.ad-a:hover{border-color:#f6821f}.ad-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px}.ad-e{grid-column:1/-1;margin:0;padding:28px;border:2px dashed #2c2c3a;border-radius:14px;text-align:center;color:#9a9aae;font-size:14px}.ad-t{position:relative;border-radius:14px;background:#1b1b26;border:1px solid #2c2c3a}.ad-t:hover{border-color:#f6821f}.ad-p{width:100%;padding:24px 12px;border:0;background:none;color:inherit;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px}.ad-p b{font-size:32px;line-height:1}.ad-p span{font-size:14px;font-weight:600;word-break:break-word}.ad-x{position:absolute;top:6px;right:6px;width:22px;height:22px;border:0;border-radius:50%;background:rgba(0,0,0,.5);color:#9a9aae;font-size:11px;line-height:1;cursor:pointer;opacity:0}.ad-t:hover .ad-x{opacity:1}.ad-x:hover{background:#e5484d;color:#fff}.ad-pl{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;background:#08080c}.ad-pl.on{display:flex}.ad-b{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 16px;background:#12121a;border-bottom:1px solid #2c2c3a;color:#f2f2f7;font:600 14px system-ui,sans-serif}.ad-b span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ad-c{width:32px;height:32px;flex:0 0 auto;border:1px solid #2c2c3a;border-radius:8px;background:none;color:#f2f2f7;font-size:14px;cursor:pointer}.ad-c:hover{background:#e5484d;border-color:#e5484d;color:#fff}.ad-pl iframe{flex:1 1 auto;width:100%;border:0;background:#000;display:block}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function h(t, c, x) {
    var n = document.createElement(t);
    if (c) n.className = c;
    if (x != null) n.innerHTML = x;
    return n;
  }
  function get() {
    try { return JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) { return []; }
  }
  function set(a) {
    try { localStorage.setItem(K, JSON.stringify(a)); } catch (e) { alert('Storage full - remove a game first.'); }
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nm(f) {
    return f.replace(/\.(html?|js)$/i, '').replace(/[-_]+/g, ' ').trim()
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); }) || 'Untitled Game';
  }

  var veil = h('div', 'ad-v', '<div>🎮<br>Drop your game file<br>' +
    '<small style="font-weight:400;font-size:13px;color:#9a9aae">.html &middot; .htm &middot; .js</small></div>');

  var pl = h('div', 'ad-pl');
  var bar = h('div', 'ad-b');
  var ttl = h('span');
  var cl = h('button', 'ad-c', '✕');
  var fr = document.createElement('iframe');
  fr.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-modals allow-popups allow-downloads');
  fr.setAttribute('allow', 'autoplay; fullscreen; gamepad');
  fr.setAttribute('title', 'Game');
  cl.onclick = function () {
    pl.classList.remove('on');
    fr.srcdoc = '<!doctype html><title>closed</title>';
  };
  bar.appendChild(ttl);
  bar.appendChild(cl);
  pl.appendChild(bar);
  pl.appendChild(fr);
  document.body.appendChild(veil);
  document.body.appendChild(pl);

  var sec, grid;

  function section() {
    if (sec && document.body.contains(sec)) return;
    var anchor = document.querySelector('[data-arcade-grid]');
    sec = h('section', 'ad-s');
    var head = h('div', 'ad-h');
    head.appendChild(h('h2', null, 'My Games'));
    var add = h('button', 'ad-a', '＋ Add game');
    add.onclick = pick;
    head.appendChild(add);
    grid = h('div', 'ad-g');
    sec.appendChild(head);
    sec.appendChild(grid);
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    else document.body.appendChild(sec);
  }

  function tile(g) {
    var t = h('article', 'ad-t');
    var b = h('button', 'ad-p', '<b>' + (g.js ? '⚡' : '🕹️') + '</b><span>' + esc(g.name) + '</span>');
    b.onclick = function () {
      ttl.textContent = g.name;
      fr.srcdoc = g.js
        ? '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;' +
          'background:#0b0b12;overflow:hidden}canvas{display:block;margin:auto}</style>' +
          '<canvas id="game" width="800" height="600"></canvas><script>' +
          g.code.replace(/<\/script/gi, '<\\/script') + '<\/script>'
        : g.code;
      pl.classList.add('on');
    };
    var x = h('button', 'ad-x', '✕');
    x.onclick = function (e) {
      e.stopPropagation();
      if (!confirm('Remove "' + g.name + '"?')) return;
      set(get().filter(function (o) { return o.id !== g.id; }));
      t.remove();
    };
    t.appendChild(b);
    t.appendChild(x);
    return t;
  }

  function render() {
    section();
    grid.innerHTML = '';
    var a = get();
    if (!a.length) {
      grid.appendChild(h('p', 'ad-e', 'Drag a game file anywhere on this page to add it here.'));
      return;
    }
    a.forEach(function (g) { grid.appendChild(tile(g)); });
  }

  function pick() {
    var i = document.createElement('input');
    i.type = 'file';
    i.accept = '.html,.htm,.js';
    i.multiple = true;
    i.onchange = function () { intake([].slice.call(i.files)); };
    i.click();
  }

  function intake(files) {
    var good = files.filter(function (f) { return /\.(html?|js)$/i.test(f.name); });
    if (!good.length) { alert('Only .html, .htm and .js files work.'); return; }
    var chain = Promise.resolve();
    good.forEach(function (f) {
      chain = chain.then(function () {
        return f.text().then(function (code) {
          var g = {
            id: 'g' + Date.now() + Math.random().toString(36).slice(2, 7),
            name: nm(f.name),
            js: /\.js$/i.test(f.name),
            code: code
          };
          var a = get();
          a.push(g);
          set(a);
          section();
          var e = grid.querySelector('.ad-e');
          if (e) e.remove();
          grid.appendChild(tile(g));
        });
      });
    });
  }

  function hasFiles(e) {
    var d = e.dataTransfer;
    if (!d || !d.types) return false;
    for (var i = 0; i < d.types.length; i++) if (d.types[i] === 'Files') return true;
    return false;
  }

  var depth = 0;

  window.addEventListener('dragenter', function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    depth++;
    veil.classList.add('on');
  });
  window.addEventListener('dragover', function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });
  window.addEventListener('dragleave', function (e) {
    if (!hasFiles(e)) return;
    depth = Math.max(0, depth - 1);
    if (!depth) veil.classList.remove('on');
  });
  window.addEventListener('drop', function (e) {
    if (!hasFiles(e)) return;
    e.preventDefault();
    depth = 0;
    veil.classList.remove('on');
    intake([].slice.call(e.dataTransfer.files));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && pl.classList.contains('on')) cl.onclick();
  });

  render();
})();
