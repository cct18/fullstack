# 个人博客 / 笔记网站（从零到全栈实战）

基于 **WSL2 Ubuntu 24.04 + uv + React / Next.js（静态导出 `out/`）+ FastAPI + SQLite → PostgreSQL 16 + Nginx + systemd** 的全栈学习项目，路线对齐《从零基础到全栈产品》。

> **安全准则**：本仓库为**公开仓库**。任何真实 IP、域名、私钥、订阅 ID、数据库密码与环境变量一律**禁止提交**，仅在本地 `.env`、服务器 `.env` 或 GitHub Secrets 中维护。

## 目录结构

```text
.
├── docs/                  # Stage 0-8 分阶段学习笔记与验收清单
├── stages/                # 前期练习留档（不污染最终主应用）
│   ├── 01-vanilla-static/ # Stage 1: 原生 HTML/CSS/JS 三文件
│   ├── 02-vite-esm-react/ # Stage 2: ES Module → Vite + React
│   └── 04-http-server-lab/# Stage 4: Python 标准库 http.server 手搓 API
├── frontend/              # Stage 3+: Next.js 主应用（output: "export" 导出 out/）
├── backend/               # Stage 4+: uv + FastAPI 后端
│   ├── app/               # main.py / storage.py / auth.py
│   └── data/              # 本地 SQLite 数据目录（已忽略）
├── deploy/                # Nginx / systemd / 部署与备份脚本模板（全占位符）
└── .github/workflows/     # Stage 8 CI/CD 工作流模板
```

## 进度勾选表

- [ ] **Stage 0**：WSL2 工具链（`uv` / `node` / `pnpm`）、SSH 别名 `notes-vm`、GitHub 建仓、Azure 2 GB Swap + UFW + Nginx
- [ ] **Stage 1**：原生 HTML/CSS/JS 博客原型 + Git 分支存档点 + Nginx 首次公网发布
- [ ] **Stage 2**：ES Module → Vite + React 组件化重构
- [ ] **Stage 3**：Next.js（`output: "export"` 静态导出 `out/`）基本博客界面
- [ ] **Stage 4**：`uv` + `http.server` 手搓 API → FastAPI + Uvicorn + 前后端联调与 CORS
- [ ] **Stage 5**：SQLite 持久化 + `storage.py` 分层 + 简易登录/Cookie 会话
- [ ] **Stage 6**：systemd 守护（`127.0.0.1:8000`）+ Nginx 同源反代 + 阿里云域名 HTTPS
- [ ] **Stage 7**：日志分析、防扫描、gzip/缓存、`fail2ban` + 迁移 PostgreSQL 16（低内存调优）
- [ ] **Stage 8**：`deploy.sh`、`rsync`、定时备份演练、GitHub Actions CI/CD

## 常用速查（WSL2 Ubuntu）

```bash
# 连接云服务器（使用 ~/.ssh/config 别名）
ssh notes-vm

# 后端（Stage 4+）
cd backend
uv sync
uv run uvicorn app.main:app --reload

# 前端（Stage 3+）
cd frontend
pnpm dev
pnpm build   # 产出静态 out/，绝不在低内存服务器上直接 build
```
