# gh-proxy

GitHub release、archive、blob/raw、gist 文件的加速代理。提供 Cloudflare Workers 和 Python（Flask）两个版本。

> **来源说明**：本项目基于 [hunshcn/gh-proxy](https://github.com/hunshcn/gh-proxy) 修改，遵循 MIT 许可证。感谢原作者的贡献。

## 用法

在 GitHub 文件链接前加上你的代理地址即可：

```
https://<你的代理地址>/https://github.com/user/repo/releases/download/v1.0.0/app.zip
```

私有仓库可以用 token 克隆：

```
git clone https://user:TOKEN@<你的代理地址>/https://github.com/user/repo
```

支持的链接格式：

- 分支源码：`https://github.com/user/repo/archive/refs/heads/main.zip`
- release 源码：`https://github.com/user/repo/archive/v1.0.0.tar.gz`
- release 文件：`https://github.com/user/repo/releases/download/v1.0.0/app.zip`
- 分支文件：`https://github.com/user/repo/blob/main/README.md`
- commit 文件：`https://github.com/user/repo/blob/<commit>/README.md`
- gist：`https://gist.githubusercontent.com/user/<id>/raw/file.py`

不支持项目文件夹。

## 两个版本的差异

- Python 版支持文件大小限制，超限返回原地址
- Python 版支持特定 user/repo 的黑名单、白名单和 passby
- Cloudflare Workers 版免服务器，免费额度每天 10 万次请求

首页是仓库内的 `web/index.html`，两个版本都读本地文件，不依赖外部静态站点。

## Cloudflare Workers 部署

1. 打开 https://workers.cloudflare.com ，登录，`Create a Worker`
2. 把仓库里的 `index.js` 内容整份复制到代码框
3. 按需修改顶部的 `PREFIX`（自定义路由时）和 `Config.jsdelivr`
4. `Save and deploy`

## Python 版部署

### Docker

```bash
docker run -d --name gh-proxy \
  -p 8080:80 \
  --restart=always \
  <你的镜像>:latest
```

第一个端口是宿主机暴露端口，按需修改。

### 直接运行

```bash
pip install flask requests
python app/main.py
```

按需求修改 `app/main.py` 顶部配置：

- `jsdelivr`：分支文件是否走 jsDelivr 镜像
- `size_limit`：允许的文件大小
- `white_list` / `black_list` / `pass_list`：仓库访问控制
- `HOST` / `PORT`：监听地址和端口

## 说明

- 首页 UI 在 `web/index.html`，修改后 Python 版重启生效
- CF Worker 版：首页 HTML 以 Base64 存在 `index.js` 顶部的 `INDEX_HTML_B64`，运行时解码。改 UI 后把 web/index.html 转成 Base64，替换 `INDEX_HTML_B64` 的值再部署
- CF Worker 版免费额度：每天 10 万次请求，每分钟 1000 次限制
