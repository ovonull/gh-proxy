'use strict'

/**
 * static files (404.html, sw.js, conf.js)
 */
const INDEX_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2300bfb3'/%3E%3Cpath d='M16 7l9 9-9 9-9-9z' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3C/svg%3E">
<title>GitHub 文件加速</title>
<style>
  :root {
    color-scheme: light dark;
    --bg: #0b1020;
    --bg-2: #131c38;
    --card: rgba(255,255,255,.06);
    --line: rgba(255,255,255,.13);
    --text: #eef2ff;
    --sub: rgba(226,232,255,.68);
    --dim: rgba(200,210,240,.46);
    --brand: #00d4c8;
    --brand-text: #04231f;
    --shadow: 0 24px 60px rgba(4,8,24,.5);
  }
  html[data-theme="light"] {
    color-scheme: light;
    --bg: #f5f8ff;
    --bg-2: #e8f0ff;
    --card: rgba(255,255,255,.94);
    --line: rgba(30,41,80,.13);
    --text: #1b2340;
    --sub: rgba(27,35,64,.72);
    --dim: rgba(27,35,64,.48);
    --brand: #00a89e;
    --brand-text: #fff;
    --shadow: 0 24px 60px rgba(30,41,80,.13);
  }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { min-height: 100%; margin: 0; }
  body {
    font: 15px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    color: var(--text);
    background: radial-gradient(900px 600px at 12% -10%, var(--bg-2), transparent 60%),
                radial-gradient(700px 500px at 100% 0%, rgba(0,212,200,.11), transparent 55%),
                var(--bg);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 18px;
  }
  .wrap { width: min(700px, 100%); }

  .top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 26px; }
  .brand { display: flex; align-items: center; gap: 10px; }
  .dot { width: 11px; height: 11px; border-radius: 50%; background: var(--brand); box-shadow: 0 0 18px var(--brand); }
  .brand span { font-size: 13px; letter-spacing: .12em; color: var(--sub); }
  .theme {
    display: flex; gap: 2px; padding: 3px;
    border: 1px solid var(--line); border-radius: 10px; background: var(--card);
  }
  .theme button {
    width: 34px; height: 30px; padding: 0; border: 0; border-radius: 7px;
    background: transparent; color: var(--dim); display: grid; place-items: center;
  }
  .theme button.on { background: var(--brand); color: var(--brand-text); }
  .theme svg { width: 16px; height: 16px; }

  h1 { font-size: clamp(26px, 5vw, 38px); margin: 0 0 8px; letter-spacing: -.02em; }
  .lead { color: var(--sub); margin: 0 0 24px; font-size: 14px; }

  .card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 22px;
    box-shadow: var(--shadow);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }
  .input-row { display: flex; gap: 10px; align-items: center; }
  .input-wrap { position: relative; flex: 1; min-width: 0; }
  .input-wrap svg.left {
    position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
    width: 18px; height: 18px; color: var(--dim); pointer-events: none;
  }
  input[type=text] {
    width: 100%; padding: 14px 40px 14px 42px;
    font: inherit; color: var(--text); background: transparent;
    border: 1px solid var(--line); border-radius: 11px; outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  input[type=text]::placeholder { color: var(--dim); }
  input[type=text]:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(0,212,200,.15); }
  .clear {
    position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
    width: 26px; height: 26px; padding: 0; border: 0; border-radius: 6px;
    background: transparent; color: var(--dim); display: grid; place-items: center;
  }
  .clear:hover { color: var(--text); background: var(--line); }
  .clear svg { width: 15px; height: 15px; }

  .actions { display: flex; gap: 10px; margin-top: 12px; }
  button.main {
    flex: 1; font: inherit; font-weight: 650; cursor: pointer;
    padding: 13px 20px; border: 1px solid transparent; border-radius: 11px;
    background: var(--brand); color: var(--brand-text);
    transition: filter .2s, transform .1s;
  }
  button.main:hover { filter: brightness(1.08); }
  button.main:active { transform: translateY(1px); }
  button.sub {
    font: inherit; cursor: pointer; padding: 13px 18px;
    border: 1px solid var(--line); border-radius: 11px;
    background: transparent; color: var(--sub);
  }
  button.sub:hover { border-color: var(--brand); color: var(--text); }

  .preview {
    margin-top: 14px; padding: 11px 13px;
    border: 1px dashed var(--line); border-radius: 10px;
    font-size: 12px; word-break: break-all; color: var(--dim);
  }
  .preview b { color: var(--brand); font-weight: 600; }
  .msg { margin: 12px 0 0; font-size: 13px; min-height: 20px; }
  .msg.err { color: #fb7185; }
  .msg.ok { color: var(--brand); }

  .hint { margin: 16px 0 0; color: var(--dim); font-size: 13px; }
  .section { margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--line); }
  .section h2 { font-size: 12px; font-weight: 600; color: var(--sub); margin: 0 0 10px; letter-spacing: .04em; }
  .chips { display: flex; gap: 8px; flex-wrap: wrap; }
  .chip {
    font-size: 12px; color: var(--sub); background: transparent;
    border: 1px solid var(--line); border-radius: 999px; padding: 6px 12px; cursor: pointer;
    transition: border-color .2s, color .2s;
  }
  .chip:hover { border-color: var(--brand); color: var(--text); }
  .history-item {
    display: flex; align-items: center; gap: 8px; padding: 7px 0;
    border-bottom: 1px solid var(--line); font-size: 12px; color: var(--sub);
  }
  .history-item:last-child { border-bottom: 0; }
  .history-item span {
    flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer;
  }
  .history-item span:hover { color: var(--brand); }
  .history-item button { padding: 2px 7px; font-size: 11px; }
  footer { margin-top: 22px; font-size: 12px; color: var(--dim); text-align: center; }

  @media (max-width: 560px) {
    .card { padding: 18px; }
    .actions { flex-direction: column; }
    button.sub { width: 100%; }
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="top">
    <div class="brand"><i class="dot"></i><span>GH-PROXY</span></div>
    <div class="theme" role="group" aria-label="界面主题">
      <button type="button" data-mode="auto" title="跟随系统" aria-label="跟随系统">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
      </button>
      <button type="button" data-mode="light" title="浅色" aria-label="浅色">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <button type="button" data-mode="dark" title="深色" aria-label="深色">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/></svg>
      </button>
    </div>
  </div>

  <h1>GitHub 文件加速</h1>
  <p class="lead">粘贴 GitHub 链接，直接打开加速下载地址</p>

  <div class="card">
    <form id="form">
      <div class="input-row">
        <div class="input-wrap">
          <svg class="left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/>
            <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>
          </svg>
          <input id="url" type="text" name="q" placeholder="粘贴 GitHub 文件链接" autocomplete="off" spellcheck="false">
          <button type="button" class="clear" id="clear" title="清空" aria-label="清空">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
      </div>
      <div class="actions">
        <button type="submit" class="main">打开下载</button>
        <button type="button" class="sub" id="copy">复制加速链接</button>
        <button type="button" class="sub" id="paste">粘贴</button>
      </div>
      <div class="preview" id="preview">输入链接后显示加速地址</div>
      <p class="msg" id="msg"></p>
      <p class="hint">支持 release、archive、blob/raw、gist 链接。带不带协议头都可以。不支持项目文件夹。</p>
    </form>

    <div class="section">
      <h2>示例</h2>
      <div class="chips">
        <button type="button" class="chip" data-url="https://github.com/user/repo/archive/refs/heads/main.zip">源码 ZIP</button>
        <button type="button" class="chip" data-url="https://github.com/user/repo/releases/download/v1.0.0/app.zip">Release 文件</button>
        <button type="button" class="chip" data-url="https://github.com/user/repo/blob/main/README.md">仓库文件</button>
      </div>
    </div>

    <div class="section" id="historyBox" hidden>
      <h2>最近使用</h2>
      <div id="history"></div>
    </div>
  </div>
  <footer>输入链接后跳转到本站加速地址</footer>
</div>
<script>
(function () {
  var THEME_KEY = 'ghp-theme';
  var HISTORY_KEY = 'ghp-history';
  var MAX_HISTORY = 6;
  var input = document.getElementById('url');
  var msg = document.getElementById('msg');
  var preview = document.getElementById('preview');

  function base() {
    var u = new URL(location.href);
    var p = u.pathname;
    if (!p.endsWith('/')) p = p.slice(0, p.lastIndexOf('/') + 1);
    return u.origin + p;
  }

  // 允许不带协议头；只校验是不是 github / gist 链接。
  function normalize(raw) {
    var v = String(raw || '').trim();
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    var u;
    try { u = new URL(v); } catch (e) { return ''; }
    var host = u.hostname.toLowerCase();
    if (host !== 'github.com' && host !== 'raw.githubusercontent.com' &&
        host !== 'gist.githubusercontent.com' && host !== 'raw.github.com' &&
        host !== 'gist.github.com') return '';
    return v;
  }

  function accelerated(url) {
    return base() + url;
  }

  function say(text, kind) {
    msg.textContent = text;
    msg.className = 'msg' + (kind ? ' ' + kind : '');
  }

  function refreshPreview() {
    var url = normalize(input.value);
    if (!url) {
      preview.textContent = input.value.trim() ? '不是有效的 GitHub 链接' : '输入链接后显示加速地址';
      return '';
    }
    preview.innerHTML = '<b>加速地址：</b>' + accelerated(url).replace(/[&<>]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c];
    });
    return url;
  }

  function readHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch (e) { return []; }
  }

  function saveHistory(url) {
    var list = readHistory().filter(function (x) { return x !== url; });
    list.unshift(url);
    if (list.length > MAX_HISTORY) list = list.slice(0, MAX_HISTORY);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch (e) {}
    renderHistory();
  }

  function renderHistory() {
    var list = readHistory();
    var box = document.getElementById('historyBox');
    var el = document.getElementById('history');
    box.hidden = list.length === 0;
    el.innerHTML = '';
    list.forEach(function (url) {
      var row = document.createElement('div');
      row.className = 'history-item';
      var link = document.createElement('span');
      link.textContent = url.replace(/^https?:\/\//, '');
      link.title = url;
      link.onclick = function () { input.value = url; refreshPreview(); input.focus(); window.scrollTo(0, 0); };
      var goBtn = document.createElement('button');
      goBtn.className = 'chip';
      goBtn.textContent = '打开';
      goBtn.onclick = function () { window.open(accelerated(url), '_blank'); saveHistory(url); };
      var del = document.createElement('button');
      del.className = 'chip';
      del.textContent = '删';
      del.onclick = function () {
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(readHistory().filter(function (x) { return x !== url; }))); } catch (e) {}
        renderHistory();
      };
      row.appendChild(link); row.appendChild(goBtn); row.appendChild(del);
      el.appendChild(row);
    });
  }

  function go(e) {
    if (e) e.preventDefault();
    var url = normalize(input.value);
    if (!url) { say('请输入有效的 GitHub 文件链接', 'err'); input.focus(); return false; }
    saveHistory(url);
    say('已在新标签打开', 'ok');
    window.open(accelerated(url), '_blank');
    return false;
  }

  document.getElementById('form').addEventListener('submit', go);

  input.addEventListener('input', function () { say(''); refreshPreview(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); go(); }
  });

  document.getElementById('clear').onclick = function () {
    input.value = ''; say(''); refreshPreview(); input.focus();
  };

  document.getElementById('paste').onclick = async function () {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      say('当前环境不能读剪贴板，请手动粘贴', 'err');
      input.focus();
      return;
    }
    try {
      var text = await navigator.clipboard.readText();
      input.value = text.trim();
      say('已粘贴', 'ok');
      refreshPreview();
    } catch (e) {
      say('浏览器未授权剪贴板，请手动粘贴', 'err');
      input.focus();
    }
  };

  document.getElementById('copy').onclick = async function () {
    var url = normalize(input.value);
    if (!url) { say('请输入有效的 GitHub 文件链接', 'err'); return; }
    var target = accelerated(url);
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      preview.textContent = target;
      say('当前环境不能复制，请手动选中上面的地址', 'err');
      return;
    }
    try {
      await navigator.clipboard.writeText(target);
      say('加速链接已复制', 'ok');
    } catch (e) {
      preview.textContent = target;
      say('复制失败，请手动选中上面的地址', 'err');
    }
  };

  document.querySelectorAll('.chip[data-url]').forEach(function (el) {
    el.onclick = function () {
      input.value = el.getAttribute('data-url');
      say(''); refreshPreview(); input.focus();
    };
  });

  // 主题跟随系统，缓存到浏览器。
  function applyTheme(mode) {
    var dark = mode === 'dark' || (mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('.theme button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-mode') === mode);
    });
    try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
  }
  document.querySelectorAll('.theme button').forEach(function (b) {
    b.onclick = function () { applyTheme(b.getAttribute('data-mode')); };
  });
  var mq = matchMedia('(prefers-color-scheme: dark)');
  if (mq.addEventListener) mq.addEventListener('change', function () {
    var saved = 'auto';
    try { saved = localStorage.getItem(THEME_KEY) || 'auto'; } catch (e) {}
    if (saved === 'auto') applyTheme('auto');
  });

  var savedTheme = 'auto';
  try { savedTheme = localStorage.getItem(THEME_KEY) || 'auto'; } catch (e) {}
  applyTheme(savedTheme);
  renderHistory();
  refreshPreview();
})();
</script>
</body>
</html>
`
// 前缀，如果自定义路由为example.com/gh/*，将PREFIX改为 '/gh/'，注意，少一个杠都会错！
const PREFIX = '/'
// 分支文件使用jsDelivr镜像的开关，0为关闭，默认关闭
const Config = {
    jsdelivr: 0
}

const whiteList = [] // 白名单，路径里面有包含字符的才会通过，e.g. ['/username/']

/** @type {ResponseInit} */
const PREFLIGHT_INIT = {
    status: 204,
    headers: new Headers({
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'GET,POST,PUT,PATCH,TRACE,DELETE,HEAD,OPTIONS',
        'access-control-max-age': '1728000',
    }),
}


const exp1 = /^(?:https?:\/\/)?github\.com\/.+?\/.+?\/(?:releases|archive)\/.*$/i
const exp2 = /^(?:https?:\/\/)?github\.com\/.+?\/.+?\/(?:blob|raw)\/.*$/i
const exp3 = /^(?:https?:\/\/)?github\.com\/.+?\/.+?\/(?:info|git-).*$/i
const exp4 = /^(?:https?:\/\/)?raw\.(?:githubusercontent|github)\.com\/.+?\/.+?\/.+?\/.+$/i
const exp5 = /^(?:https?:\/\/)?gist\.(?:githubusercontent|github)\.com\/.+?\/.+?\/.+$/i
const exp6 = /^(?:https?:\/\/)?github\.com\/.+?\/.+?\/tags.*$/i

/**
 * @param {any} body
 * @param {number} status
 * @param {Object<string, string>} headers
 */
function makeRes(body, status = 200, headers = {}) {
    headers['access-control-allow-origin'] = '*'
    return new Response(body, { status, headers })
}


/**
 * @param {string} urlStr
 */
function newUrl(urlStr) {
    try {
        return new URL(urlStr)
    } catch (err) {
        return null
    }
}


addEventListener('fetch', e => {
    const ret = fetchHandler(e)
        .catch(err => makeRes('cfworker error:\n' + err.stack, 502))
    e.respondWith(ret)
})


function checkUrl(u) {
    for (let i of [exp1, exp2, exp3, exp4, exp5, exp6]) {
        if (u.search(i) === 0) {
            return true
        }
    }
    return false
}

/**
 * @param {FetchEvent} e
 */
async function fetchHandler(e) {
    const req = e.request
    const urlStr = req.url
    const urlObj = new URL(urlStr)
    let path = urlObj.searchParams.get('q')
    if (path) {
        return Response.redirect('https://' + urlObj.host + PREFIX + path, 301)
    }
    // cfworker 会把路径中的 `//` 合并成 `/`
    path = urlObj.href.slice(urlObj.origin.length + PREFIX.length).replace(/^https?:\/+/, 'https://')
    if (path.search(exp1) === 0 || path.search(exp5) === 0 || path.search(exp6) === 0 || path.search(exp3) === 0) {
        return httpHandler(req, path)
    } else if (path.search(exp2) === 0) {
        if (Config.jsdelivr) {
            const newUrl = path.replace('/blob/', '@').replace(/^(?:https?:\/\/)?github\.com/, 'https://cdn.jsdelivr.net/gh')
            return Response.redirect(newUrl, 302)
        } else {
            path = path.replace('/blob/', '/raw/')
            return httpHandler(req, path)
        }
    } else if (path.search(exp4) === 0) {
        if (Config.jsdelivr) {
            const newUrl = path.replace(/(?<=com\/.+?\/.+?)\/(.+?\/)/, '@$1').replace(/^(?:https?:\/\/)?raw\.(?:githubusercontent|github)\.com/, 'https://cdn.jsdelivr.net/gh')
            return Response.redirect(newUrl, 302)
        }
        else {
            return httpHandler(req, path)
        }
    } else {
        if (path === '/' || path === '' || path === '/index.html') {
            return new Response(INDEX_HTML, { headers: { 'content-type': 'text/html; charset=utf-8' } })
        }
        return new Response('Not found', { status: 404 })
    }
}


