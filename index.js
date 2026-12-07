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
    --line: rgba(255,255,255,.12);
    --text: #eef2ff;
    --sub: rgba(226,232,255,.66);
    --dim: rgba(200,210,240,.45);
    --brand: #00d4c8;
    --brand-2: #00a89e;
    --shadow: 0 24px 60px rgba(4,8,24,.5);
  }
  @media (prefers-color-scheme: light) {
    :root {
      --bg: #f5f8ff;
      --bg-2: #e8f0ff;
      --card: rgba(255,255,255,.92);
      --line: rgba(30,41,80,.12);
      --text: #1b2340;
      --sub: rgba(27,35,64,.72);
      --dim: rgba(27,35,64,.48);
      --brand: #00a89e;
      --brand-2: #008d85;
      --shadow: 0 24px 60px rgba(30,41,80,.12);
    }
  }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  html, body { min-height: 100%; margin: 0; }
  body {
    font: 15px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    color: var(--text);
    background: radial-gradient(900px 600px at 15% -10%, var(--bg-2), transparent 60%),
                radial-gradient(700px 500px at 100% 0%, rgba(0,212,200,.12), transparent 55%),
                var(--bg);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 28px 18px;
  }
  .wrap { width: min(680px, 100%); }
  .brand { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
  .dot {
    width: 11px; height: 11px; border-radius: 50%;
    background: var(--brand); box-shadow: 0 0 18px var(--brand);
  }
  .brand span:last-child { font-size: 13px; letter-spacing: .12em; color: var(--sub); }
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
  .field { display: flex; gap: 10px; align-items: stretch; flex-wrap: wrap; }
  .input-wrap { position: relative; flex: 1 1 320px; }
  input[type=url] {
    width: 100%;
    padding: 14px 14px 14px 42px;
    font: inherit;
    color: var(--text);
    background: transparent;
    border: 1px solid var(--line);
    border-radius: 11px;
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  input[type=url]::placeholder { color: var(--dim); }
  input[type=url]:focus {
    border-color: var(--brand);
    box-shadow: 0 0 0 3px rgba(0,212,200,.16);
  }
  .icon {
    position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
    width: 18px; height: 18px; color: var(--dim); pointer-events: none;
  }
  button {
    font: inherit; cursor: pointer;
    padding: 13px 22px;
    border: 1px solid transparent;
    border-radius: 11px;
    background: var(--brand);
    color: #04231f;
    font-weight: 650;
    transition: filter .2s, transform .1s;
  }
  button:hover { filter: brightness(1.08); }
  button:active { transform: translateY(1px); }
  button:disabled { opacity: .55; cursor: not-allowed; }
  button.ghost {
    background: transparent; border-color: var(--line); color: var(--sub);
    font-weight: 500; padding: 13px 16px;
  }
  .hint { margin: 16px 0 0; color: var(--dim); font-size: 13px; }
  .examples { margin: 24px 0 0; }
  .examples h2 { font-size: 13px; font-weight: 600; color: var(--sub); margin: 0 0 10px; }
  .chips { display: flex; gap: 8px; flex-wrap: wrap; }
  .chip {
    font-size: 12px; color: var(--sub);
    background: transparent; border: 1px solid var(--line);
    border-radius: 999px; padding: 6px 12px; cursor: pointer;
    transition: border-color .2s, color .2s;
  }
  .chip:hover { border-color: var(--brand); color: var(--text); }
  footer { margin-top: 22px; font-size: 12px; color: var(--dim); text-align: center; }
  @media (max-width: 520px) {
    .card { padding: 18px; }
    .field { flex-direction: column; }
    button { width: 100%; }
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="brand"><i class="dot"></i><span>GH-PROXY</span></div>
  <h1>GitHub 文件加速</h1>
  <p class="lead">粘贴 GitHub 链接，直接打开加速下载地址</p>

  <div class="card">
    <form id="form" class="field" onsubmit="return go(event)">
      <div class="input-wrap">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/>
          <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>
        </svg>
        <input id="url" type="url" name="q" placeholder="https://github.com/user/repo/releases/download/..." required>
      </div>
      <button type="submit">打开下载</button>
      <button type="button" class="ghost" id="paste">粘贴</button>
    </form>
    <p class="hint">支持 release、archive、blob/raw、gist 链接；带不带协议头都可以。不支持项目文件夹。</p>
    <div class="examples">
      <h2>示例</h2>
      <div class="chips">
        <button type="button" class="chip" data-url="https://github.com/user/repo/archive/refs/heads/main.zip">源码 ZIP</button>
        <button type="button" class="chip" data-url="https://github.com/user/repo/releases/download/v1.0.0/app.zip">Release 文件</button>
        <button type="button" class="chip" data-url="https://github.com/user/repo/blob/main/README.md">仓库文件</button>
      </div>
    </div>
  </div>
  <footer>输入链接后跳转到本站加速地址</footer>
</div>
<script>
  function base() {
    return location.href.slice(0, location.href.lastIndexOf('/') + 1);
  }
  function go(e) {
    e.preventDefault();
    const value = document.getElementById('url').value.trim();
    if (!value) return false;
    window.open(base() + encodeURI(value), '_blank');
    return false;
  }
  document.getElementById('paste').addEventListener('click', async () => {
    try {
      document.getElementById('url').value = await navigator.clipboard.readText();
    } catch (_) {
      document.getElementById('url').focus();
    }
  });
  document.querySelectorAll('.chip').forEach(el => {
    el.addEventListener('click', () => {
      document.getElementById('url').value = el.dataset.url;
      document.getElementById('url').focus();
    });
  });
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