/**
 * @param {Request} req
 * @param {string} pathname
 */
function httpHandler(req, pathname) {
    const reqHdrRaw = req.headers

    // preflight
    if (req.method === 'OPTIONS' &&
        reqHdrRaw.has('access-control-request-headers')
    ) {
        return new Response(null, PREFLIGHT_INIT)
    }

    const reqHdrNew = new Headers(reqHdrRaw)

    let urlStr = pathname
    let flag = !Boolean(whiteList.length)
    for (let i of whiteList) {
        if (urlStr.includes(i)) {
            flag = true
            break
        }
    }
    if (!flag) {
        return new Response("blocked", { status: 403 })
    }
    if (urlStr.search(/^https?:\/\//) !== 0) {
        urlStr = 'https://' + urlStr
    }
    const urlObj = newUrl(urlStr)

    /** @type {RequestInit} */
    const reqInit = {
        method: req.method,
        headers: reqHdrNew,
        redirect: 'manual',
        body: req.body
    }
    return proxy(urlObj, reqInit)
}


/**
 *
 * @param {URL} urlObj
 * @param {RequestInit} reqInit
 */
async function proxy(urlObj, reqInit) {
    const res = await fetch(urlObj.href, reqInit)
    const resHdrOld = res.headers
    const resHdrNew = new Headers(resHdrOld)

    const status = res.status

    if (resHdrNew.has('location')) {
        let _location = resHdrNew.get('location')
        if (checkUrl(_location))
            resHdrNew.set('location', PREFIX + _location)
        else {
            reqInit.redirect = 'follow'
            return proxy(newUrl(_location), reqInit)
        }
    }
    resHdrNew.set('access-control-expose-headers', '*')
    resHdrNew.set('access-control-allow-origin', '*')

    resHdrNew.delete('content-security-policy')
    resHdrNew.delete('content-security-policy-report-only')
    resHdrNew.delete('clear-site-data')

    return new Response(res.body, {
        status,
        headers: resHdrNew,
    })
}

